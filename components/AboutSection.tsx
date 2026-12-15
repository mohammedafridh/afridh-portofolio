'use client';

import { motion } from 'motion/react';
import { Award, FileText, Layers, Rocket } from 'lucide-react';
import { ABOUT_HIGHLIGHTS } from '@/data/portfolio';
import type { AboutHighlight } from '@/types/portfolio';
import { cn } from '@/lib/utils';

interface AboutSectionProps {
  onDownloadResume: () => void;
}

export default function AboutSection({ onDownloadResume }: AboutSectionProps) {
  const renderIcon = (highlight: AboutHighlight) => {
    const colorClass =
      highlight.accent === 'secondary' ? 'text-secondary' : 'text-primary';

    switch (highlight.iconName) {
      case 'award':
        return <Award className={cn('w-5 h-5', colorClass)} aria-hidden="true" />;
      case 'layers':
        return <Layers className={cn('w-5 h-5', colorClass)} aria-hidden="true" />;
      case 'rocket':
        return <Rocket className={cn('w-5 h-5', colorClass)} aria-hidden="true" />;
    }
  };

  return (
    <section
      id="about"
      className="py-12 lg:py-24 border-b border-outline-variant/30"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
      >
        <div className="lg:col-span-6 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-[12px] leading-[16px] tracking-widest uppercase font-medium text-primary">
              About
            </span>
            <h2 className="font-headline text-[26px] leading-[32px] md:text-[36px] md:leading-[44px] tracking-[-0.7px] font-bold text-on-surface text-balance">
              A Little About Me
            </h2>
          </div>

          <div className="flex flex-col gap-4 max-w-prose">
            <p className="font-body text-[17px] leading-[28px] text-on-surface-variant text-pretty">
              With over{' '}
              <span className="text-on-surface font-semibold tabular-nums">
                3+ years of software engineering experience,
              </span>{' '}
              I specialize in building scalable full-stack applications, 
              and software that addresses real-world business requirements.
            </p>
            <p className="font-body text-[15px] leading-[24px] text-on-surface-variant text-pretty">
              My experience includes integrating external applications with{' '}
              <span className="text-on-surface font-medium">
                SAP Business One
              </span>{' '}
              via Service Layer and HANA SQL to reduce individual SAP licence requirements,
              secure REST APIs, relational and NoSQL database architecture, and end-to-end
              production deployments.
            </p>
          </div>

          <div className="pt-1">
            <button
              type="button"
              onClick={onDownloadResume}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-surface-container-high text-on-surface border border-outline-variant font-label text-[14px] leading-[20px] font-semibold hover:border-primary hover:text-primary transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <FileText className="w-[18px] h-[18px]" aria-hidden="true" />
              <span>Download Resume</span>
            </button>
          </div>
        </div>

        {/* Three Compact Highlight Cards */}
        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
          {ABOUT_HIGHLIGHTS.map((item,index) => (
            <article
              key={item.id}
              data-aos="zoom-in-up" data-aos-anchor-placement="top-center" data-aos-delay={`${index*100}`}
              className="p-6 rounded-lg bg-surface-container-low border border-outline-variant/50 flex items-start gap-4"
            >
              <div
                className={cn(
                  'w-10 h-10 rounded-md flex items-center justify-center shrink-0 border',
                  item.accent === 'secondary'
                    ? 'bg-secondary-container/20 border-secondary/30'
                    : 'bg-primary-container/15 border-primary/30'
                )}
              >
                {renderIcon(item)}
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="font-headline text-[20px] leading-[28px] tracking-[-0.2px] font-semibold text-on-surface tabular-nums">
                  {item.title}
                </h3>
                <p className="font-body text-[13px] leading-[20px] text-on-surface-variant">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
