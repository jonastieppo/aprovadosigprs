import { useEffect, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { config } from '../data/config';
import { copiarTexto } from '../lib/texto';

type Props = { texto: string; rotulo: string; className?: string };

export default function BotaoCopiar({ texto, rotulo, className = '' }: Props) {
  const [copiado, setCopiado] = useState(false);

  useEffect(() => {
    if (!copiado) return;
    const t = window.setTimeout(() => setCopiado(false), 2000);
    return () => window.clearTimeout(t);
  }, [copiado]);

  return (
    <button
      type="button"
      onClick={async () => setCopiado(await copiarTexto(texto))}
      className={`inline-flex items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-extrabold uppercase tracking-wide text-navy-950 transition-colors ${
        copiado ? 'bg-white' : 'bg-gold-500 hover:bg-gold-400'
      } ${className}`}
    >
      {copiado ? <Check aria-hidden="true" className="h-4 w-4" /> : <Copy aria-hidden="true" className="h-4 w-4" />}
      <span aria-live="polite">{copiado ? config.redesSecao.copiado : rotulo}</span>
    </button>
  );
}
