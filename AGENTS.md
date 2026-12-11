<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# AGENTS.md — X-Men Character Selector

## O que é este projeto

Uma vitrine de personagens dos X-Men com visual de seleção de lutador (estilo arcade), construída em Next.js 16 com App Router, React 19, TypeScript e Tailwind CSS 4.

O repositório se chama `tabnews-ia` porque a intenção original era implementar algo inspirado no [TabNews](https://tabnews.com.br) usando agentes de IA. O código atual é um experimento de UI com tema X-Men.

---

## Stack

| Camada       | Tecnologia                  | Versão  |
|--------------|-----------------------------|---------|
| Framework    | Next.js (App Router)        | 16.5.1  |
| UI           | React                       | 19.3.1  |
| Linguagem    | TypeScript                  | ^5      |
| Estilização  | Tailwind CSS                | 4.3.3   |
| Bundler dev  | Turbopack (via next dev)    | —       |
| Fontes       | Geist Sans / Geist Mono     | Google Fonts |

---

## Estrutura de arquivos

```
/
├── app/
│   ├── layout.tsx              # Layout raiz (fontes Geist, metadata global)
│   ├── page.tsx                # Tela inicial — grade de personagens
│   ├── globals.css             # Reset + import do Tailwind
│   ├── data/
│   │   └── personagens.ts      # Array estático com os 12 personagens
│   └── personagem/
│       └── [id]/
│           └── page.tsx        # Página de detalhe de cada personagem
├── public/                     # Assets estáticos (SVGs padrão do Next.js)
├── next.config.ts              # Config do Next.js (Turbopack + Tailwind loader)
├── tsconfig.json
└── package.json
```

---

## Funcionalidades

### Tela inicial (`/`)
- Grade responsiva (4 colunas em mobile, 6 em sm+) com todos os personagens.
- Cada card tem gradiente de fundo, avatar emoji, nome colorido e efeito hover (escala + borda amarela).
- Visual escuro com paleta `#0a0a0f`, tipografia uppercase e estética arcade.

### Página de personagem (`/personagem/[id]`)
- Exibe avatar ampliado, nome com glow colorido, subtítulo, descrição e lista de poderes em badges.
- Gerada estaticamente via `generateStaticParams` — sem chamadas de servidor em runtime.
- Redireciona para 404 se o `id` não existir no array.

---

## Dados

Todos os dados ficam em `app/data/personagens.ts` como um array TypeScript. Cada objeto tem:

```ts
{
  id: string          // slug usado na URL
  nome: string
  avatar: string      // emoji
  subtitulo: string
  cor: string         // hex — usada em texto, bordas e glow
  bg: string          // classes Tailwind para gradiente de fundo
  descricao: string
  poderes: string[]
}
```

Personagens disponíveis: Wolverine, Ciclope, Tempestade, Jean Grey, Gambito, Fera, Vampira, Noturno, Homem de Gelo, Psylocke, Magneto, Professor X.

---

## Como rodar

```bash
npm install
npm run dev      # inicia em http://localhost:3000 com Turbopack
npm run build    # build de produção
npm run lint     # ESLint
```

---

## Configurações relevantes

**`next.config.ts`**
- `cacheComponents: true` — habilita cache de componentes do servidor.
- `partialPrefetching: true` — pré-carrega rotas parcialmente no cliente.
- Turbopack configurado para processar arquivos `.css` com `@tailwindcss/turbopack`.

**`globals.css`**
- Importa o Tailwind via `@import "tailwindcss"` (sintaxe da v4).
- Define background `#0a0a0f` e cor `#fff` globalmente no `body`.

---

## Próximos passos sugeridos

- Substituir emojis por imagens reais dos personagens.
- Atualizar o `metadata` em `layout.tsx` (título e descrição ainda são os padrões do `create-next-app`).
- Implementar a proposta original: integração com a API do TabNews e agentes de IA.
- Adicionar busca/filtro de personagens na tela inicial.
