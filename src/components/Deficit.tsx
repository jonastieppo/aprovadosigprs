import { ExternalLink } from 'lucide-react';
import { config } from '../data/config';
import { indicadores, type Indicador } from '../data/deficit';
import { useIndicadores } from '../lib/useIndicadores';
import LinkExterno from './LinkExterno';
import SectionTitle from './SectionTitle';
import Secao from './Secao';

function temFonte(i: Indicador): boolean {
  return i.fonte.url.trim() !== '';
}

// Em produção, indicador sem fonte não aparece. Em dev, aparece com aviso no console.
// A fonte vem sempre de deficit.ts (a API só troca o valor), então basta avisar uma vez.
if (import.meta.env.DEV) {
  for (const i of indicadores) {
    if (!temFonte(i)) console.warn(`[Déficit] Indicador "${i.id}" sem fonte.url: não será exibido em produção.`);
  }
}

function podeExibir(i: Indicador): boolean {
  return temFonte(i) || import.meta.env.DEV;
}

export default function Deficit() {
  const { deficit } = config;
  const visiveis = useIndicadores().filter(podeExibir);
  return (
    <Secao id="numeros" tituloId="numeros-titulo">
      <SectionTitle id="numeros-titulo" titulo={deficit.titulo} destaque={deficit.destaque} introducao={deficit.introducao} />
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visiveis.map((i) => (
          <li key={i.id} className="flex flex-col rounded-lg border border-navy-600/60 bg-navy-800/60 p-6">
            <p className="text-4xl font-black leading-none tracking-tight text-gold-500 sm:text-5xl">{i.valor}</p>
            <h3 className="mt-3 text-base font-extrabold uppercase leading-tight tracking-tight text-white">{i.rotulo}</h3>
            {i.contexto && <p className="mt-2 text-sm text-slate-300">{i.contexto}</p>}
            <p className="mt-auto pt-5 text-xs text-slate-300">
              {deficit.rotuloFonte}:{' '}
              {temFonte(i) ? (
                <LinkExterno
                  href={i.fonte.url}
                  className="inline-flex items-center gap-1 font-medium text-white underline decoration-gold-400 underline-offset-2 hover:text-gold-400"
                >
                  {i.fonte.nome}
                  <ExternalLink aria-hidden="true" className="h-3 w-3" />
                </LinkExterno>
              ) : (
                <span className="font-medium text-white">{i.fonte.nome}</span>
              )}
            </p>
          </li>
        ))}
      </ul>
    </Secao>
  );
}
