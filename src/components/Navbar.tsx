import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AudioControls } from './AudioControls';
import { useAudio } from '../context/AudioContext';

const NAV_ITEMS = [
  { label: 'PROLOGUE', href: '#hero' },
  { label: 'ABOUT', href: '#about' },
  { label: 'SKILLS', href: '#skills' },
  { label: 'EXPERIENCE', href: '#experience' },
  { label: 'PROJECTS', href: '#projects' },
  { label: 'ACADEMICS', href: '#education' },
  { label: 'CONNECT', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { playHoverSfx, playClickSfx, playTransitionSfx } = useAudio();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    playTransitionSfx();
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled
          ? 'border-b border-[#D6B15E]/15 bg-[#050505]/80 backdrop-blur-lg py-3'
          : 'bg-gradient-to-b from-[#050505]/90 to-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-8">
        {/* Monogram */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#hero');
          }}
          className="group flex items-center gap-3 focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center border border-[#D6B15E]/50 bg-[#0B0B0D]/90 font-cinematic text-sm font-semibold tracking-widest text-[#D6B15E] transition-all group-hover:border-[#D6B15E] group-hover:shadow-[0_0_20px_rgba(214,177,94,0.3)]">
            CS
          </span>
          <div className="hidden flex-col sm:flex">
            <span className="font-cinematic text-xs font-semibold tracking-[0.26em] text-[#F5F2EB]">
              CALEB SAMRAJ
            </span>
            <span className="font-mono-tech text-[9px] tracking-[0.24em] text-[#D6B15E]/80">
              SOFTWARE &amp; AI ENGINEER
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-6 lg:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onMouseEnter={playHoverSfx}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.href);
              }}
              className="font-display-sans text-[11px] font-medium tracking-[0.22em] text-[#9A958B] transition-colors hover:text-[#D6B15E]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right HUD */}
        <div className="flex items-center gap-3">
          <AudioControls />
          <button
            type="button"
            onClick={() => {
              playClickSfx();
              setMobileOpen((prev) => !prev);
            }}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-9 w-9 items-center justify-center border border-[#D6B15E]/25 bg-[#0B0B0D]/80 text-[#D6B15E] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-b border-[#D6B15E]/20 bg-[#050505]/95 px-6 py-6 backdrop-blur-xl lg:hidden">
          <nav className="flex flex-col gap-4" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="flex items-center justify-between border-b border-white/5 pb-3 font-display-sans text-xs tracking-[0.25em] text-[#F5F2EB] hover:text-[#D6B15E]"
              >
                <span>{item.label}</span>
                <span className="font-mono-tech text-[10px] text-[#D6B15E]/60">
                  0{idx + 1}
                </span>
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};
