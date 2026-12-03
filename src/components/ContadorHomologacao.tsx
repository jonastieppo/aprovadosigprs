import { config } from '../data/config';
import { diasDesde } from '../lib/dias';

const numero = new Intl.NumberFormat('pt-BR');

export default function ContadorHomologacao() {
  const { contador } = config;
  const dias = Math.max(diasDesde(config.homologacao), 0);
  const restantes = config.validadeConcurso ? -diasDesde(config.validadeConcurso) : null;
  const unidade = (n: number) => (n === 1 ? contador.unidadeDia : contador.unidadeDias);

  return (
    <div className="inline-flex max-w-full flex-col gap-3 rounded-lg border border-navy-600/60 bg-navy-900/70 px-6 py-5">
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
    </div>
  );
}
