import React, { useEffect, useState } from 'react';
import { Activity, Cpu, Database, CloudRain, ShieldAlert, Thermometer, Droplets, Play, RotateCw } from 'lucide-react';
import { useAudio } from '../context/AudioContext';

/* =========================================================
 * PROJECT 01 VISUAL: AI-POWERED IT INCIDENT DASHBOARD HUD
 * ========================================================= */
export const IncidentDashboardVisual: React.FC = () => {
  const { playClickSfx } = useAudio();
  const [filter, setFilter] = useState<'ALL' | 'CRITICAL' | 'AUTO-TRIAGED'>('ALL');
  const [aiScanning, setAiScanning] = useState(false);
  const [activeTicketIdx, setActiveTicketIdx] = useState(0);

  const tickets = [
    {
      id: 'INC-4092',
      title: 'Supabase Auth Token Latency Spike',
      tag: 'CRITICAL',
      aiClass: 'AUTH / INFRA',
      confidence: 'AI Routed → SecOps',
      status: 'AUTO-TRIAGED',
    },
    {
      id: 'INC-4093',
      title: 'Power Automate Webhook Retry Queue',
      tag: 'AUTO-TRIAGED',
      aiClass: 'WORKFLOW / API',
      confidence: 'AI Routed → Automation',
      status: 'IN PROGRESS',
    },
    {
      id: 'INC-4094',
      title: 'SQL Read Replica Connection Pool Alert',
      tag: 'CRITICAL',
      aiClass: 'DATABASE / SQL',
      confidence: 'AI Routed → DB Core',
      status: 'MONITORING',
    },
  ];

  const visible =
    filter === 'ALL' ? tickets : tickets.filter((t) => t.tag === filter);

  const triggerScan = () => {
    playClickSfx();
    setAiScanning(true);
    setActiveTicketIdx((prev) => (prev + 1) % tickets.length);
    window.setTimeout(() => setAiScanning(false), 950);
  };

  return (
    <div className="relative flex h-full min-h-[380px] flex-col justify-between overflow-hidden border border-[#D6B15E]/30 bg-[#050505] p-5 shadow-[0_0_60px_rgba(214,177,94,0.08)] sm:p-6">
      {/* Glowing Grid Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'radial-gradient(circle at 80% 20%, rgba(76,141,255,0.28), transparent 45%), radial-gradient(circle at 20% 85%, rgba(214,177,94,0.22), transparent 50%)',
        }}
      />

      {/* Top HUD Bar */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2.5">
          <ShieldAlert className="h-4 w-4 text-[#D6B15E]" />
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.24em] text-[#F5F2EB]">
            INCIDENT OPS // AI TRIAGE CONSOLE
          </span>
        </div>

        <button
          type="button"
          onClick={triggerScan}
          className="inline-flex items-center gap-1.5 border border-[#4C8DFF]/50 bg-[#4C8DFF]/15 px-3 py-1 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#4C8DFF] transition-all hover:bg-[#4C8DFF]/25"
        >
          <Activity className={`h-3 w-3 ${aiScanning ? 'animate-spin' : ''}`} />
          <span>{aiScanning ? 'CLASSIFYING...' : 'SIMULATE AI TRIAGE'}</span>
        </button>
      </div>

      {/* Glowing Architecture Pipeline Nodes */}
      <div className="relative z-10 my-5 grid grid-cols-3 items-center gap-2 text-center">
        {[
          { label: 'POWER APPS UI', sub: 'Auth & Logging', color: 'border-[#D6B15E]/40 text-[#D6B15E]' },
          { label: 'PYTHON AI ENGINE', sub: 'Auto-Classify', color: 'border-[#4C8DFF]/50 text-[#4C8DFF]' },
          { label: 'SUPABASE SQL', sub: 'CRUD & Audit', color: 'border-[#D6B15E]/40 text-[#D6B15E]' },
        ].map((node, i) => (
          <div key={node.label} className="relative">
            <div className={`border bg-[#0B0B0D]/90 px-2 py-2.5 ${node.color}`}>
              <div className="font-mono-tech text-[9px] tracking-[0.16em]">{node.label}</div>
              <div className="mt-0.5 text-[10px] text-[#9A958B]">{node.sub}</div>
            </div>
            {i < 2 && (
              <span
                aria-hidden="true"
                className="absolute top-1/2 -right-2.5 hidden h-[1px] w-3 bg-gradient-to-r from-[#D6B15E] to-[#4C8DFF] sm:block"
              />
            )}
          </div>
        ))}
      </div>

      {/* Filter Tabs */}
      <div className="relative z-10 mb-3 flex items-center justify-between gap-2">
        <div className="flex gap-1.5">
          {(['ALL', 'CRITICAL', 'AUTO-TRIAGED'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => {
                playClickSfx();
                setFilter(tab);
              }}
              className={`border px-2.5 py-1 font-mono-tech text-[9px] tracking-[0.18em] transition-colors ${
                filter === tab
                  ? 'border-[#D6B15E] bg-[#D6B15E]/15 text-[#D6B15E]'
                  : 'border-white/10 text-[#9A958B] hover:text-[#F5F2EB]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        <span className="flex items-center gap-1.5 font-mono-tech text-[9px] text-[#4C8DFF]">
          <Database className="h-3 w-3" />
          SQL SYNC ACTIVE
        </span>
      </div>

      {/* Incident Stream Rows */}
      <div className="relative z-10 space-y-2.5">
        {visible.map((t, idx) => {
          const highlighted = aiScanning && idx === activeTicketIdx % visible.length;
          return (
            <div
              key={t.id}
              className={`flex flex-col justify-between gap-2 border p-3 transition-all sm:flex-row sm:items-center ${
                highlighted
                  ? 'border-[#4C8DFF] bg-[#4C8DFF]/10 shadow-[0_0_20px_rgba(76,141,255,0.2)]'
                  : 'border-white/10 bg-[#0B0B0D]/80'
              }`}
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono-tech text-[10px] text-[#D6B15E]">{t.id}</span>
                  <span className="text-xs font-medium text-[#F5F2EB]">{t.title}</span>
                </div>
                <div className="mt-1 font-mono-tech text-[9px] tracking-wider text-[#9A958B]">
                  CLASS: <span className="text-[#4C8DFF]">{t.aiClass}</span> • {t.confidence}
                </div>
              </div>
              <span className="self-start border border-[#D6B15E]/35 bg-[#D6B15E]/10 px-2 py-0.5 font-mono-tech text-[9px] tracking-wider text-[#D6B15E] sm:self-center">
                {t.status}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* =========================================================
 * PROJECT 02 VISUAL: IOT WEATHER TELEMETRY & SENSOR MATRIX
 * ========================================================= */
export const WeatherIotVisual: React.FC = () => {
  const { playClickSfx } = useAudio();
  const [viewMode, setViewMode] = useState<'WEB' | 'MOBILE'>('WEB');
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setTick((t) => (t + 1) % 6), 2200);
    return () => window.clearInterval(id);
  }, []);

  const temps = [29.4, 29.6, 29.8, 29.5, 29.7, 29.9];
  const hums = [64, 63, 62, 65, 64, 63];
  const currentTemp = temps[tick];
  const currentHum = hums[tick];

  return (
    <div className="relative flex h-full min-h-[380px] flex-col justify-between overflow-hidden border border-[#4C8DFF]/30 bg-[#050505] p-5 shadow-[0_0_60px_rgba(76,141,255,0.08)] sm:p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 25% 25%, rgba(76,141,255,0.18), transparent 50%), radial-gradient(circle at 80% 80%, rgba(214,177,94,0.12), transparent 45%)',
        }}
      />

      {/* Top Header */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2.5">
          <CloudRain className="h-4 w-4 text-[#4C8DFF]" />
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.24em] text-[#F5F2EB]">
            ARDUINO TELEMETRY // COMPANION STREAM
          </span>
        </div>

        <div className="flex gap-1.5">
          {(['WEB', 'MOBILE'] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => {
                playClickSfx();
                setViewMode(m);
              }}
              className={`border px-2.5 py-1 font-mono-tech text-[9px] tracking-[0.18em] transition-colors ${
                viewMode === m
                  ? 'border-[#4C8DFF] bg-[#4C8DFF]/20 text-[#4C8DFF]'
                  : 'border-white/10 text-[#9A958B] hover:text-[#F5F2EB]'
              }`}
            >
              {m} VIEW
            </button>
          ))}
        </div>
      </div>

      {/* Sensor Readouts */}
      <div
        className={`relative z-10 my-5 grid gap-4 ${
          viewMode === 'MOBILE' ? 'mx-auto w-full max-w-xs grid-cols-1' : 'grid-cols-2'
        }`}
      >
        <div className="border border-[#D6B15E]/30 bg-[#0B0B0D]/90 p-4">
          <div className="flex items-center justify-between">
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#9A958B]">
              TEMPERATURE
            </span>
            <Thermometer className="h-4 w-4 text-[#D6B15E]" />
          </div>
          <div className="mt-3 font-cinematic text-3xl font-bold text-[#F5F2EB]">
            {currentTemp.toFixed(1)}°C
          </div>
          <div className="mt-1 font-mono-tech text-[9px] text-[#D6B15E]">
            EMBEDDED C // SENSOR ADC
          </div>
        </div>

        <div className="border border-[#4C8DFF]/30 bg-[#0B0B0D]/90 p-4">
          <div className="flex items-center justify-between">
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#9A958B]">
              HUMIDITY
            </span>
            <Droplets className="h-4 w-4 text-[#4C8DFF]" />
          </div>
          <div className="mt-3 font-cinematic text-3xl font-bold text-[#F5F2EB]">
            {currentHum}%
          </div>
          <div className="mt-1 font-mono-tech text-[9px] text-[#4C8DFF]">
            LIVE PACKET LINK
          </div>
        </div>
      </div>

      {/* Environmental Waveform SVG */}
      <div className="relative z-10 border border-white/10 bg-[#0B0B0D]/80 p-3">
        <div className="mb-2 flex items-center justify-between font-mono-tech text-[9px] tracking-[0.2em] text-[#9A958B]">
          <span>HARDWARE → CLOUD STREAM WAVEFORM</span>
          <span className="text-[#4C8DFF]">ARDUINO UNO / DHT</span>
        </div>
        <svg viewBox="0 0 400 72" className="h-16 w-full" aria-hidden="true">
          <path
            d="M0 44 Q 40 24, 80 40 T 160 36 T 240 46 T 320 30 T 400 38"
            fill="none"
            stroke="#4C8DFF"
            strokeWidth="2"
          />
          <path
            d="M0 52 Q 50 40, 100 50 T 200 44 T 300 54 T 400 46"
            fill="none"
            stroke="#D6B15E"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
        </svg>
      </div>
    </div>
  );
};

/* =========================================================
 * PROJECT 03 VISUAL: FPGA LFSR DIGITAL LOGIC SIMULATOR
 * ========================================================= */
export const LfsrCircuitVisual: React.FC = () => {
  const { playClickSfx } = useAudio();
  // 4-bit maximal LFSR with polynomial x^4 + x^3 + 1 (taps at bits[3] ^ bits[2])
  const [bits, setBits] = useState<[number, number, number, number]>([1, 0, 1, 1]);
  const [history, setHistory] = useState<string[]>(['1011', '0101', '1010']);
  const [autoRun, setAutoRun] = useState(false);

  const stepClock = () => {
    setBits((prev) => {
      const feedback = prev[3] ^ prev[2];
      const next: [number, number, number, number] = [feedback, prev[0], prev[1], prev[2]];
      setHistory((h) => [next.join(''), ...h.slice(0, 5)]);
      return next;
    });
  };

  useEffect(() => {
    if (!autoRun) return;
    const id = window.setInterval(stepClock, 900);
    return () => window.clearInterval(id);
  }, [autoRun]);

  return (
    <div className="relative flex h-full min-h-[380px] flex-col justify-between overflow-hidden border border-[#D6B15E]/30 bg-[#050505] p-5 shadow-[0_0_60px_rgba(214,177,94,0.08)] sm:p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(214,177,94,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(214,177,94,0.18) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Header */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2.5">
          <Cpu className="h-4 w-4 text-[#D6B15E]" />
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.24em] text-[#F5F2EB]">
            RTL SIMULATION // x⁴ + x³ + 1 LFSR
          </span>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => {
              playClickSfx();
              stepClock();
            }}
            className="inline-flex items-center gap-1.5 border border-[#D6B15E]/45 bg-[#D6B15E]/15 px-3 py-1 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#D6B15E] hover:bg-[#D6B15E]/25"
          >
            <RotateCw className="h-3 w-3" />
            <span>CLK PULSE</span>
          </button>
          <button
            type="button"
            onClick={() => {
              playClickSfx();
              setAutoRun((prev) => !prev);
            }}
            className={`inline-flex items-center gap-1.5 border px-3 py-1 font-mono-tech text-[10px] uppercase tracking-[0.18em] ${
              autoRun
                ? 'border-[#4C8DFF] bg-[#4C8DFF]/20 text-[#4C8DFF]'
                : 'border-white/15 text-[#9A958B] hover:text-[#F5F2EB]'
            }`}
          >
            <Play className="h-3 w-3" />
            <span>{autoRun ? 'RUNNING' : 'AUTO'}</span>
          </button>
        </div>
      </div>

      {/* Flip-Flop Shift Register Stage */}
      <div className="relative z-10 my-5">
        <div className="mb-3 flex items-center justify-between font-mono-tech text-[9px] tracking-[0.22em] text-[#9A958B]">
          <span>FEEDBACK XOR: Q3 ⊕ Q2 → D0</span>
          <span className="text-[#D6B15E]">MAX PERIOD: 2ⁿ − 1</span>
        </div>

        <div className="grid grid-cols-4 gap-3">
          {bits.map((b, i) => {
            const isTap = i === 2 || i === 3;
            return (
              <div
                key={i}
                className={`relative border p-4 text-center transition-all ${
                  b === 1
                    ? 'border-[#D6B15E] bg-[#D6B15E]/15 shadow-[0_0_24px_rgba(214,177,94,0.2)]'
                    : 'border-[#4C8DFF]/30 bg-[#0B0B0D]/90'
                }`}
              >
                <div className="font-mono-tech text-[9px] tracking-[0.2em] text-[#9A958B]">
                  FF Q{i} {isTap ? '• TAP' : ''}
                </div>
                <div
                  className={`mt-2 font-mono-tech text-3xl font-bold ${
                    b === 1 ? 'text-[#D6B15E]' : 'text-[#4C8DFF]'
                  }`}
                >
                  {b}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Pseudo-Random Bitstream Log */}
      <div className="relative z-10 border border-white/10 bg-[#0B0B0D]/85 p-3">
        <div className="font-mono-tech text-[9px] uppercase tracking-[0.22em] text-[#9A958B]">
          VERILOG / VHDL OUTPUT SEQUENCE HISTORY
        </div>
        <div className="mt-2 flex flex-wrap gap-2">
          {history.map((seq, idx) => (
            <span
              key={`${seq}-${idx}`}
              className={`border px-2.5 py-1 font-mono-tech text-[11px] tracking-widest ${
                idx === 0
                  ? 'border-[#D6B15E]/60 bg-[#D6B15E]/15 text-[#F5F2EB]'
                  : 'border-white/10 text-[#9A958B]'
              }`}
            >
              {seq}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
