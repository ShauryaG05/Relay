import { useState } from 'react';
import { Link } from 'react-router-dom';
import { IconMenu, IconX, IconZap } from './Icons';

export default function HomeNavbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Capabilities', href: '#capabilities' },
    { label: 'Simulator', href: '#simulator' },
    { label: 'Install', href: '#install' },
    { label: 'Fleet', href: '#fleet' },
    { label: 'Comparison', href: '#comparison' },
    { label: 'FAQ', href: '#faq' }
  ];

  const marqueeItems = [
    'macOS Sequoia 15.2',
    'Windows 11 Pro',
    'Ubuntu & Arch Linux',
    'Sub-15ms Dispatch',
    '0.0% Idle CPU',
    'TLS 1.3 End-to-End',
    'Headless Remote Shell',
    'Zero Port Forwarding'
  ];

  return (
    <>
      <header className="sticky top-0 z-50 bg-white text-black border-b border-[#F0F0F0]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12 h-14 flex items-center justify-between gap-4">
          {/* Left: Monochrome Wordmark + Primary Nav */}
          <div className="flex items-center gap-8">
            <Link
              to="/"
              className="flex items-center gap-2 text-black hover:opacity-80 transition-opacity"
            >
              <span className="w-7 h-7 rounded-full bg-black text-white flex items-center justify-center">
                <IconZap className="w-3.5 h-3.5" />
              </span>
              <span className="text-[20px] font-medium tracking-[-0.03em] text-black">
                Relay
              </span>
            </Link>

            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="px-3 py-2 rounded-full text-[16px] font-[330] tracking-[-0.14px] text-black hover:bg-[#F5F5F5] transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Right: Secondary & Primary Pill CTAs + Mobile Hamburger */}
          <div className="flex items-center gap-2.5">
            <a
              href="#install"
              className="hidden sm:inline-flex items-center justify-center rounded-[50px] bg-white text-black border border-[#E5E5E5] hover:bg-[#F5F5F5] px-[18px] pt-[8px] pb-[10px] text-[15px] font-[480] tracking-[-0.10px] min-h-[40px] transition-colors"
            >
              Install agent
            </a>

            <Link
              to="/dashboard"
              className="hidden sm:inline-flex items-center justify-center rounded-[50px] bg-black text-white px-[20px] py-[9px] text-[15px] font-[480] tracking-[-0.10px] min-h-[40px] transition-transform active:scale-[0.98]"
            >
              Launch console
            </Link>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden w-10 h-10 rounded-full bg-[#F5F5F5] text-black flex items-center justify-center transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <IconX className="w-5 h-5" /> : <IconMenu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Full-canvas mobile overlay */}
        {mobileMenuOpen && (
          <div className="lg:hidden fixed inset-x-0 top-14 bottom-0 bg-white z-50 px-6 py-8 flex flex-col justify-between overflow-y-auto border-t border-[#E5E5E5]">
            <nav className="flex flex-col gap-2">
              {navLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-3 px-4 rounded-[8px] text-[22px] font-[340] tracking-[-0.26px] text-black hover:bg-[#F5F5F5]"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="flex flex-col gap-3 pt-8 border-t border-[#E5E5E5]">
              <a
                href="#install"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full inline-flex items-center justify-center rounded-[50px] bg-white text-black border border-[#E5E5E5] px-6 py-3 text-[18px] font-[480] min-h-[44px]"
              >
                Install agent
              </a>
              <Link
                to="/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full inline-flex items-center justify-center rounded-[50px] bg-black text-white px-6 py-3 text-[18px] font-[480] min-h-[44px]"
              >
                Launch console
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Marquee Strip — Inverse Canvas black ribbon directly under top nav */}
      <div className="bg-black text-white h-9 flex items-center overflow-hidden border-b border-black">
        <div className="animate-marquee flex items-center whitespace-nowrap">
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <span
              key={idx}
              className="inline-flex items-center text-[14px] font-[330] tracking-[-0.10px] text-white mx-6"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-white mr-3 inline-block" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
