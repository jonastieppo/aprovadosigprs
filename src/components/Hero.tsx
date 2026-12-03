import { Users } from 'lucide-react';
import { config } from '../data/config';
import BotaoDossie from './BotaoDossie';
import ContadorHomologacao from './ContadorHomologacao';
import TextoDestacado from './TextoDestacado';

export default function Hero() {
  const { hero } = config;
  return (
    <section id="inicio" aria-labelledby="hero-titulo" className="fundo-hero relative overflow-hidden pb-16 pt-28 sm:pb-24 sm:pt-36">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h1
          id="hero-titulo"
          className="max-w-4xl text-[2rem] font-black uppercase leading-tight tracking-tight text-white min-[400px]:text-4xl sm:text-5xl lg:text-6xl"
        >
          {hero.tituloLinhas.map((linha, i) => (
            <span key={i} className="block motion-safe:animate-surgir" style={{ animationDelay: `${i * 120}ms` }}>
              <TextoDestacado texto={linha} />
            </span>
          ))}
        </h1>
        <p className="mt-6 max-w-2xl text-base font-medium text-slate-300 sm:text-lg">{hero.subtitulo}</p>

        <div className="mt-8">
          <ContadorHomologacao />
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <BotaoDossie />
          <a
            href="#aprovados"
            className="inline-flex items-center justify-center gap-2 rounded-md border-2 border-white/80 px-5 py-3 text-sm font-extrabold uppercase tracking-wide text-white transition-colors hover:border-gold-400 hover:text-gold-400"
          >
            <Users aria-hidden="true" className="h-4 w-4" />
            {hero.botaoAprovados}
          </a>
        </div>
      </div>
    </section>
  );
}
