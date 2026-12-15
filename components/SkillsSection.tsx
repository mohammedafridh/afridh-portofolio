'use client';

import { motion } from 'motion/react';
import {
  CloudCheck,
  Database,
  Globe,
  Network,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '@/data/portfolio';
import type { SkillCategory } from '@/types/portfolio';
import { cn } from '@/lib/utils';

export default function SkillsSection() {
  const renderIcon = (category: SkillCategory) => {
    const colorClass =
      category.accent === 'secondary' ? 'text-secondary' : 'text-primary';

    switch (category.iconName) {
      case 'globe':
        return <Globe className={cn('w-5 h-5', colorClass)} aria-hidden="true" />;
      case 'terminal':
        return <Terminal className={cn('w-5 h-5', colorClass)} aria-hidden="true" />;
      case 'database':
        return <Database className={cn('w-5 h-5', colorClass)} aria-hidden="true" />;
      case 'network':
        return <Network className={cn('w-5 h-5', colorClass)} aria-hidden="true" />;
      case 'cloud':
        return <CloudCheck className={cn('w-5 h-5', colorClass)} aria-hidden="true" />;
      case 'shield':
        return <ShieldCheck className={cn('w-5 h-5', colorClass)} aria-hidden="true" />;
    }
  };

  return (
    <section
      id="skills"
      className="py-12 lg:py-24 border-b border-outline-variant/30 bg-surface-dim/50"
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
            Capabilities
          </span>
          <h2 className="font-headline text-[26px] leading-[32px] md:text-[36px] md:leading-[44px] tracking-[-0.7px] font-bold text-on-surface text-balance">
            Technical Skills
          </h2>
          <p className="font-body text-[15px] leading-[24px] text-on-surface-variant">
            A focused engineering toolkit across frontend interfaces, backend
            services, enterprise ERP integration, and production infrastructure.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {SKILL_CATEGORIES.map((category,index) => (
            <article
              key={category.id}
              data-aos="zoom-in-right" data-aos-anchor-placement="top-center" data-aos-delay={`${index*100}`}
              className={cn(
                'h-full p-6 rounded-lg bg-surface-container-low border border-outline-variant/50 flex flex-col gap-4 transition-colors duration-200',
                category.accent === 'secondary'
                  ? 'hover:border-secondary/50'
                  : 'hover:border-primary/50'
              )}
            >
              <div className="flex items-center gap-2">
                {renderIcon(category)}
                <h3 className="font-headline text-[20px] leading-[28px] tracking-[-0.2px] font-semibold text-on-surface">
                  {category.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 rounded bg-surface-container border border-outline-variant/50 font-mono text-[12px] leading-[16px] tracking-[0.2px] font-medium text-on-surface"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
