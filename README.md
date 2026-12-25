# Portfólio — Huann Vicente

[![Inteligente](https://img.shields.io/badge/Inteligente-22C55E?style=for-the-badge)](#)
[![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![Figma](https://img.shields.io/badge/Figma-1E1E1E?style=for-the-badge&logo=figma&logoColor=white)](https://www.figma.com/)
[![Lume](https://img.shields.io/badge/Lume-FFAE4C?style=for-the-badge)](#)

Portfólio pessoal desenvolvido para apresentar projetos de design,
desenvolvimento web e experiências digitais interativas, explorando
a interseção entre tecnologia, criatividade e design.

## 💻 | Tecnologias usadas

| Tecnologia | Finalidade |
| --- | --- |
| Next.js App Router | Arquitetura, roteamento e renderização |
| TypeScript | Tipagem estática |
| Tailwind CSS | Estilização e responsividade |
| GSAP | Animações e interações |
| Framer Motion | Animações de interface |
| Three.js | Experiências tridimensionais e shaders |
| Lenis | Rolagem suave |
| Resend | Envio de mensagens pelo formulário de contato |
| Figma | Design e prototipagem |
| Lume | Gravação de experiências e interfaces |

## 🐎 | Rodar localmente

Instale as dependências:

```bash
npm install
```

Inicie o ambiente de desenvolvimento:

```bash
npm run dev
```

Para testar a compilação de produção:

```bash
npm run build
npm run start
```

## 📂 | Arquitetura do projeto

O projeto utiliza o App Router do Next.js, com páginas individuais
para cada projeto e componentes reutilizáveis.

```text
src/
├── app/
│   ├── (home)/
│   ├── (repository)/
│   │   └── repository/
│   │       ├── _layouts/
│   │       └── [project]/
│   ├── api/
│   ├── layout.tsx
│   └── sitemap.ts
├── components/
├── contexts/
└── services/
    └── projects/
        ├── data.ts
        ├── index.ts
        └── type.ts

public/
└── projects/
```

A arquitetura utiliza rotas individuais, permitindo que cada projeto
possua sua própria composição visual, conteúdo e metadados.

## ➕ | Adicionar novo projeto

1. Adicione as informações do projeto em:

   `src/services/projects/data.ts`

2. Crie uma página individual em:

   `src/app/(repository)/repository/[novo-projeto]/page.tsx`

3. Adicione os recursos visuais em:

   `public/projects/[novo-projeto]/`

4. Configure os metadados e a visibilidade do projeto.

5. Verifique a compilação antes de realizar o deployment.

## 🎨 | Design e Desenvolvimento

Desenvolvido por **Huann Vicente**.

Os respectivos colaboradores são identificados nas páginas
individuais de cada projeto, quando aplicável.

