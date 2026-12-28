# João Francisco Lopes, portfólio

Site em https://jflopes-showcase.vercel.app, em inglês (`/`) e português (`/pt-br`). Endereços dos idiomas antigos redirecionam para o inglês.

## Tecnologias

Next.js (App Router), React, TypeScript, Tailwind CSS, next-intl e Three.js (só na primeira tela).

## Rodar

```bash
npm install
npm run dev
```

Abra http://localhost:3000. Antes de enviar: `npm run lint` e `npm run build`.

## Organização

- `src/app`: rotas, metadados e estilos globais.
- `src/modules/<parte>`: uma pasta por parte do site (`hero`, `experience`, `projects`, `ai`, `about`, `contact`, `shell`), com `components`, `hooks`, `services` e `types`.
- `src/shared`: o que mais de um módulo usa.
- `src/messages`: todos os textos, `en.json` e `pt-br.json`, com as mesmas chaves.

## Dados

Nomes, valores e figurinhas das demonstrações são fictícios. Nada é enviado nem gravado, e a demonstração do Liga pro Vô não usa o microfone.

## Imagens geradas

`public/hero/still*.webp` são fotos da cena 3D no estado inicial. Se a cena mudar, gere de novo para a troca não aparecer. `public/share.png` é a imagem de compartilhamento.
