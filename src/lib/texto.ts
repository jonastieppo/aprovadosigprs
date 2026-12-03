/** "2026-12-03" -> "03/12/2026" (sem passar por Date, para não sofrer com fuso). */
export function formatarData(iso: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  return m ? `${m[3]}/${m[2]}/${m[1]}` : iso;
}

/** Remove acentos e caixa, para busca. */
export function normalizar(texto: string): string {
  return texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
}

/** Iniciais (até 2) de um nome, ignorando marcações como [PREENCHER] e preposições. */
export function iniciais(nome: string): string {
  const palavras = nome
    .replace(/\[[^\]]*\]/g, '')
    .split(/\s+/)
    .filter((p) => /^\p{L}/u.test(p) && !/^(da|de|do|das|dos|e)$/i.test(p));
  if (palavras.length === 0) return '?';
  const primeira = palavras[0][0];
  const ultima = palavras.length > 1 ? palavras[palavras.length - 1][0] : '';
  return (primeira + ultima).toUpperCase();
}

/** Copia texto para a área de transferência, com alternativa para navegadores antigos. */
export async function copiarTexto(texto: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(texto);
      return true;
    }
  } catch {
    // tenta a alternativa abaixo
  }
  const area = document.createElement('textarea');
  area.value = texto;
  area.setAttribute('readonly', '');
  area.style.position = 'fixed';
  area.style.opacity = '0';
  document.body.appendChild(area);
  area.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch {
    ok = false;
  }
  document.body.removeChild(area);
  return ok;
}
