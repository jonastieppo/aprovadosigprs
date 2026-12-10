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
  nome: 'Jonas Tieppo da Rocha',
  area: 'Engenharia Mecânica',
  cidade: 'São Leopoldo',
  estado: 'RS',
  frase: 'O gosto por justiça e ciência trouxe em meu caminho a opção pela carreira pericial.',
},
{
  nome: 'Amanda Zimmer Rodrigues',
  area: 'Odontologia',
  cidade: 'Porto Alegre',
  estado: 'RS',
  frase: 'Amo como a ciência, aliada à perícia, transforma vestígios em evidências e evidências em justiça.',
},
{
  nome: 'Samantha Moraes',
  area: 'Fonoaudiologia',
  cidade: 'Porto Alegre',
  estado: 'RS',
  frase: 'Pela oportunidade de colocar meu conhecimento sobre a comunicação humana a serviço da sociedade, contribuindo para a investigação criminal e a promoção da justiça.',
},
{
  nome: 'Maria Elisa Seixas de Azevedo Mariz',
  area: 'Odontologia',
  cidade: 'Natal',
  estado: 'RN',
  frase: 'Quero colocar o conhecimento odontológico a serviço da justiça, transformando ciência em impacto real para a sociedade.',
},
{
  nome: 'Luiza Peixoto de Oliveira',
  area: 'Química/Engenharia Química',
  cidade: 'Porto Alegre',
  estado: 'RS',
  frase: 'Sempre quis trabalhar na perícia, queria contribuir para segurança do meu estado e ajudar as famílias das vítimas mesmo após seu falecimento, dando voz a ciência e a verdade.',
},
{
  nome: 'Arthur Guilherme George Oliveira Noll',
  area: 'Biomedicina/Farmácia/Biologia',
  cidade: 'Porto Alegre',
  estado: 'RS',
  frase: 'Quero trabalhar para manter a perícia criminal gaúcha num patamar de excelência constante.',
},
];
