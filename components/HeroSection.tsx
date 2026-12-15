'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { ArrowRight, Braces, Code2, Server, Zap } from 'lucide-react';
import { PROFILE } from '@/data/portfolio';
import SocialLinks from '@/components/SocialLinks';

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-outline-variant/30"
    >
      <div className="absolute inset-0 bg-tech-grid pointer-events-none" />
      <div className="absolute inset-0 hero-glow pointer-events-none" />

      <div className="relative max-w-[1200px] mx-auto px-6 py-12 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 flex flex-col gap-6"
        >
          <div className="flex flex-col gap-2">
            <span className="font-mono text-[12px] leading-[16px] tracking-widest uppercase font-medium text-primary">
              {PROFILE.greeting}
            </span>

            <h1 className="font-display text-[32px] leading-[38px] tracking-[-0.6px] md:text-[56px] md:leading-[62px] md:tracking-[-1.4px] font-extrabold text-on-surface text-balance">
              {PROFILE.name}
            </h1>

            <p className="font-headline text-[20px] leading-[28px] md:text-[24px] md:leading-[32px] tracking-[-0.3px] font-bold text-on-surface-variant text-balance">
              {PROFILE.headline}
            </p>
          </div>

          

          <p className="font-body text-[17px] leading-[28px] text-on-surface-variant max-w-prose text-pretty">
            I&apos;m a Full Stack Developer specializing in building scalable web applications, 
            enterprise solutions, and modern digital experiences using{' '}
            <span className="text-primary font-medium">React.js</span>,{' '}
            <span className="text-secondary font-medium">Next.js</span>, {' '}
            <span className="text-primary font-medium">Node.js</span>, and{' '}
            <span className="text-primary font-medium">Databases</span>.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-primary-container text-on-primary-container font-label text-[14px] leading-[20px] font-semibold hover:bg-primary hover:text-on-primary transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span>Explore My Work</span>
              <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-surface-container-high text-on-surface border border-outline-variant font-label text-[14px] leading-[20px] font-semibold hover:border-primary hover:text-primary transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span>Get In Touch</span>
            </a>
          </div>

          <div className="flex items-center gap-4 pt-2">
            <span className="font-mono text-[12px] leading-[16px] tracking-[0.2px] font-medium text-outline">
              Connect:
            </span>
            <SocialLinks size="md" />
          </div>
        </motion.div>

        {/* Right Column: Visual + Floating Tech Badges */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
          className="lg:col-span-5 relative flex items-center justify-center"
        >
          <div className="relative w-full max-w-[440px]">
            <div className="rounded-xl overflow-hidden border border-outline-variant/60 bg-surface-container-low p-2">
              <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-surface-container">
                <Image
                  src={PROFILE.heroImage}
                  alt={PROFILE.heroImageAlt}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 440px"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
              </div>
            </div>

            {/* Floating Badge 1: React.js */}
            <div className="animate-float-1 absolute -top-3 left-4 md:-left-4 px-4 py-2 rounded-md bg-surface-container/90 backdrop-blur-md border border-primary/40 flex items-center gap-2">
              <Code2 className="w-[17px] h-[17px] text-primary" aria-hidden="true" />
              <span className="font-mono text-[12px] leading-[16px] font-medium text-on-surface">
                React.js
              </span>
            </div>

            {/* Floating Badge 2: Next.js */}
            <div className="animate-float-2 absolute top-1/4 -right-3 md:-right-5 px-4 py-2 rounded-md bg-surface-container/90 backdrop-blur-md border border-secondary/40 flex items-center gap-2">
              <Zap className="w-[17px] h-[17px] text-secondary" aria-hidden="true" />
              <span className="font-mono text-[12px] leading-[16px] font-medium text-on-surface">
                Next.js
              </span>
            </div>

            {/* Floating Badge 3: Node.js */}
            <div className="animate-float-3 absolute -bottom-3 left-6 px-4 py-2 rounded-md bg-surface-container/90 backdrop-blur-md border border-primary/40 flex items-center gap-2">
              <Server className="w-[17px] h-[17px] text-primary" aria-hidden="true" />
              <span className="font-mono text-[12px] leading-[16px] font-medium text-on-surface">
                Node.js
              </span>
            </div>

            {/* Floating Badge 4: TypeScript */}
            <div className="animate-float-1 absolute bottom-8 -right-2 md:-right-4 px-4 py-2 rounded-md bg-surface-container/90 backdrop-blur-md border border-outline-variant flex items-center gap-2">
              <Braces className="w-[17px] h-[17px] text-primary" aria-hidden="true" />
              <span className="font-mono text-[12px] leading-[16px] font-medium text-on-surface">
                TypeScript
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
