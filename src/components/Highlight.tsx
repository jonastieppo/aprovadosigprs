import type { ReactNode } from 'react';

type Props = {
  children: ReactNode;
  /**
   * "escuro" (padrão): texto navy sobre dourado, contraste AA em qualquer tamanho.
   * "claro": texto branco sobre dourado, como na arte — só em títulos grandes (≥ 24px bold).
   */
  tom?: 'escuro' | 'claro';
};

export default function Highlight({ children, tom = 'escuro' }: Props) {
  const cor = tom === 'claro' ? 'text-white' : 'text-navy-950';
  return (
    <span className={`inline-block rounded-[3px] bg-gold-500 px-2 leading-[1.15] ${cor} [box-decoration-break:clone]`}>
      {children}
    </span>
  );
}
