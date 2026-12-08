/**
 * CONFIGURAÇÃO GERAL DO SITE
 * ---------------------------------------------------------------
 * Quase todo texto, data e link do site está aqui.
 * Procure por "[PREENCHER]" e "TODO: conferir" para achar o que falta.
 * Datas no formato ANO-MÊS-DIA, por exemplo: "2025-03-14".
 */

export type Redes = {
  instagram: string;
  x: string;
  facebook: string;
  tiktok: string;
  youtube: string;
  whatsapp: string;
};

export type Config = {
  site: {
    url: string;
    titulo: string;
    descricao: string;
  };
  campanha: {
    nome: string;
    nomeCurto: string;
  };
  /** Data de homologação do resultado final (AAAA-MM-DD). */
  homologacao: string;
  /** Data em que o concurso perde a validade (AAAA-MM-DD). Deixe "" para esconder. */
  validadeConcurso: string;
  ultimaAtualizacao: string;
  api: {
    /** API pública (GET) que atualiza alguns valores do déficit. Deixe "" para desligar. */
    indicadoresUrl: string;
  };
  menu: { id: string; rotulo: string }[];
  hero: {
    /** Use **palavra** para destacar UMA palavra por linha com a caixa dourada. */
    tituloLinhas: string[];
    subtitulo: string;
    botaoDossie: string;
    botaoAprovados: string;
  };
  contador: {
    legenda: string;
    legendaValidadeAntes: string;
    legendaValidadeDepois: string;
    unidadeDia: string;
    unidadeDias: string;
    /** Textos do gráfico de barras da validade do concurso. */
    barraRotulo: string;
    barraDecorrido: string;
    barraRestante: string;
    barraInicio: string;
    barraFim: string;
  };
  deficit: {
    titulo: string;
    destaque: string;
    introducao: string;
    rotuloFonte: string;
  };
  dossie: {
    titulo: string;
    destaque: string;
    resumo: string;
    arquivo: string;
    nomeArquivoDownload: string;
    tamanho: string;
    atualizadoEm: string;
    botao: string;
    rotuloAtualizado: string;
  };
  aprovados: {
    titulo: string;
    destaque: string;
    introducao: string;
    buscaRotulo: string;
    buscaPlaceholder: string;
    filtroTodas: string;
    filtroRotulo: string;
    nenhumResultado: string;
    rotuloFormacao: string;
    rotuloArea: string;
    rotuloLotacao: string;
    rotuloLinkedin: string;
    resultadoSingular: string;
    resultadoPlural: string;
  };
  redes: Redes;
  redesNomes: Record<keyof Redes, string>;
  redesSecao: {
    titulo: string;
    destaque: string;
    introducao: string;
    rotuloHashtag: string;
    botaoCopiar: string;
    copiado: string;
    tituloAcao: string;
    botaoCopiarTexto: string;
  };
  hashtag: string;
  /** Texto-base da "Ação da semana". Deixe "" para esconder o bloco. */
  acaoDaSemana: string;
  rodape: {
    comissao: string;
    rotuloImprensa: string;
    rotuloAtualizacao: string;
    aviso: string;
  };
  contatoImprensa: string;
  interface: {
    abrirMenu: string;
    fecharMenu: string;
    menuPrincipal: string;
    pularConteudo: string;
    abreNovaAba: string;
    inicio: string;
  };
};

