import { config, type Redes as TipoRedes } from '../data/config';
import BotaoCopiar from './BotaoCopiar';
import IconeRede from './IconeRede';
import LinkExterno from './LinkExterno';
import SectionTitle from './SectionTitle';
import Secao from './Secao';

// Rede com link vazio não aparece.
const redesAtivas = (Object.keys(config.redes) as (keyof TipoRedes)[]).filter((r) => config.redes[r].trim() !== '');

export default function Redes() {
  const t = config.redesSecao;
  const temAcao = config.acaoDaSemana.trim() !== '';
  return (
    <Secao id="redes" tituloId="redes-titulo" alternada>
      <SectionTitle id="redes-titulo" titulo={t.titulo} destaque={t.destaque} introducao={t.introducao} />

      {redesAtivas.length > 0 && (
        <ul className="flex flex-wrap gap-3">
          {redesAtivas.map((r) => (
            <li key={r}>
              <LinkExterno
                href={config.redes[r]}
                className="inline-flex items-center gap-2 rounded-md border border-navy-600 bg-navy-900 px-4 py-3 text-sm font-bold text-white transition-colors hover:border-gold-400 hover:text-gold-400"
              >
                <IconeRede rede={r} />
                {config.redesNomes[r]}
              </LinkExterno>
            </li>
          ))}
        </ul>
      )}

      <div className={`mt-10 grid gap-5 ${temAcao ? 'lg:grid-cols-2' : ''}`}>
        <div className="flex flex-col items-start rounded-lg border border-navy-600/60 bg-navy-800/60 p-6">
          <p className="text-xs font-bold uppercase tracking-widest text-slate-300">{t.rotuloHashtag}</p>
          <p className="mt-2 max-w-full break-words text-[1.6rem] font-black tracking-tight text-gold-500 min-[400px]:text-3xl sm:text-4xl">{config.hashtag}</p>
          <BotaoCopiar texto={config.hashtag} rotulo={t.botaoCopiar} className="mt-5" />
        </div>

        {temAcao && (
          <div className="flex flex-col items-start rounded-lg border border-navy-600/60 bg-navy-800/60 p-6">
            <h3 className="text-lg font-black uppercase tracking-tight text-white">{t.tituloAcao}</h3>
            <blockquote className="mt-3 border-l-2 border-gold-400 pl-4 text-sm text-slate-300 sm:text-base">
              {config.acaoDaSemana}
            </blockquote>
            <BotaoCopiar texto={config.acaoDaSemana} rotulo={t.botaoCopiarTexto} className="mt-5" />
          </div>
        )}
      </div>
    </Secao>
  );
}
