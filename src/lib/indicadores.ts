import type { Indicador } from '../data/deficit';

/** O que a API pode alterar: apenas o valor de um indicador, identificado pelo id. */
export type IndicadorRemoto = { id: string; valor: string };

function ehObjeto(x: unknown): x is Record<string, unknown> {
  return typeof x === 'object' && x !== null && !Array.isArray(x);
}

function ehTextoPreenchido(x: unknown): x is string {
  return typeof x === 'string' && x.trim() !== '';
}

/**
 * Valida a resposta da API em tempo de execução.
 * Descarta itens inválidos e devolve só os pares { id, valor } (strings não vazias).
 */
export function validarIndicadoresRemotos(dados: unknown): IndicadorRemoto[] {
  if (!Array.isArray(dados)) return [];
  const validos: IndicadorRemoto[] = [];
  for (const item of dados) {
    if (!ehObjeto(item)) continue;
    const { id, valor } = item;
    if (ehTextoPreenchido(id) && ehTextoPreenchido(valor)) {
      validos.push({ id: id.trim(), valor: valor.trim() });
    }
  }
  return validos;
}

/**
 * A API substitui SOMENTE o `valor` dos ids que coincidem.
 * Textos e fonte continuam vindo de src/data/deficit.ts; a ordem é a dos estáticos;
 * ids que só existem na API são ignorados.
 */
export function mesclarIndicadores(estaticos: Indicador[], remotos: IndicadorRemoto[]): Indicador[] {
  const valores = new Map(remotos.map((r) => [r.id, r.valor]));
  return estaticos.map((i) => {
    const valor = valores.get(i.id);
    return valor === undefined ? i : { ...i, valor };
  });
}

function avisar(mensagem: string, erro?: unknown): void {
  if (import.meta.env?.DEV) console.warn(`[Indicadores] ${mensagem}`, erro ?? '');
}

/**
 * Busca os indicadores na API. Nunca lança: em qualquer falha (timeout, status
 * fora de 2xx, JSON inválido, rede) devolve [] e, só em dev, avisa no console.
 */
export async function buscarIndicadores(url: string, timeoutMs = 10_000): Promise<IndicadorRemoto[]> {
  const controle = new AbortController();
  const timer = setTimeout(() => controle.abort(), timeoutMs);
  try {
    const resposta = await fetch(url, {
      method: 'GET',
      credentials: 'omit',
      headers: { Accept: 'application/json' },
      signal: controle.signal,
    });
    if (!resposta.ok) {
      avisar(`API respondeu com status ${resposta.status}.`);
      return [];
    }
    const dados: unknown = await resposta.json();
    return validarIndicadoresRemotos(dados);
  } catch (erro) {
    avisar(controle.signal.aborted ? `Tempo esgotado após ${timeoutMs} ms.` : 'Falha ao buscar a API.', erro);
    return [];
  } finally {
    clearTimeout(timer);
  }
}
