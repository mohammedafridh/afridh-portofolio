'use client';

import { motion } from 'motion/react';
import { EXPERIENCE_ENTRIES } from '@/data/portfolio';
import { cn } from '@/lib/utils';

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="py-12 lg:py-24 border-b border-outline-variant/30"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-[1200px] mx-auto px-6 flex flex-col gap-12"
      >
        <div className="flex flex-col gap-2 max-w-2xl" data-aos="zoom-in-right">
          <span className="font-mono text-[12px] leading-[16px] tracking-widest uppercase font-medium text-primary">
            Career
          </span>
          <h2 className="font-headline text-[26px] leading-[32px] md:text-[36px] md:leading-[44px] tracking-[-0.7px] font-bold text-on-surface text-balance">
            Professional Experience
          </h2>
        </div>

        <div className="relative pl-6 md:pl-8 border-l border-outline-variant/60 flex flex-col gap-8">
          {EXPERIENCE_ENTRIES.map((entry) => {
            const nodeColor =
              entry.dotAccent === 'primary'
                ? 'bg-primary-container'
                : entry.dotAccent === 'secondary'
                  ? 'bg-secondary'
                  : 'bg-outline';

            return (
              <article
                key={entry.id}
                className="relative p-6 rounded-lg bg-surface-container-low border border-outline-variant/50 flex flex-col gap-4"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute -left-[33px] md:-left-[41px] top-7 w-4 h-4 rounded-full border-4 border-surface',
                    nodeColor
                  )}
                />

                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                  <div>
                    <h3 className="font-headline text-[20px] leading-[28px] tracking-[-0.2px] font-semibold text-on-surface">
                      {entry.role}
                    </h3>
                    <p className="font-title text-[16px] leading-[24px] font-semibold text-primary">
                      {entry.company}
                    </p>
                  </div>

                  <span className="font-mono text-[12px] leading-[16px] tracking-[0.2px] font-medium text-on-surface-variant self-start md:self-auto tabular-nums">
                    {entry.period}
                  </span>
                </div>

                {entry.highlights && (
                  <ul className="flex flex-col gap-2 font-body text-[15px] leading-[24px] text-on-surface-variant list-disc pl-5">
                    {entry.highlights.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}

                {entry.summary && (
                  <p className="font-body text-[15px] leading-[24px] text-on-surface-variant">
                    {entry.summary}
                  </p>
                )}
              </article>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
