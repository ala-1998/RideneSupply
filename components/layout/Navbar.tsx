'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image'; // 👈 Zidna hadhi
import { cn } from '@/lib/utils';
import { useOrder } from '@/components/providers/OrderProvider';

const LINKS = [
  { href: '#catalogue', label: 'Catalogue' },
  { href: '#categories', label: 'Catégories' },
  { href: '#process', label: 'Commander' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { count, openModal } = useOrder();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-40 transition-all duration-500',
        scrolled
          ? 'border-b border-white/[0.06] bg-ink-950/80 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      )}
    >
      <div className="container-x flex h-16 items-center justify-between gap-6 md:h-20">
        
        {/* LOGO HNA */}
        <a href="#top" className="group flex items-center gap-2.5">
          <Image 
            src="/logo.png" 
            alt="Bessou Logo" 
            width={140} 
            height={45} 
            className="h-12 md:h-14 w-auto object-contain"
            priority 
          />
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[13px] font-medium text-white/55 transition-colors hover:text-gold-300"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1.5 text-[11px] font-medium text-emerald-300 sm:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse-soft" />
            Stock vérifié en direct
          </span>

          <button
            onClick={openModal}
            className="relative rounded-full bg-gradient-to-b from-gold-400 to-gold-600 px-4 py-2 text-[13px] font-semibold text-ink-950 transition hover:shadow-glow active:scale-[0.98]"
          >
            Commander
            {count > 0 && (
              <span className="absolute -right-1.5 -top-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-white px-1 text-[10px] font-bold text-ink-950">
                {count}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}