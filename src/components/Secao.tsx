import type { ReactNode } from 'react';
import { useRevelar } from '../lib/useRevelar';

type Props = {
  id: string;
  tituloId: string;
  children: ReactNode;
  alternada?: boolean;
};

/** Seção padrão: fundo em gradiente, largura máxima e fade discreto ao aparecer. */
export default function Secao({ id, tituloId, children, alternada = false }: Props) {
  const { ref, visivel } = useRevelar<HTMLDivElement>();
  return (
    <section
      id={id}
      aria-labelledby={tituloId}
      className={`relative scroll-mt-16 py-16 sm:py-24 ${alternada ? 'fundo-secao-alt' : 'fundo-secao'}`}
    >
      <div
        ref={ref}
        className={`mx-auto max-w-6xl px-4 transition duration-500 ease-out sm:px-6 lg:px-8 ${
          visivel ? 'translate-y-0 opacity-100' : 'motion-safe:translate-y-3 motion-safe:opacity-0'
        }`}
      >
        {children}
      </div>
    </section>
  );
}
