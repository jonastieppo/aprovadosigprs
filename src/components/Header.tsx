import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { config } from '../data/config';
import BotaoDossie from './BotaoDossie';

export default function Header() {
  const [aberto, setAberto] = useState(false);
  const { interface: ui } = config;

  useEffect(() => {
    if (!aberto) return;
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setAberto(false);
    };
    window.addEventListener('keydown', aoTeclar);
    return () => window.removeEventListener('keydown', aoTeclar);
  }, [aberto]);

  const fechar = () => setAberto(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-navy-600/40 bg-navy-950/95 backdrop-blur">
      <a
        href="#conteudo"
        className="sr-only rounded bg-gold-500 px-4 py-2 font-bold text-navy-950 focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50"
      >
        {ui.pularConteudo}
      </a>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#inicio"
          aria-label={`${config.campanha.nomeCurto} — ${ui.inicio}`}
          className="flex items-center gap-2 text-sm font-black uppercase tracking-tight text-white sm:text-base"
        >
          <span aria-hidden="true" className="h-6 w-1 rounded-sm bg-gold-500" />
          {config.campanha.nomeCurto}
        </a>

        <nav aria-label={ui.menuPrincipal} className="hidden items-center gap-6 md:flex">
          {config.menu.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="text-sm font-medium text-slate-300 transition-colors hover:text-gold-400"
            >
              {item.rotulo}
            </a>
          ))}
          <BotaoDossie compacto />
        </nav>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-md text-white hover:bg-navy-800 md:hidden"
          aria-expanded={aberto}
          aria-controls="menu-movel"
          aria-label={aberto ? ui.fecharMenu : ui.abrirMenu}
          onClick={() => setAberto((v) => !v)}
        >
          {aberto ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      {aberto && (
        <nav id="menu-movel" aria-label={ui.menuPrincipal} className="border-t border-navy-600/40 bg-navy-950 px-4 pb-6 pt-2 md:hidden">
          <ul className="flex flex-col">
            {config.menu.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={fechar}
                  className="block border-b border-navy-800 py-3 font-medium text-white hover:text-gold-400"
                >
                  {item.rotulo}
                </a>
              </li>
            ))}
          </ul>
          <BotaoDossie className="mt-5 w-full" onClick={fechar} />
        </nav>
      )}
    </header>
  );
}
