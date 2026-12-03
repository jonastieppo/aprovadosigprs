/**
 * LISTA DE APROVADOS
 * ---------------------------------------------------------------
 * ATENÇÃO — PRIVACIDADE:
 * Só inclua aqui quem AUTORIZOU expressamente o uso do nome e da foto.
 * Nunca coloque telefone, e-mail, CPF ou endereço.
 *
 * Fotos: salve em public/aprovados/nome-sobrenome.webp (quadrada, ~400x400)
 * e preencha foto: '/aprovados/nome-sobrenome.webp'. Sem foto, aparecem as iniciais.
 * Todos os nomes abaixo são FICTÍCIOS: substitua os [PREENCHER].
 */

export type Aprovado = {
  nome: string;
  formacao: string;
  area?: string;
  lotacao: string; // cidade ou posto
  regiao: string; // usado no filtro
  frase?: string;
  foto?: string; // caminho em /aprovados/
  linkedin?: string;
};

export const aprovados: Aprovado[] = [
  {
    nome: 'Ana Souza [PREENCHER]',
    formacao: 'Química [PREENCHER]',
    area: 'Química forense',
    lotacao: 'Porto Alegre [PREENCHER]',
    regiao: 'Metropolitana',
    frase: 'Quero ajudar a reduzir a fila de laudos. [PREENCHER]',
  },
  {
    nome: 'Bruno Lima [PREENCHER]',
    formacao: 'Engenharia Civil [PREENCHER]',
    area: 'Engenharia legal',
    lotacao: 'Canoas [PREENCHER]',
    regiao: 'Metropolitana',
    frase: '[PREENCHER]',
  },
  {
    nome: 'Carla Pereira [PREENCHER]',
    formacao: 'Biologia [PREENCHER]',
    area: 'Genética forense',
    lotacao: 'Porto Alegre [PREENCHER]',
    regiao: 'Metropolitana',
  },
  {
    nome: 'Diego Martins [PREENCHER]',
    formacao: 'Ciência da Computação [PREENCHER]',
    area: 'Informática forense',
    lotacao: 'Caxias do Sul [PREENCHER]',
    regiao: 'Serra',
    frase: '[PREENCHER]',
  },
  {
    nome: 'Elisa Rocha [PREENCHER]',
    formacao: 'Farmácia [PREENCHER]',
    area: 'Toxicologia',
    lotacao: 'Bento Gonçalves [PREENCHER]',
    regiao: 'Serra',
  },
  {
    nome: 'Felipe Costa [PREENCHER]',
    formacao: 'Física [PREENCHER]',
    area: 'Balística',
    lotacao: 'Passo Fundo [PREENCHER]',
    regiao: 'Norte',
    frase: '[PREENCHER]',
  },
  {
    nome: 'Gabriela Alves [PREENCHER]',
    formacao: 'Engenharia Mecânica [PREENCHER]',
    area: 'Acidentes de trânsito',
    lotacao: 'Santa Rosa [PREENCHER]',
    regiao: 'Norte',
  },
  {
    nome: 'Henrique Dias [PREENCHER]',
    formacao: 'Geologia [PREENCHER]',
    area: 'Meio ambiente',
    lotacao: 'Pelotas [PREENCHER]',
    regiao: 'Sul',
    frase: '[PREENCHER]',
  },
  {
    nome: 'Isabela Nunes [PREENCHER]',
    formacao: 'Odontologia [PREENCHER]',
    area: 'Locais de crime',
    lotacao: 'Rio Grande [PREENCHER]',
    regiao: 'Sul',
  },
];
