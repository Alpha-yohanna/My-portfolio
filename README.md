# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## Chat assistant

`api/chat.js` is a Vercel function that answers visitors with Google Gemini, on
models that are free of charge on the free tier. Its knowledge
comes from `src/data`, through `api/_knowledge.js`, so editing those files updates
the page and the assistant together.

It needs `GEMINI_API_KEY`, free from https://aistudio.google.com/apikey: in Vercel under Environment Variables, and in
`.env.local` for `npm run dev` (see `.env.example`). Without it the chat points
visitors to WhatsApp and email. Keep billing off for the key's Google project so it
cannot be charged. When the free quota runs out, the chat offers WhatsApp and email
until it resets. Google's terms do not allow the free tier to serve visitors in the
EEA, Switzerland or the UK, so they are offered WhatsApp and email too.

`npm run check:chat` asks the real models a set of questions and checks the answers.

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
