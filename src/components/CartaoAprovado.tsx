import { Linkedin, MapPin } from 'lucide-react';
import { config } from '../data/config';
import type { Aprovado } from '../data/aprovados';
import LinkExterno from './LinkExterno';

export default function CartaoAprovado({ aprovado: a }: { aprovado: Aprovado }) {
  const t = config.aprovados;
  return (
    <article className="flex h-full flex-col rounded-lg border border-navy-600/60 bg-navy-800/60 p-5">
      <div className="min-w-0">
        <h3 className="break-words text-base font-extrabold uppercase leading-tight tracking-tight text-white">{a.nome}</h3>
        {a.area && <p className="mt-1 text-sm font-medium text-gold-400">{a.area}</p>}
      </div>

      <dl className="mt-4 space-y-2 text-sm">
        <div className="flex items-start gap-1.5">
          <dt className="sr-only">{t.rotuloCidade}</dt>
          <MapPin aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" />
          <dd className="font-medium text-white">
            {a.cidade} <span className="text-slate-300">· {a.estado}</span>
          </dd>
        </div>
      </dl>

      {a.frase && <p className="mt-4 border-l-2 border-gold-400 pl-3 text-sm italic text-slate-300">{a.frase}</p>}

      {a.linkedin && (
        <LinkExterno
          href={a.linkedin}
          ariaLabel={`${t.rotuloLinkedin} ${a.nome}`}
          className="mt-auto inline-flex w-fit items-center gap-1.5 pt-4 text-sm font-medium text-slate-300 hover:text-gold-400"
        >
          <Linkedin aria-hidden="true" className="h-4 w-4" />
          LinkedIn
        </LinkExterno>
      )}
    </article>
  );
}
