# CLAUDE.md — Site da campanha pela nomeação dos aprovados (Perito Criminal IGP-RS)

## Objetivo

Página pública, de página única (*one-page*), que reúne a campanha dos aprovados no concurso de Perito Criminal do IGP-RS pela nomeação. Ela é o "link da bio" e o endereço enviado a jornalistas e gabinetes. Precisa transmitir **credibilidade, seriedade e dados**.

O tom é **institucional e propositivo**: "o estado precisa de peritos, e nós estamos prontos". Nunca use tom de ataque ao governo, a partidos ou a autoridades.

## Stack e restrições

- **React 18 + Vite + TypeScript**
- **Tailwind CSS** para estilos (tokens de cor definidos em `tailwind.config`)
- Site **100% estático**: sem backend, sem banco, sem formulários que coletem dados pessoais
  - **Exceção única e controlada:** a seção Déficit faz, no navegador, **um único GET** à API pública e somente leitura definida em `config.api.indicadoresUrl` (variável `VITE_API_INDICADORES_URL`), sem cookies nem credenciais. A API troca **apenas o `valor`** dos indicadores `peritos-ativa`, `cargos-vagos` e `aprovados-aguardando`; rótulo, contexto e fonte continuam em `src/data/deficit.ts`. Código em `src/lib/indicadores.ts` e `src/lib/useIndicadores.ts`.
  - A página renderiza primeiro com os valores estáticos de `deficit.ts`. **A falha da API (fora do ar, lenta, resposta inválida) nunca pode quebrar a página**: os valores de reserva simplesmente permanecem.
  - Nenhuma outra requisição a serviços externos. Continua proibido enviar ou coletar dados pessoais.
- Deploy no **Vercel** (build: `npm run build`, saída: `dist/`)
- Dependências mínimas. Evite bibliotecas de UI pesadas. Ícones com `lucide-react`.
- Fonte: **Montserrat** (Google Fonts) — títulos em 800/900 e caixa alta; corpo em 400/500

## Comandos

```bash
npm install
npm run dev       # servidor local
npm run build     # build de produção
npm run preview   # testar o build
npm run lint
```

## Identidade visual

Paleta extraída da arte de referência: fundo azul-marinho profundo com gradiente, texto branco em caixa alta e destaque em dourado/âmbar (caixa atrás da palavra-chave e sublinhado fino).

| Token | Hex | Uso |
|---|---|---|
| `navy-950` | `#061328` | Fundo mais escuro, rodapé |
| `navy-900` | `#0A1F3F` | Fundo principal |
| `navy-800` | `#12305C` | Cartões, seções alternadas |
| `navy-600` | `#1F4A85` | Bordas, detalhes, hover |
| `gold-500` | `#E5A11C` | Destaque principal (caixas, botões, números) |
| `gold-400` | `#F2B83A` | Hover do dourado, sublinhados |
| `white` | `#FFFFFF` | Texto principal sobre navy |
| `slate-300` | `#C7D2E3` | Texto secundário sobre navy |

Regras visuais:
- O fundo das seções usa um gradiente sutil `navy-950 → navy-900`, podendo ter textura/vinheta discreta, como na arte.
- **Palavra-chave em destaque**: uma palavra por título pode ir dentro de uma "caixa" dourada (`bg-gold-500`, cantos levemente arredondados, `px-2`). Crie um componente `<Highlight>` para isso.
- **Sublinhado dourado** fino (2px, `gold-400`) sob palavras de ênfase. Crie o componente `<Underline>`.
- Títulos: Montserrat 800–900, caixa alta, `tracking-tight`, `leading-tight`.
- **Acessibilidade de contraste**: texto branco sobre dourado só vale em títulos grandes (≥ 24px bold). Em textos menores e botões, use texto `navy-950` sobre dourado.
- Visual sóbrio: sem emojis, sem cores fora da paleta, animações discretas (fade/slide curto) que respeitem `prefers-reduced-motion`.

## Estrutura de pastas

```
src/
  data/                 # TODO o conteúdo editável fica aqui
    config.ts           # datas, textos gerais, links das redes, metadados
    deficit.ts          # números do déficit com fontes
    aprovados.ts        # lista de aprovados
  components/
    Highlight.tsx
    Underline.tsx
    SectionTitle.tsx
    Header.tsx
    Hero.tsx
    ContadorHomologacao.tsx
    Deficit.tsx
    Dossie.tsx
    Aprovados.tsx
    Redes.tsx
    Footer.tsx
  lib/
    dias.ts             # cálculo de dias (função pura e testável)
  App.tsx
  main.tsx
  index.css
public/
  dossie.pdf            # placeholder — será substituído
  og-image.png          # imagem de compartilhamento 1200x630
  aprovados/            # fotos opcionais (nome-sobrenome.webp)
```

**Regra central:** nenhum texto, número, data ou link fica escrito direto nos componentes. Tudo vem de `src/data/`, para que alguém sem experiência em React consiga editar o conteúdo.

Todo valor provisório deve ser marcado com a string `[PREENCHER]`, ou ter o comentário `// TODO: conferir` ao lado. Assim fica fácil achar tudo com uma busca.

## Seções (nesta ordem)

### 1. Header
Barra fixa e discreta com o nome da campanha e âncoras para as seções. Em telas pequenas, vira menu hambúrguer. Tem um botão dourado "Baixar dossiê".

### 2. Hero
- Título forte em caixa alta usando `<Highlight>`, por exemplo: "O RS PRECISA DE **PERITOS**. NÓS ESTAMOS **PRONTOS**."
- Subtítulo curto (vindo de `config.ts`).
- O contador de dias desde a homologação aparece em destaque logo abaixo.
- Dois botões: "Baixar dossiê" (primário, dourado) e "Conheça os aprovados" (secundário, contorno).

