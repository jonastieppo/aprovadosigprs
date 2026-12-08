/**
 * NÚMEROS DO DÉFICIT
 * ---------------------------------------------------------------
 * Os indicadores "peritos-ativa", "cargos-vagos" e "aprovados-aguardando"
 * têm o VALOR atualizado no navegador pela API pública (config.api.indicadoresUrl).
 * O valor escrito aqui é a reserva: aparece de imediato e fica se a API falhar.
 * Rótulo, contexto e fonte vêm SEMPRE deste arquivo. Não mude esses três ids.
 */

export type Indicador = {
  id: string;
  valor: string; // string para aceitar "1.200", "45%", "8 meses"
  rotulo: string;
  contexto?: string;
  fonte: { nome: string; url: string;};
};

export const indicadores: Indicador[] = [
  {
    id: 'peritos-ativa', // valor atualizado pela API (ver src/lib/indicadores.ts)
    valor: '278', // TODO: conferir (valor de reserva, usado se a API falhar)
    rotulo: 'Peritos criminais na ativa',
    contexto: 'Efetivo atual para atender todo o estado.',
    fonte: { nome: 'Portal da Transparência RS', url: 'https://www.transparencia.rs.gov.br/',  },
  },
  {
    id: 'cargos-vagos', // valor atualizado pela API (ver src/lib/indicadores.ts)
    valor: '231', // TODO: conferir (valor de reserva, usado se a API falhar)
    rotulo: 'Cargos vagos',
    contexto: 'Cargos criados por lei e hoje sem ocupante.',
    fonte: { nome: 'Portal da Transparência RS', url: 'https://www.transparencia.rs.gov.br/',  },
  },
  // {
  //   id: 'aposentadorias',
  //   valor: '000', // [PREENCHER]
  //   rotulo: 'Aposentadorias previstas',
  //   contexto: 'Peritos que podem se aposentar nos próximos anos. [PREENCHER]',
  //   fonte: { nome: '[PREENCHER]', url: 'https://[PREENCHER]',  },
  // },
  // {
  //   id: 'laudos-pendentes',
  //   valor: '0.000', // [PREENCHER]
  //   rotulo: 'Laudos pendentes',
  //   contexto: 'Exames aguardando conclusão. [PREENCHER]',
  //   fonte: { nome: '[PREENCHER]', url: 'https://[PREENCHER]',  },
  // },
  // {
  //   id: 'tempo-laudo',
  //   valor: '0 meses', // [PREENCHER]
  //   rotulo: 'Tempo médio de laudo',
  //   contexto: 'Prazo médio entre a requisição e a entrega. [PREENCHER]',
  //   fonte: { nome: '[PREENCHER]', url: 'https://[PREENCHER]',  },
  // },
  {
    id: 'aprovados-aguardando', // valor atualizado pela API (ver src/lib/indicadores.ts)
    valor: '306', // TODO: conferir (valor de reserva, usado se a API falhar)
    rotulo: 'Aprovados aguardando nomeação',
    contexto: 'Profissionais formados e prontos para assumir. [PREENCHER]',
    fonte: { nome: 'FUNDATEC', url: 'https://concursos-publicacoes.s3.amazonaws.com/986/publico/986-EditalnA42-2026-EditalHomologaAAoFinal_COMBINADO_6a357e0a7be80.pdf?idpub=508578%27',  },
  },
];
