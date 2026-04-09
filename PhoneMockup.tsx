'use client';

import { useEffect, useState } from 'react';

const STEPS = [
  { from: 'customer', text: 'ORDER' },
  { from: 'chopa', text: "Auntie Ama's: Jollof GHS 55, Waakye GHS 35. Reply 1 or 2." },
  { from: 'customer', text: '1 x Jollof' },
  { from: 'chopa', text: 'Total GHS 55.00. Pay with MoMo? Reply YES.' },
  { from: 'customer', text: 'YES' },
  { from: 'chopa', text: 'MoMo prompt sent. Paid ✓ Order #AMA-20260408-0001 confirmed.' },
] as const;

export function PhoneMockup() {
  const [visibleCount, setVisibleCount] = useState(1);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduceMotion(mq.matches);
    const onChange = () => setReduceMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (reduceMotion) {
      setVisibleCount(STEPS.length);
      return;
    }
    const id = window.setInterval(() => {
      setVisibleCount((c) => (c >= STEPS.length ? 1 : c + 1));
    }, 2200);
    return () => window.clearInterval(id);
  }, [reduceMotion]);

  return (
    <div className="relative mx-auto w-[min(100%,280px)]">
      <div
        className="rounded-[2rem] border-2 border-amber/40 bg-[#1a120c] p-3 shadow-xl shadow-black/40"
        role="img"
        aria-label="Phone showing SMS order conversation with Chopa"
      >
        <div className="mb-2 flex items-center justify-between px-1">
          <span className="text-[10px] font-medium uppercase tracking-wider text-sand/50">
            Messages
          </span>
          <span className="h-2 w-2 rounded-full bg-terracotta" aria-hidden />
        </div>
        <div className="flex max-h-[320px] min-h-[280px] flex-col gap-2 overflow-hidden rounded-2xl bg-earth px-2 py-3">
          {STEPS.slice(0, visibleCount).map((step, i) => (
            <div
              key={`${i}-${step.text}`}
              className={`max-w-[92%] rounded-2xl px-3 py-2 text-[13px] leading-snug transition-opacity duration-300 ${
                step.from === 'customer'
                  ? 'ml-auto bg-terracotta/90 text-sand'
                  : 'mr-auto border border-amber/25 bg-sand/10 text-sand'
              }`}
            >
              {step.text}
            </div>
          ))}
        </div>
        <div className="mt-2 flex justify-center">
          <div className="h-1 w-16 rounded-full bg-sand/20" aria-hidden />
        </div>
      </div>
    </div>
  );
}
