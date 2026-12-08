import { useEffect, useState } from 'react';
import { config } from '../data/config';
import { indicadores, type Indicador } from '../data/deficit';
import { buscarIndicadores, mesclarIndicadores, type IndicadorRemoto } from './indicadores';

// Uma requisição por URL por carregamento da página (o StrictMode do React monta duas vezes em dev).
const requisicoes = new Map<string, Promise<IndicadorRemoto[]>>();

function buscarUmaVez(url: string): Promise<IndicadorRemoto[]> {
  let req = requisicoes.get(url);
  if (!req) {
    req = buscarIndicadores(url);
    requisicoes.set(url, req);
  }
  return req;
}

/**
 * Indicadores do déficit. Começa com a lista estática (renderiza na hora, sem
 * spinner nem salto de layout) e, ao montar, busca a API uma única vez para
 * atualizar os valores. Se a API falhar, a lista estática permanece.
 */
export function useIndicadores(url: string = config.api.indicadoresUrl): Indicador[] {
  const [lista, setLista] = useState<Indicador[]>(indicadores);

  useEffect(() => {
    if (url.trim() === '') return;
    let ativo = true;
    buscarUmaVez(url).then((remotos) => {
      if (ativo && remotos.length > 0) setLista(mesclarIndicadores(indicadores, remotos));
    });
    return () => {
      ativo = false;
    };
  }, [url]);

  return lista;
}
