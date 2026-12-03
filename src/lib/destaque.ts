export type Trecho = { texto: string; destaque: boolean };

/** Quebra "O RS precisa de **peritos**." em trechos, marcando o que está entre ** **. */
export function separarDestaques(texto: string): Trecho[] {
  return texto
    .split(/(\*\*[^*]+\*\*)/g)
    .filter(Boolean)
    .map((parte) =>
      parte.startsWith('**') && parte.endsWith('**')
        ? { texto: parte.slice(2, -2), destaque: true }
        : { texto: parte, destaque: false },
    );
}
