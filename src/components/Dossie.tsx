import { FileText } from 'lucide-react';
import { config } from '../data/config';
import { formatarData } from '../lib/texto';
import BotaoDossie from './BotaoDossie';
import SectionTitle from './SectionTitle';
import Secao from './Secao';

export default function Dossie() {
  const { dossie } = config;
  return (
    <Secao id="dossie" tituloId="dossie-titulo" alternada>
      <div className="grid items-center gap-8 rounded-xl border border-navy-600/60 bg-navy-900/60 p-6 sm:p-10 md:grid-cols-[1fr_auto]">
        <div>
          <SectionTitle id="dossie-titulo" titulo={dossie.titulo} destaque={dossie.destaque} />
          <p className="-mt-4 max-w-2xl text-base font-medium text-slate-300 sm:text-lg">{dossie.resumo}</p>
        </div>
        <div className="flex flex-col items-stretch gap-3 sm:items-start md:items-center">
          <FileText aria-hidden="true" className="hidden h-16 w-16 text-gold-500 md:block" strokeWidth={1.5} />
          <BotaoDossie rotulo={dossie.botao} />
          <p className="text-center text-xs font-medium text-slate-300 sm:text-left md:text-center">
            PDF · {dossie.tamanho}
            <br />
            {dossie.rotuloAtualizado} {formatarData(dossie.atualizadoEm)}
          </p>
        </div>
      </div>
    </Secao>
  );
}
