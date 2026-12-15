import { Github, Linkedin, Mail } from 'lucide-react';
import { SOCIAL_LINKS } from '@/data/portfolio';
import { cn } from '@/lib/utils';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';

interface SocialLinksProps {
  size?: 'sm' | 'md';
  className?: string;
}

export default function SocialLinks({
  size = 'md',
  className,
}: SocialLinksProps) {
  const sizeClass = size === 'sm' ? 'w-9 h-9' : 'w-10 h-10';
  const iconClass = size === 'sm' ? 'w-4 h-4' : 'w-[18px] h-[18px]';

  const renderIcon = (id: 'linkedin' | 'email' | 'whatsapp') => {
    switch (id) {
      case 'linkedin':
        return <Linkedin className={iconClass} aria-hidden="true" />;
      case 'email':
        return <Mail className={iconClass} aria-hidden="true" />;
      case 'whatsapp':
        return <FontAwesomeIcon
                  icon={faWhatsapp} className={iconClass} aria-hidden="true" />;
      // case 'github':
      //   return <Github className={iconClass} aria-hidden="true" />;
    }
  };

  return (
    <div className={cn('flex items-center gap-3', className)}>
      {SOCIAL_LINKS.map((item) => (
        <a
          key={item.id}
          href={item.href}
          target={item.external ? '_blank' : undefined}
          rel={item.external ? 'noopener noreferrer' : undefined}
          aria-label={`Mohamed Afridh on ${item.label}`}
          className={cn(
            'inline-flex items-center justify-center rounded-full bg-surface-container text-on-surface-variant border border-outline-variant/60 hover:border-primary hover:text-primary transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
            sizeClass
          )}
        >
          {renderIcon(item.id)}
        </a>
      ))}
    </div>
  );
}
