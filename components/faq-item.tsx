'use client';

import { useState } from 'react';

type FAQItemProps = {
  question: string;
  answer: string;
};

export function FAQItem({ question, answer }: FAQItemProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="glass-panel overflow-hidden rounded-3xl">
      <button
        type="button"
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
      >
        <span className="text-base font-semibold text-white sm:text-lg">{question}</span>
        <span className="text-2xl text-accentSoft">{open ? '−' : '+'}</span>
      </button>
      <div className={`grid transition-all duration-300 ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
        <div className="overflow-hidden">
          <p className="px-6 pb-6 text-sm leading-7 text-slate-300 sm:text-base">{answer}</p>
        </div>
      </div>
    </div>
  );
}
