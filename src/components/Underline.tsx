import type { ReactNode } from 'react';

export default function Underline({ children }: { children: ReactNode }) {
  return (
    <span className="underline decoration-gold-400 decoration-2 underline-offset-[6px]">{children}</span>
  );
}
