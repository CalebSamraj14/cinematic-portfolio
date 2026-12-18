import React, { useEffect, useRef } from 'react';

interface SequenceCanvasProps {
  frameCount: number;
  getFramePath: (frameIndex: number) => string;
  /** Progress from 0 to 1 controlling which frame is displayed */
  progressRef: React.MutableRefObject<number>;
  className?: string;
  /** Optional subtle zoom range [startScale, endScale] tied to progress */
  scaleRange?: [number, number];
  /** Optional explicit list of crisp 1-based keyframes to cross-dissolve across 0..1 */
  keyframeNumbers?: number[];
  /** Initial anchor frame to preload first (1-based) */
  initialFrame?: number;
  /** Preload radius around active frame */
  preloadRadius?: number;
  /** Optional callback for load progress (0..1) */
  onLoadProgress?: (ratio: number) => void;
  /** Vertical focal point ratio (0.5 = center, 0.14 = clean headroom) */
  focalY?: number;
  /** Optional smoothing factor for frame interpolation (0..1) */
  lerpFactor?: number;
}

export const SequenceCanvas: React.FC<SequenceCanvasProps> = ({
  frameCount,
  getFramePath,
  progressRef,
  className = '',
  scaleRange = [1, 1.015],
  keyframeNumbers,
  initialFrame = 1,
  preloadRadius = 16,
  onLoadProgress,
  focalY = 0.32,
  lerpFactor = 0.35,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<Array<HTMLImageElement | null>>([]);
  const loadedCountRef = useRef(0);
  const smoothedProgressRef = useRef(progressRef.current);
  const lastStateKeyRef = useRef('');
  const sizeRef = useRef({ width: 0, height: 0 });

  const effectiveCount = keyframeNumbers ? keyframeNumbers.length : frameCount;

  const requestFrameLoad = (slotIdx: number) => {
    if (slotIdx < 0 || slotIdx >= effectiveCount) return;
    if (imagesRef.current[slotIdx]) return;

    const actualFrameNum = keyframeNumbers ? keyframeNumbers[slotIdx] : slotIdx + 1;
    const img = new Image();
    img.decoding = 'async';
    imagesRef.current[slotIdx] = img;
    img.onload = () => {
      loadedCountRef.current += 1;
      onLoadProgress?.(Math.min(1, loadedCountRef.current / effectiveCount));
    };
    img.src = getFramePath(actualFrameNum);
  };

  useEffect(() => {
    imagesRef.current = new Array(effectiveCount).fill(null);
    loadedCountRef.current = 0;

    if (keyframeNumbers) {
      // Load all crisp keyframes immediately
      for (let i = 0; i < keyframeNumbers.length; i++) {
        requestFrameLoad(i);
      }
      return;
    }

    const anchorIdx = Math.max(0, Math.min(effectiveCount - 1, initialFrame - 1));
    requestFrameLoad(anchorIdx);
    requestFrameLoad(0);
    requestFrameLoad(effectiveCount - 1);

    let cancelled = false;
    const queue: number[] = [];
    for (let d = 1; d <= effectiveCount; d++) {
      if (anchorIdx + d < effectiveCount) queue.push(anchorIdx + d);
      if (anchorIdx - d >= 0) queue.push(anchorIdx - d);
    }

    let cursor = 0;
    const loadBatch = () => {
      if (cancelled || cursor >= queue.length) return;
      const end = Math.min(queue.length, cursor + 8);
      for (let i = cursor; i < end; i++) {
        requestFrameLoad(queue[i]);
      }
      cursor = end;
      if (cursor < queue.length) {
        window.setTimeout(loadBatch, 25);
      }
    };

    const starter = window.setTimeout(loadBatch, 10);
    return () => {
      cancelled = true;
      window.clearTimeout(starter);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [effectiveCount, getFramePath, initialFrame]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const updateSize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(rect.width * dpr));
      const h = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      sizeRef.current = { width: w, height: h };
      lastStateKeyRef.current = '';
    };

    updateSize();
    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(canvas);

    let rafId = 0;
    let isVisible = true;

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { rootMargin: '300px 0px' }
    );
    io.observe(canvas);

    const findBestLoadedImage = (targetIdx: number): HTMLImageElement | null => {
      const candidate = imagesRef.current[targetIdx];
      if (candidate && candidate.complete && candidate.naturalWidth > 0) {
        return candidate;
      }
      for (let offset = 1; offset < effectiveCount; offset++) {
        const right = targetIdx + offset;
        if (right < effectiveCount) {
          const img = imagesRef.current[right];
          if (img && img.complete && img.naturalWidth > 0) return img;
        }
        const left = targetIdx - offset;
        if (left >= 0) {
          const img = imagesRef.current[left];
          if (img && img.complete && img.naturalWidth > 0) return img;
        }
      }
      return null;
    };

    const drawImageCover = (img: HTMLImageElement, scale: number, alpha: number) => {
      const { width, height } = sizeRef.current;
      const imgAspect = img.naturalWidth / img.naturalHeight;
      const canvasAspect = width / height;

      let drawWidth = width;
      let drawHeight = height;

      if (canvasAspect > imgAspect) {
        drawWidth = width * scale;
        drawHeight = (width / imgAspect) * scale;
      } else {
        drawHeight = height * scale;
        drawWidth = height * imgAspect * scale;
      }

      const dx = Math.round((width - drawWidth) * 0.5);
      const dy = Math.round((height - drawHeight) * focalY);

      ctx.globalAlpha = alpha;
      ctx.drawImage(img, dx, dy, Math.round(drawWidth), Math.round(drawHeight));
    };

    const render = () => {
      if (!isVisible && lastStateKeyRef.current !== '') {
        rafId = requestAnimationFrame(render);
        return;
      }

      const targetProgress = Math.max(0, Math.min(1, progressRef.current));
      smoothedProgressRef.current += (targetProgress - smoothedProgressRef.current) * lerpFactor;
      if (Math.abs(targetProgress - smoothedProgressRef.current) < 0.0008) {
        smoothedProgressRef.current = targetProgress;
      }

      const p = smoothedProgressRef.current;
      const [minScale, maxScale] = scaleRange;
      const currentScale = minScale + (maxScale - minScale) * p;

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';

      if (keyframeNumbers && keyframeNumbers.length > 1) {
        // Snap cleanly to the nearest AI-restored 4K keyframe (zero double-exposure ghosting)
        const idx = Math.max(
          0,
          Math.min(effectiveCount - 1, Math.round(p * (effectiveCount - 1)))
        );
        const img = findBestLoadedImage(idx);
        const exactLoaded =
          imagesRef.current[idx]?.complete && (imagesRef.current[idx]?.naturalWidth ?? 0) > 0;
        const stateKey = `kf-snap-${idx}-${currentScale.toFixed(4)}-${exactLoaded ? 1 : 0}`;

        if (stateKey !== lastStateKeyRef.current && img) {
          const { width, height } = sizeRef.current;
          ctx.globalAlpha = 1;
          ctx.fillStyle = '#050505';
          ctx.fillRect(0, 0, width, height);
          drawImageCover(img, currentScale, 1);
          if (exactLoaded) {
            lastStateKeyRef.current = stateKey;
          }
        }
      } else {
        const targetIdx = Math.max(
          0,
          Math.min(effectiveCount - 1, Math.round(p * (effectiveCount - 1)))
        );

        for (let offset = -preloadRadius; offset <= preloadRadius; offset++) {
          const s = targetIdx + offset;
          if (s >= 0 && s < effectiveCount) requestFrameLoad(s);
        }

        const exactLoaded =
          imagesRef.current[targetIdx]?.complete &&
          (imagesRef.current[targetIdx]?.naturalWidth ?? 0) > 0;
        const stateKey = `seq-${targetIdx}-${currentScale.toFixed(4)}-${exactLoaded ? 1 : 0}`;

        if (stateKey !== lastStateKeyRef.current) {
          const img = findBestLoadedImage(targetIdx);
          if (img) {
            const { width, height } = sizeRef.current;
            ctx.globalAlpha = 1;
            ctx.fillStyle = '#050505';
            ctx.fillRect(0, 0, width, height);
            drawImageCover(img, currentScale, 1);
            if (exactLoaded) {
              lastStateKeyRef.current = stateKey;
            }
          }
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      resizeObserver.disconnect();
    };
  }, [effectiveCount, focalY, keyframeNumbers, lerpFactor, preloadRadius, progressRef, scaleRange]);

  return (
    <canvas
      ref={canvasRef}
      className={`block h-full w-full ${className}`}
      aria-hidden="true"
    />
  );
};
