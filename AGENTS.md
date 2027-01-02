# clone-tabnews-ia

Clone do [TabNews](https://tabnews.com.br) desenvolvido para o [curso.dev](https://curso.dev), construído com o auxílio de agentes de IA.

O TabNews é um site de conteúdos para a comunidade de tecnologia e programação: as pessoas publicam artigos e comentários, e os bons conteúdos são reconhecidos com "TabCoins".

## Stack

- Next.js com App Router
- React
- JavaScript puro (sem TypeScript ou Tailwind)
- ESLint com `eslint-config-next` (core-web-vitals)
- Prettier (configuração padrão) para formatação

## Comandos

- `npm run dev`: sobe o banco e o servidor de desenvolvimento
- `npm run build`: build de produção
- `npm start`: serve o build de produção
- `npm test`: sobe o banco, faz o build, sobe o servidor, roda os testes com o Vitest e desliga o servidor
- `npm run services:up`: sobe o Postgres local no Docker (credenciais em `.env.development`)
- `npm run services:down`: derruba o Postgres local
- `npm run lint`: verifica o código com o ESLint
- `npm run format`: formata o código com o Prettier (`npm run format:check` só verifica)

## Convenções

- Manter o código o mais simples e mínimo possível, seguindo as convenções modernas do Next.js.
- Textos e nomes de variáveis em português (pt-BR).
- Toda rota precisa de um teste E2E, que acessa o servidor e o banco de dados de verdade (sem mocks).
- Seguir o GitHub Flow: criar uma branch a partir da `main` atualizada (`git pull`), abrir um PR e fazer o merge na `main`. Nunca commitar direto na `main`.
- Depois do merge, apagar a branch local e a remota.
