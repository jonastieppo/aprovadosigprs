import { Mail } from 'lucide-react';
import { config } from '../data/config';
import { formatarData } from '../lib/texto';

export default function Footer() {
  const { rodape } = config;
  return (
    <footer className="border-t border-navy-800 bg-navy-950 py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 text-sm text-slate-300 sm:px-6 lg:px-8">
        <p className="font-extrabold uppercase tracking-tight text-white">{rodape.comissao}</p>
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <Mail aria-hidden="true" className="h-4 w-4 text-gold-500" />
          <span>{rodape.rotuloImprensa}:</span>
          <a
            href={`mailto:${config.contatoImprensa}`}
            className="break-all font-medium text-white underline decoration-gold-400 underline-offset-2 hover:text-gold-400"
          >
            {config.contatoImprensa}
          </a>
        </p>
        <p>
          {rodape.rotuloAtualizacao}: {formatarData(config.ultimaAtualizacao)}
        </p>
        <p className="max-w-3xl border-t border-navy-800 pt-4 text-xs">{rodape.aviso}</p>
      </div>
    </footer>
  );
}
