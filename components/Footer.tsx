import { ArrowUp } from 'lucide-react';
import { PROFILE } from '@/data/portfolio';
import SocialLinks from '@/components/SocialLinks';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-outline-variant/40 bg-surface-dim py-8">
      <div className="max-w-[1200px] mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex flex-col sm:flex-row items-center gap-2 text-center sm:text-left">
          <p className="font-body text-[13px] leading-[20px] text-on-surface-variant">
            Designed &amp; Developed by{' '}
            <span className="text-on-surface font-medium">{PROFILE.name}</span>
          </p>
          <span className="hidden sm:inline text-outline-variant" aria-hidden="true">
            •
          </span>
          <p className="font-mono text-[12px] leading-[16px] tracking-[0.2px] font-medium text-outline tabular-nums">
            © {currentYear} {PROFILE.name}
          </p>
        </div>

        <div className="flex items-center gap-4">
          <SocialLinks size="sm" />

          <a
            href="#home"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-surface-container border border-outline-variant/60 font-label text-[12px] leading-[16px] font-medium text-on-surface-variant hover:border-primary hover:text-primary transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary animate-pulse"
          >
            <ArrowUp className="w-4 h-4" aria-hidden="true" />
            <span>Back to Top</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
