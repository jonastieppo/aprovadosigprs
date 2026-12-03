/**
 * NÚMEROS DO DÉFICIT
 * ---------------------------------------------------------------
 * Cada indicador PRECISA ter fonte (nome, data e link).
 * Em produção, cartões sem "fonte.url" não são exibidos.
 * Todos os valores abaixo são FICTÍCIOS: substitua os [PREENCHER].
 */

export type Indicador = {
  id: string;
  valor: string; // string para aceitar "1.200", "45%", "8 meses"
  rotulo: string;
  contexto?: string;
  fonte: { nome: string; url: string; data: string };
};

export const indicadores: Indicador[] = [
  {
    id: 'peritos-ativa',
    valor: '000', // [PREENCHER]
    rotulo: 'Peritos criminais na ativa',
    contexto: 'Efetivo atual para atender todo o estado. [PREENCHER]',
    fonte: { nome: 'Portal da Transparência RS [PREENCHER]', url: 'https://[PREENCHER]', data: '[PREENCHER]' },
  },
  {
    id: 'cargos-vagos',
    valor: '000', // [PREENCHER]
    rotulo: 'Cargos vagos',
    contexto: 'Cargos criados por lei e hoje sem ocupante. [PREENCHER]',
    fonte: { nome: '[PREENCHER]', url: 'https://[PREENCHER]', data: '[PREENCHER]' },
  },
  {
    id: 'aposentadorias',
    valor: '000', // [PREENCHER]
    rotulo: 'Aposentadorias previstas',
    contexto: 'Peritos que podem se aposentar nos próximos anos. [PREENCHER]',
    fonte: { nome: '[PREENCHER]', url: 'https://[PREENCHER]', data: '[PREENCHER]' },
  },
  {
    id: 'laudos-pendentes',
    valor: '0.000', // [PREENCHER]
    rotulo: 'Laudos pendentes',
    contexto: 'Exames aguardando conclusão. [PREENCHER]',
    fonte: { nome: '[PREENCHER]', url: 'https://[PREENCHER]', data: '[PREENCHER]' },
  },
  {
    id: 'tempo-laudo',
    valor: '0 meses', // [PREENCHER]
    rotulo: 'Tempo médio de laudo',
    contexto: 'Prazo médio entre a requisição e a entrega. [PREENCHER]',
    fonte: { nome: '[PREENCHER]', url: 'https://[PREENCHER]', data: '[PREENCHER]' },
  },
  {
    id: 'aprovados-aguardando',
    valor: '000', // [PREENCHER]
    rotulo: 'Aprovados aguardando nomeação',
    contexto: 'Profissionais formados e prontos para assumir. [PREENCHER]',
    fonte: { nome: '[PREENCHER]', url: 'https://[PREENCHER]', data: '[PREENCHER]' },
  },
];
