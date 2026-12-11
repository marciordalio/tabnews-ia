<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# AGENTS.md

Orientações para agentes de IA trabalharem neste repositório.

## Sobre o projeto

`tabnews-ia` — vitrine de personagens dos X-Men com visual de seleção de lutador estilo arcade, construída utilizando agentes de IA.

## Stack

- **Next.js** com App Router
- **React** / react-dom
- **TypeScript**
- **Tailwind CSS**

Leia o `package.json` para versões exatas.

## Estrutura

Leia o sistema de arquivos para entender a estrutura atual. De forma geral:

- `app/` — rotas e páginas
- `app/data/` — dados estáticos em TypeScript
- `public/` — assets estáticos

## Regras

- Leia `package.json` e `next.config.ts` antes de escrever código.
- Não adicione dependências sem perguntar.
- Não refatore o que não foi pedido.
