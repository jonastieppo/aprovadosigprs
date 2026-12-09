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
  nome: 'Carla Mendes',
  area: 'Computação Forense',
  cidade: 'Manaus',
  estado: 'AM',
  frase: 'Quero usar a tecnologia para fortalecer a produção da prova pericial.',
},
{
  nome: 'Diego Ferreira',
  area: 'Química/Engenharia Química',
  cidade: 'Salvador',
  estado: 'BA',
  frase: 'Quero contribuir para que a ciência esteja cada vez mais presente na justiça.',
},
{
  nome: 'Mariana Costa',
  area: 'Medicina Veterinária',
  cidade: 'Recife',
  estado: 'PE',
  frase: 'Acredito que toda evidência merece uma investigação técnica e cuidadosa.',
},
{
  nome: 'Rafael Oliveira',
  area: 'Engenharia Mecânica',
  cidade: 'Goiânia',
  estado: 'GO',
  frase: 'Quero colocar meu conhecimento a serviço da sociedade.',
},
{
  nome: 'Juliana Almeida',
  area: 'Biomedicina/Farmácia/Biologia',
  cidade: 'Belo Horizonte',
  estado: 'MG',
  frase: 'Quero transformar conhecimento científico em respostas para a justiça.',
},
{
  nome: 'Pedro Martins',
  area: 'Engenharia Elétrica',
  cidade: 'Belém',
  estado: 'PA',
  frase: 'Quero ajudar a construir uma perícia cada vez mais moderna e eficiente.',
},
{
  nome: 'Camila Rodrigues',
  area: 'Psicologia',
  cidade: 'Campo Grande',
  estado: 'MS',
  frase: 'Quero contribuir para uma investigação pautada pela técnica, ética e responsabilidade.',
},
{
  nome: 'Lucas Carvalho',
  area: 'Geologia',
  cidade: 'Vitória',
  estado: 'ES',
  frase: 'Quero que meu trabalho faça diferença na busca pela verdade.',
},
{
  nome: 'Fernanda Santos',
  area: 'Odontologia',
  cidade: 'Fortaleza',
  estado: 'CE',
  frase: 'Quero contribuir para a identificação humana e para a elucidação de crimes.',
},
{
  nome: 'Gabriel Ribeiro',
  area: 'Contabilidade/Economia',
  cidade: 'Curitiba',
  estado: 'PR',
  frase: 'Quero ajudar a garantir que a prova técnica seja um instrumento de justiça.',
},
];
