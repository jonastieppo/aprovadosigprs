import { Facebook, Instagram, Youtube } from 'lucide-react';
import type { Redes } from '../data/config';

const classe = 'h-5 w-5';

/** Ícones das redes. X, TikTok e WhatsApp não existem no lucide, então usam SVG simples. */
export default function IconeRede({ rede }: { rede: keyof Redes }) {
  switch (rede) {
    case 'instagram':
      return <Instagram aria-hidden="true" className={classe} />;
    case 'facebook':
      return <Facebook aria-hidden="true" className={classe} />;
    case 'youtube':
      return <Youtube aria-hidden="true" className={classe} />;
    case 'x':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className={classe} fill="currentColor">
          <path d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.78L17.75 3Zm-1.08 16.2h1.7L7.4 4.73H5.58l11.1 14.47Z" />
        </svg>
      );
    case 'tiktok':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className={classe} fill="currentColor">
          <path d="M16.6 2h-3.4v13.4a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .9.1V9.1a6.3 6.3 0 1 0 5.4 6.3V8.6a7.9 7.9 0 0 0 4.4 1.4V6.6A4.5 4.5 0 0 1 16.6 2Z" />
        </svg>
      );
    case 'whatsapp':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className={classe} fill="currentColor">
          <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.4-.2Z" />
        </svg>
      );
  }
}
