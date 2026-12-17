'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_DATA } from '@/lib/portfolioData';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative py-20 md:py-28 bg-[#FAF6F0] text-[#1C1917] border-t border-[#E2DAD0]"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-8">
        <div className="mb-12">
          <div className="inline-block -rotate-1 bg-[#22408C] text-white font-mono text-[11px] font-semibold tracking-[0.18em] px-3 py-1 mb-4 uppercase">
            FAQ // 03B
          </div>
          <h2
            id="faq-heading"
            className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#1C1917]"
          >
            Frequently Asked Questions
          </h2>
        </div>

        <div className="divide-y divide-[#E2DAD0] border-y border-[#E2DAD0]">
          {FAQ_DATA.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question} className="py-5">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="w-full flex items-center justify-between gap-4 text-left group"
                >
                  <span className="font-display text-base sm:text-lg font-bold text-[#1C1917] group-hover:text-[#FF8A00] transition-colors">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#57534E] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#FF8A00]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="mt-3 text-sm sm:text-base text-[#57534E] leading-relaxed pr-8">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
