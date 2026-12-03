const FUSO = 'America/Sao_Paulo';
const MS_POR_DIA = 86_400_000;

const formatador = new Intl.DateTimeFormat('en-CA', {
  timeZone: FUSO,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

/** Converte "AAAA-MM-DD" em milissegundos UTC da meia-noite daquele dia de calendário. */
function diaCalendario(dataISO: string): number {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dataISO.trim());
  if (!m) throw new Error(`Data inválida (use AAAA-MM-DD): "${dataISO}"`);
  const [, a, mes, d] = m;
  return Date.UTC(Number(a), Number(mes) - 1, Number(d));
}

/** Data de calendário (AAAA-MM-DD) de um instante no fuso de São Paulo. */
export function hojeEmSaoPaulo(agora: Date = new Date()): string {
  const partes = formatador.formatToParts(agora);
  const valor = (tipo: string) => partes.find((p) => p.type === tipo)?.value ?? '';
  return `${valor('year')}-${valor('month')}-${valor('day')}`;
}

/**
 * Dias inteiros desde `dataISO` até `hoje`, contando no fuso America/Sao_Paulo.
 * Retorna número negativo se a data estiver no futuro.
 */
export function diasDesde(dataISO: string, hoje: Date = new Date()): number {
  const inicio = diaCalendario(dataISO);
  const fim = diaCalendario(hojeEmSaoPaulo(hoje));
  return Math.round((fim - inicio) / MS_POR_DIA);
}
