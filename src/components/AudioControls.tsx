import React, { useState } from 'react';
import { Volume2, VolumeX, Play, Pause, Sparkles } from 'lucide-react';
import { useAudio } from '../context/AudioContext';

export const AudioControls: React.FC = () => {
  const {
    isPlaying,
    isMuted,
    volume,
    sfxEnabled,
    togglePlayPause,
    toggleMute,
    setVolume,
    toggleSfx,
    playClickSfx,
  } = useAudio();
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className="relative flex items-center gap-2 border border-[#D6B15E]/25 bg-[#0B0B0D]/85 px-3 py-1.5 backdrop-blur-md transition-colors hover:border-[#D6B15E]/60"
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
    >
      {/* Play / Pause Soundtrack */}
      <button
        type="button"
        onClick={() => {
          playClickSfx();
          togglePlayPause();
        }}
        aria-label={isPlaying ? 'Pause soundtrack' : 'Play soundtrack'}
        className="flex items-center gap-2 text-xs tracking-[0.18em] text-[#F5F2EB] transition-colors hover:text-[#D6B15E] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#D6B15E]"
      >
        {isPlaying ? (
          <Pause className="h-3.5 w-3.5 text-[#D6B15E]" />
        ) : (
          <Play className="h-3.5 w-3.5 text-[#D6B15E]" />
        )}
        <span className="hidden font-mono-tech text-[10px] uppercase sm:inline">
          {isPlaying ? 'SCORE ON' : 'SCORE'}
        </span>
      </button>

      {/* Equalizer bars */}
      <div className="flex h-3.5 items-end gap-[2px] px-0.5" aria-hidden="true">
        {[0.55, 1, 0.7, 0.9].map((h, idx) => (
          <span
            key={idx}
            className={`w-[2px] bg-[#D6B15E] transition-all duration-300 ${
              isPlaying && !isMuted ? 'animate-pulse' : 'opacity-30'
            }`}
            style={{
              height: isPlaying && !isMuted ? `${Math.round(h * 13)}px` : '3px',
              animationDelay: `${idx * 140}ms`,
            }}
          />
        ))}
      </div>

      {/* Mute / Unmute */}
      <button
        type="button"
        onClick={() => {
          toggleMute();
        }}
        aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
        className="text-[#9A958B] transition-colors hover:text-[#D6B15E] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#D6B15E]"
      >
        {isMuted || volume === 0 ? (
          <VolumeX className="h-3.5 w-3.5 text-[#9A958B]" />
        ) : (
          <Volume2 className="h-3.5 w-3.5 text-[#D6B15E]" />
        )}
      </button>

      {/* Expandable Volume & SFX controls */}
      <div
        className={`flex items-center gap-2 overflow-hidden transition-all duration-300 ${
          expanded ? 'max-w-[145px] opacity-100 pl-1' : 'max-w-0 opacity-0'
        }`}
      >
        <input
          type="range"
          min={0}
          max={1}
          step={0.02}
          value={isMuted ? 0 : volume}
          onChange={(e) => setVolume(parseFloat(e.target.value))}
          aria-label="Music volume"
          className="h-1 w-16 cursor-pointer accent-[#D6B15E]"
        />
        <button
          type="button"
          onClick={() => {
            playClickSfx();
            toggleSfx();
          }}
          title={sfxEnabled ? 'UI SFX Enabled' : 'UI SFX Muted'}
          aria-label="Toggle interface sound effects"
          className={`flex items-center gap-1 border-l border-[#D6B15E]/20 pl-2 font-mono-tech text-[9px] tracking-wider transition-colors ${
            sfxEnabled ? 'text-[#4C8DFF]' : 'text-[#9A958B]/50'
          }`}
        >
          <Sparkles className="h-3 w-3" />
          SFX
        </button>
      </div>
    </div>
  );
};
