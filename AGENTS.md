<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Contexto do projeto

## O que é

Uma vitrine de personagens dos X-Men com visual de seleção de lutador estilo arcade.

## Stack

Leia o `package.json` para versões exatas. De forma geral: Next.js com App Router, React, TypeScript e Tailwind CSS.

## Estrutura

Leia o próprio sistema de arquivos para entender a estrutura atual — ela pode mudar. De forma geral:

- `app/` — rotas e páginas (App Router)
- `app/data/` — dados estáticos em TypeScript
- `public/` — assets estáticos

## Funcionalidades

- Tela inicial com grade de personagens estilo fighting game — cada card tem gradiente, avatar emoji e efeito hover.
- Ao clicar num personagem, vai para a página dele com nome, descrição e lista de poderes.
- Navegação via Link do Next.js, sem JavaScript extra no cliente.
- Páginas de personagem geradas estaticamente via `generateStaticParams`.

## Regras

- Dados ficam em `app/data/` como arrays TypeScript — sem banco ou API externa.
- Não adicione dependências sem perguntar.
- Não refatore o que não foi pedido.