export const config: Config = {
  site: {
    url: 'https://[PREENCHER].vercel.app', // TODO: conferir quando houver domínio (também no index.html)
    titulo: 'Aprovados Perito Criminal IGP-RS | O RS precisa de peritos',
    descricao:
      'Campanha dos aprovados no concurso de Perito Criminal do IGP-RS pela nomeação. Dados do déficit, dossiê e quem somos.',
  },
  campanha: {
    nome: 'Aprovados Perito Criminal IGP-RS',
    nomeCurto: 'Aprovados IGP-RS',
  },
  homologacao: '2026-06-19',
  validadeConcurso: '2028-06-19',
  ultimaAtualizacao: '2026-12-03', // TODO: conferir

  api: {
    // Definida pela variável de ambiente VITE_API_INDICADORES_URL (ver .env.example).
    // `import.meta.env` não existe quando o vite.config.ts lê este arquivo, daí o "?.".
    indicadoresUrl:
      import.meta.env?.VITE_API_INDICADORES_URL ??
      'https://folha-peritos-421090458217.us-central1.run.app/indicadores',
  },

  menu: [
    { id: 'numeros', rotulo: 'Os números' },
    { id: 'dossie', rotulo: 'Dossiê' },
    { id: 'aprovados', rotulo: 'Aprovados' },
    { id: 'redes', rotulo: 'Redes' },
  ],

  hero: {
    tituloLinhas: ['O RS precisa de **peritos**.', 'Nós estamos **prontos**.'],
    subtitulo:
      'Somos os aprovados no concurso de Perito Criminal do IGP-RS. Formados, capacitados e prontos para reforçar a perícia oficial em todo o estado.',
    botaoDossie: 'Baixar dossiê',
    botaoAprovados: 'Conheça os aprovados',
  },

  contador: {
    legenda: 'desde a homologação do concurso',
    legendaValidadeAntes: 'O concurso vence em',
    legendaValidadeDepois: '',
    unidadeDia: 'dia',
    unidadeDias: 'dias',
    barraRotulo: 'Prazo de validade do concurso já decorrido',
    barraDecorrido: 'do prazo de validade já decorrido',
    barraRestante: 'restantes',
    barraInicio: 'Homologação',
    barraFim: 'Validade',
  },

  deficit: {
    titulo: 'Os',
    destaque: 'números',
    introducao:
      'Dados públicos que mostram a necessidade de recompor o quadro de peritos criminais no Rio Grande do Sul.',
    rotuloFonte: 'Fonte',
  },

  dossie: {
    titulo: 'O',
    destaque: 'dossiê',
    resumo:
      'Reunimos em um único documento os dados do déficit de peritos, o impacto na produção de laudos e o perfil dos aprovados prontos para nomeação.',
    arquivo: '/dossie.pdf',
    nomeArquivoDownload: 'dossie-aprovados-perito-igp-rs.pdf',
    tamanho: '1 página · 70 KB', // TODO: conferir após trocar o PDF
    atualizadoEm: '2026-12-03', // TODO: conferir
    botao: 'Baixar dossiê (PDF)',
    rotuloAtualizado: 'Atualizado em 04/12/2026',
  },

  aprovados: {
    titulo: 'Quem somos e onde vamos',
    destaque: 'atuar',
    introducao:
      'Conheça alguns dos aprovados e os postos de criminalística onde a perícia oficial será reforçada.',
    buscaRotulo: 'Buscar por nome',
    buscaPlaceholder: 'Digite um nome',
    filtroTodas: 'Todas as regiões',
    filtroRotulo: 'Filtrar por região',
    nenhumResultado: 'Nenhum aprovado encontrado com esses filtros.',
    rotuloFormacao: 'Formação',
    rotuloArea: 'Área',
    rotuloLotacao: 'Lotação prevista',
    rotuloLinkedin: 'LinkedIn de',
    resultadoSingular: 'aprovado exibido',
    resultadoPlural: 'aprovados exibidos',
  },

  // Deixe "" (vazio) para não exibir a rede.
  redes: {
    instagram: 'https://instagram.com/aprovadosigprs25',
    x: '',
    facebook: '',
    tiktok: '',
    youtube: '',
    whatsapp: '',
  },

  redesNomes: {
    instagram: 'Instagram',
    x: 'X (Twitter)',
    facebook: 'Facebook',
    tiktok: 'TikTok',
    youtube: 'YouTube',
    whatsapp: 'WhatsApp',
  },

  redesSecao: {
    titulo: 'Acompanhe e',
    destaque: 'compartilhe',
    introducao: 'Siga a campanha e use a hashtag para ampliar o alcance.',
    rotuloHashtag: 'Hashtag da campanha',
    botaoCopiar: 'Copiar hashtag',
    copiado: 'Copiado!',
    tituloAcao: 'Ação da semana',
    botaoCopiarTexto: 'Copiar texto',
  },

  hashtag: '#PolíciaCientíficaRS', // TODO: conferir [PREENCHER]

  acaoDaSemana:
    'A perícia gaúcha merece o reconhecimento que já tem no resto do país. Aprovar a PEC 306/2026 é transformar o IGP em Polícia Científica e fortalecer a segurança pública do RS. Deputados, votem SIM! #PolíciaCientíficaRS',

  rodape: {
    comissao: 'Comissão dos Aprovados — Perito Criminal IGP-RS',
    rotuloImprensa: 'Contato para imprensa',
    rotuloAtualizacao: 'Última atualização',
    aviso:
      'Este site é uma iniciativa dos aprovados no concurso, sem vínculo oficial com o IGP-RS ou com o Governo do Estado do Rio Grande do Sul.',
  },

  contatoImprensa: 'contato.aprovados.igprs@gmail.com',

  interface: {
    abrirMenu: 'Abrir menu',
    fecharMenu: 'Fechar menu',
    menuPrincipal: 'Navegação principal',
    pularConteudo: 'Pular para o conteúdo',
    abreNovaAba: '(abre em nova aba)',
    inicio: 'Ir para o início',
  },
};
