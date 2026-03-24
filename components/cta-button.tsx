'use client';

import { MouseEvent } from 'react';
import { ArrowRight } from '@/components/icons';

type CTAButtonProps = {
  href: string;
  label: string;
  variant?: 'primary' | 'secondary';
  className?: string;
  eventLabel: string;
};

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export function CTAButton({ href, label, variant = 'primary', className = '', eventLabel }: CTAButtonProps) {
  const styleClass = variant === 'primary' ? 'primary-button' : 'secondary-button';

  const handleClick = (_event: MouseEvent<HTMLAnchorElement>) => {
    window.gtag?.('event', 'cta_click', {
      event_category: 'engagement',
      event_label: eventLabel,
    });

    window.fbq?.('trackCustom', 'CTA_Click', {
      event_label: eventLabel,
    });
  };

  return (
    <a href={href} onClick={handleClick} className={`${styleClass} ${className}`}>
      <span>{label}</span>
      <ArrowRight className="ml-2 h-5 w-5" />
    </a>
  );
}
