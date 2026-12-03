# Site da campanha: Aprovados Perito Criminal IGP-RS

Página única com a campanha pela nomeação dos aprovados. É um site estático: não tem banco de dados nem formulários.

## Como editar o conteúdo

Todo o conteúdo fica em **`src/data/`**. Não é preciso mexer em mais nada.

| O que mudar | Arquivo |
|---|---|
| Textos, data da homologação, validade, hashtag, redes sociais, e-mail de imprensa, "Ação da semana", URL do site | `src/data/config.ts` |
| Números do déficit (cada um **com fonte e link**) | `src/data/deficit.ts` |
| Lista de aprovados | `src/data/aprovados.ts` |

**Para achar o que falta preencher**, busque no editor (Ctrl+Shift+F) por `[PREENCHER]` e por `TODO: conferir`.

Dicas:
- **Datas** vão sempre no formato `AAAA-MM-DD`, por exemplo `'2025-06-01'`.
- **Redes sociais:** deixe `''` (vazio) para esconder uma rede. Para esconder a "Ação da semana", deixe `acaoDaSemana: ''`.
- **Validade do concurso:** com `validadeConcurso: ''`, a contagem regressiva some.
- **Palavra em destaque no título principal:** coloque a palavra entre `**`, por exemplo `'Nós estamos **prontos**.'`.
- **Indicadores sem link de fonte** não aparecem no site publicado. Ao rodar localmente, eles aparecem e geram um aviso no console.
- **Aprovados:** só inclua quem autorizou o uso do nome e da foto. Nunca coloque telefone, e-mail, CPF ou endereço.

### Fotos dos aprovados
1. Salve a foto em `public/aprovados/` no formato WebP, quadrada (cerca de 400x400), com nome como `ana-souza.webp`.
2. No cadastro da pessoa em `aprovados.ts`, acrescente `foto: '/aprovados/ana-souza.webp'`.

Sem foto, o site mostra as iniciais.

### Dossiê (PDF)
1. Substitua `public/dossie.pdf` pelo documento real, mantendo o mesmo nome.
2. Atualize `dossie.tamanho` e `dossie.atualizadoEm` em `config.ts`.

### Quando houver domínio
Troque `site.url` em `config.ts`, hoje `https://[PREENCHER].vercel.app`. As tags de compartilhamento do WhatsApp, Facebook e X usam essa URL.

### Imagem de compartilhamento, ícone e PDF provisório
Esses arquivos são gerados a partir dos HTMLs em `scripts/` (por exemplo, `scripts/og-image.html`). Depois de editar um deles, rode:

```bash
npm run gerar:arquivos           # todos
npm run gerar:arquivos -- og     # só a og-image.png
```

O comando precisa do Google Chrome ou do Microsoft Edge instalado.

## Rodar localmente

Requer o Node.js 20 ou mais novo.

```bash
npm install
npm run dev       # abre em http://localhost:5173
npm test          # testes
npm run lint
npm run build     # gera a pasta dist/
npm run preview   # testa o build
```

## Deploy no Vercel

1. Suba o projeto para um repositório no GitHub.
2. No [Vercel](https://vercel.com), clique em **Add New → Project** e importe o repositório.
3. O Vercel detecta o Vite sozinho. Confira se está assim:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Clique em **Deploy**.

A cada alteração enviada ao GitHub, o site é atualizado automaticamente.

Depois do primeiro deploy, coloque a URL definitiva em `site.url` (em `config.ts`) e faça um novo envio. Para conferir a prévia no WhatsApp, use o [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/).
