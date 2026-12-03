import { separarDestaques } from '../lib/destaque';
import Highlight from './Highlight';

/** Renderiza um texto com **palavra** usando <Highlight>. */
export default function TextoDestacado({ texto }: { texto: string }) {
  return (
    <>
      {separarDestaques(texto).map((t, i) =>
        t.destaque ? <Highlight key={i}>{t.texto}</Highlight> : <span key={i}>{t.texto}</span>,
      )}
    </>
  );
}
