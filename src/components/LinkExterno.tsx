import type { ReactNode } from 'react';
import { config } from '../data/config';

type Props = { href: string; children: ReactNode; className?: string; ariaLabel?: string };

/** Link para fora do site: sempre abre em nova aba com rel seguro. */
export default function LinkExterno({ href, children, className = '', ariaLabel }: Props) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-label={ariaLabel ? `${ariaLabel} ${config.interface.abreNovaAba}` : undefined}
    >
      {children}
      {!ariaLabel && <span className="sr-only"> {config.interface.abreNovaAba}</span>}
    </a>
  );
}
