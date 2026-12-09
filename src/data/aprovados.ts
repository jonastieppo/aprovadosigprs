/**
 * LISTA DE APROVADOS
 * ---------------------------------------------------------------
 * ATENÇÃO — PRIVACIDADE:
 * Só inclua aqui quem AUTORIZOU expressamente o uso do nome.
 * Nunca coloque telefone, e-mail, CPF ou endereço.
 *
 * O campo "estado" vira os botões de filtro: escreva sempre igual (ex.: 'RS').
 * Todos os nomes abaixo são FICTÍCIOS: substitua os [PREENCHER].
 */

export type Aprovado = {
  nome: string;
  area?: string;
  cidade: string;
  estado: string; // sigla, usada no filtro (ex.: 'RS')
  frase?: string;
  linkedin?: string;
};

export const aprovados: Aprovado[] = [
  {
    nome: 'Ana Souza [PREENCHER]',
    area: 'Química forense',
    cidade: 'Porto Alegre [PREENCHER]',
    estado: 'RS', // TODO: conferir
    frase: 'Quero ajudar a reduzir a fila de laudos. [PREENCHER]',
  },
  {
    nome: 'Bruno Lima [PREENCHER]',
    area: 'Engenharia legal',
    cidade: 'Canoas [PREENCHER]',
    estado: 'RS', // TODO: conferir
    frase: '[PREENCHER]',
  },
];
