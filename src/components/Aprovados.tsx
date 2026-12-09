import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { config } from '../data/config';
import { aprovados } from '../data/aprovados';
import { normalizar } from '../lib/texto';
import CartaoAprovado from './CartaoAprovado';
import SectionTitle from './SectionTitle';
import Secao from './Secao';

const estados = Array.from(new Set(aprovados.map((a) => a.estado))).sort((a, b) => a.localeCompare(b, 'pt-BR'));

function classeChip(ativo: boolean): string {
  return `rounded-full border px-4 py-2 text-sm font-bold transition-colors ${
    ativo
      ? 'border-gold-500 bg-gold-500 text-navy-950'
      : 'border-navy-600 bg-navy-900 text-white hover:border-gold-400 hover:text-gold-400'
  }`;
}

export default function Aprovados() {
  const t = config.aprovados;
  const [estado, setEstado] = useState<string | null>(null);
  const [busca, setBusca] = useState('');

  const filtrados = useMemo(() => {
    const termo = normalizar(busca);
    return aprovados.filter(
      (a) => (estado === null || a.estado === estado) && (termo === '' || normalizar(a.nome).includes(termo)),
    );
  }, [estado, busca]);

  return (
    <Secao id="aprovados" tituloId="aprovados-titulo">
      <SectionTitle id="aprovados-titulo" titulo={t.titulo} destaque={t.destaque} introducao={t.introducao} />

      <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div role="group" aria-label={t.filtroRotulo} className="flex flex-wrap gap-2">
          <button type="button" aria-pressed={estado === null} className={classeChip(estado === null)} onClick={() => setEstado(null)}>
            {t.filtroTodas}
          </button>
          {estados.map((e) => (
            <button key={e} type="button" aria-pressed={estado === e} className={classeChip(estado === e)} onClick={() => setEstado(e)}>
              {e}
            </button>
          ))}
        </div>

        <div className="w-full lg:max-w-xs">
          <label htmlFor="busca-aprovado" className="sr-only">
            {t.buscaRotulo}
          </label>
          <div className="relative">
            <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-300" />
            <input
              id="busca-aprovado"
              type="search"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              placeholder={t.buscaPlaceholder}
              autoComplete="off"
              className="w-full rounded-md border border-navy-600 bg-navy-900 py-2.5 pl-9 pr-3 text-base text-white placeholder:text-slate-300/80 focus:border-gold-400 sm:text-sm"
            />
          </div>
        </div>
      </div>

      <p aria-live="polite" className="sr-only">
        {filtrados.length} {filtrados.length === 1 ? t.resultadoSingular : t.resultadoPlural}
      </p>

      {filtrados.length > 0 ? (
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtrados.map((a) => (
            <li key={a.nome}>
              <CartaoAprovado aprovado={a} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-lg border border-navy-600/60 bg-navy-800/40 p-6 text-center text-slate-300">{t.nenhumResultado}</p>
      )}
    </Secao>
  );
}
