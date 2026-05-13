# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
# ⚛️ React + TypeScript Component Project

Este projeto foi desenvolvido como parte dos meus estudos em **Análise e Desenvolvimento de Sistemas**, focando na criação de componentes reutilizáveis e no uso de variáveis de ambiente com **Vite**.

## 🚀 Sobre o Projeto

O objetivo deste projeto é explorar os conceitos fundamentais do React, incluindo:
*   Criação e exportação de componentes funcionais.
*   Uso de **Props** com tipagem estática através de **TypeScript**.
*   Configuração e consumo de variáveis de ambiente (`.env`).
*   Estrutura de pastas organizada para escalabilidade.

## 🛠️ Tecnologias Utilizadas

*   **React** (Biblioteca para interfaces)
*   **TypeScript** (Tipagem estática para maior segurança do código)
*   **Vite** (Ferramenta de build ultra-rápida)
*   **CSS3** (Estilização de componentes)

## 📁 Estrutura de Pastas
```text
REACT-COMPONET/
├── src/
│   ├── components/       # Componentes reutilizáveis
│   │   └── MyFirstComponent.tsx
│   ├── assets/           # Arquivos estáticos (imagens, ícones)
│   ├── App.tsx           # Componente principal
│   └── main.tsx          # Ponto de entrada da aplicação
├── .env                  # Variáveis de ambiente (configuração local)
└── package.json          # Dependências do projeto
