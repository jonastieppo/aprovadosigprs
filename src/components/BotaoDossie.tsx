import { Download } from 'lucide-react';
import { config } from '../data/config';

type Props = { rotulo?: string; compacto?: boolean; className?: string; onClick?: () => void };

export default function BotaoDossie({ rotulo = config.hero.botaoDossie, compacto = false, className = '', onClick }: Props) {
  const tamanho = compacto ? 'px-4 py-2 text-xs' : 'px-5 py-3 text-sm';
  return (
    <a
      href={config.dossie.arquivo}
      download={config.dossie.nomeArquivoDownload}
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 rounded-md bg-gold-500 font-extrabold uppercase tracking-wide text-navy-950 transition-colors hover:bg-gold-400 ${tamanho} ${className}`}
    >
      <Download aria-hidden="true" className="h-4 w-4" />
      {rotulo}
    </a>
  );
}