### 3. Contador — "dias desde a homologação"
- A data vem de `config.homologacao` (string ISO `YYYY-MM-DD`).
- O cálculo fica em `lib/dias.ts`, como função pura `diasDesde(dataISO: string, hoje?: Date): number`. Ela conta dias inteiros no fuso `America/Sao_Paulo`, para não haver erro de um dia por causa de UTC.
- Exibição: número grande em dourado + legenda "dias desde a homologação do concurso".
- Opcional: se `config.validadeConcurso` estiver preenchida, mostrar também "o concurso vence em X dias".
- O valor é calculado no carregamento. Não precisa atualizar em tempo real.

### 4. Déficit — "Os números"
- Grade de cartões (1 coluna no celular, 2 no tablet, 3 no desktop).
- Cada cartão tem: número grande em dourado, rótulo curto, uma frase de contexto e a **fonte obrigatória** (nome, data e link externo).
- Tipo em `deficit.ts`:
  ```ts
  export type Indicador = {
    id: string;
    valor: string;        // string para aceitar "1.200", "45%", "8 meses"
    rotulo: string;
    contexto?: string;
    fonte: { nome: string; url: string; data: string };
  };
  ```
- Um cartão sem `fonte.url` preenchida não pode ser renderizado em produção. Em dev, mostrar aviso no console.
- Crie 6 indicadores fictícios marcados com `[PREENCHER]`, por exemplo: peritos na ativa, cargos vagos, aposentadorias previstas, laudos pendentes, tempo médio de laudo, aprovados aguardando nomeação.

### 5. Dossiê
- Bloco com um resumo de 2 a 3 linhas do que o dossiê contém.
- Botão para `/dossie.pdf` com atributo `download`, mostrando tamanho e data de atualização (vindos de `config.dossie`).
- Gere um PDF placeholder simples de uma página em `public/dossie.pdf`.

### 6. Aprovados — "Quem somos e onde vamos atuar"
- Grade de cartões com: foto (opcional; sem foto, mostra avatar com iniciais sobre `navy-800`), nome, formação, área/especialidade pericial, **local de atuação previsto** (cidade/posto de criminalística) e uma frase curta.
- Filtro por região/local (chips clicáveis) e busca por nome.
- Tipo em `aprovados.ts`:
  ```ts
  export type Aprovado = {
    nome: string;
    formacao: string;
    area?: string;
    lotacao: string;      // cidade ou posto
    regiao: string;       // usado no filtro
    frase?: string;
    foto?: string;        // caminho em /aprovados/
    linkedin?: string;
  };
  ```
- Crie 9 aprovados fictícios ("Nome Sobrenome [PREENCHER]") distribuídos em 3 ou 4 regiões.
- **Privacidade:** nunca exibir telefone, e-mail, CPF ou endereço. Adicione no topo de `aprovados.ts` um comentário lembrando que só entra quem autorizou o uso do nome e da foto.

### 7. Redes
- Ícones/botões para Instagram, X, Facebook, TikTok, YouTube e WhatsApp (canal/grupo), lidos de `config.redes`. Rede com link vazio não aparece.
- Destaque para a **hashtag da campanha** (`config.hashtag`), com botão "copiar hashtag" que dá um feedback visual curto.
- Opcional: bloco "Ação da semana" com texto-base copiável (`config.acaoDaSemana`). Se estiver vazio, o bloco não aparece.

### 8. Rodapé
Nome da comissão, e-mail de contato para imprensa (`config.contatoImprensa`), data da última atualização e uma linha dizendo que o site é uma iniciativa dos aprovados, sem vínculo oficial com o IGP-RS ou com o Governo do RS.

## SEO e compartilhamento

- `<title>`, `meta description` e tags **Open Graph/Twitter Card** completas, usando `og-image.png`. O link vai circular muito no WhatsApp, então a prévia precisa ficar boa.
- `lang="pt-BR"`.
- Favicon simples (lupa ou monograma) nas cores da paleta.

## Qualidade

- **Mobile-first.** A maior parte do acesso virá do celular, via Instagram e WhatsApp. Teste em 360px de largura.
- Lighthouse acima de 90 em Performance, Acessibilidade e SEO.
- HTML semântico (`header`, `main`, `section` com `aria-labelledby`, `footer`). Imagens com `alt`. Foco visível nos botões.
- Fotos em WebP, com `loading="lazy"` e largura/altura definidas.
- Links externos com `target="_blank" rel="noopener noreferrer"`.
- Teste unitário (Vitest) para `diasDesde`, cobrindo o caso de virada de dia perto da meia-noite em São Paulo.

## Convenções de código

- Componentes funcionais com TypeScript estrito. Sem `any`.
- Um componente por arquivo, com nome em PascalCase.
- Textos da interface em português do Brasil.
- Não adicionar backend, analytics com cookies ou coleta de dados sem que isso seja pedido explicitamente.

## Ordem sugerida de implementação

1. Scaffold Vite + React + TS + Tailwind, com os tokens de cor e a fonte
2. `src/data/` com os placeholders e os tipos
3. `lib/dias.ts` + teste
4. Componentes base (`Highlight`, `Underline`, `SectionTitle`)
5. Seções na ordem da página
6. Meta tags, OG image, favicon
7. Revisão de responsividade e acessibilidade
8. `README.md` curto explicando **como editar o conteúdo** (quais arquivos mudar) e como fazer deploy no Vercel
