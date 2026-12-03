import { config } from '../data/config';
import { diasDesde } from '../lib/dias';

const numero = new Intl.NumberFormat('pt-BR');
const porcento = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 0 });

/** "AAAA-MM-DD" → "DD/MM/AAAA" sem passar por Date (evita erro de fuso). */
function dataCurta(iso: string): string {
  const [a, m, d] = iso.trim().split('-');
  return `${d}/${m}/${a}`;
}

export default function ContadorHomologacao() {
  const { contador } = config;
  const dias = Math.max(diasDesde(config.homologacao), 0);
  const restantes = config.validadeConcurso ? -diasDesde(config.validadeConcurso) : null;
  const unidade = (n: number) => (n === 1 ? contador.unidadeDia : contador.unidadeDias);

  const total = restantes !== null ? dias + restantes : 0;
  const mostrarBarra = restantes !== null && restantes >= 0 && total > 0;
  const fracao = mostrarBarra ? Math.min(Math.max(dias / total, 0), 1) : 0;
  const pct = fracao * 100;

  return (
    <div className="flex w-full max-w-xl flex-col gap-3 rounded-lg border border-navy-600/60 bg-navy-900/70 px-6 py-5">
      <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="text-5xl font-black leading-none tracking-tight text-gold-500 sm:text-6xl">
          {numero.format(dias)}
        </span>
        <span className="text-sm font-bold uppercase tracking-wide text-white sm:text-base">
          {unidade(dias)} {contador.legenda}
        </span>
      </p>
      {restantes !== null && restantes >= 0 && (
        <p className="text-sm font-medium text-slate-300">
          {contador.legendaValidadeAntes}{' '}
          <strong className="font-extrabold text-gold-400">
            {numero.format(restantes)} {unidade(restantes)}
          </strong>
          {contador.legendaValidadeDepois && ` ${contador.legendaValidadeDepois}`}
        </p>
      )}

      {mostrarBarra && restantes !== null && (
        <figure className="mt-1">
          <div
            role="progressbar"
            aria-label={contador.barraRotulo}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(pct)}
            aria-valuetext={`${porcento.format(pct)}% ${contador.barraDecorrido}`}
            className="relative h-4 w-full overflow-hidden rounded-sm bg-navy-800 ring-1 ring-inset ring-navy-600/70"
          >
            <div
              className="h-full bg-gold-500 motion-safe:transition-[width] motion-safe:duration-700"
              style={{ width: `${pct}%` }}
            />
          </div>
          <div className="mt-2 flex items-start justify-between gap-4 text-xs font-medium text-slate-300">
            <span>
              <span className="block font-bold uppercase tracking-wide text-white">
                {contador.barraInicio}
              </span>
              {dataCurta(config.homologacao)}
            </span>
            <span className="text-right">
              <span className="block font-bold uppercase tracking-wide text-white">
                {contador.barraFim}
              </span>
              {dataCurta(config.validadeConcurso)}
            </span>
          </div>
          <figcaption className="mt-2 text-xs font-medium text-slate-300">
            <strong className="font-extrabold text-gold-400">{porcento.format(pct)}%</strong>{' '}
            {contador.barraDecorrido} · {numero.format(restantes)} {unidade(restantes)}{' '}
            {contador.barraRestante}
          </figcaption>
        </figure>
      )}
    </div>
  );
}
