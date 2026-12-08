# Tornike Nanobashvili · Portfolio

My personal portfolio and online CV. I'm a Senior Software Engineer with 14+ years of full-stack experience, focused on payments, billing and fintech.

The site is a single page that covers:

- **About:** who I am and how I work
- **Expertise:** full-stack delivery, payments and fintech, billing, insurance platforms and security-minded engineering
- **Experience:** my roles, with the three most recent shown in full and earlier ones collapsible
- **Projects:** personal projects, such as the website for my family's winery
- **Skills:** languages, frameworks, data, cloud, tooling and ways of working
- **Education & Languages**
- **Contact**

The CV can also be downloaded as a PDF, from the top of the page and from the Contact section.

It works on desktop and mobile, and has light and dark themes.

## Built with

- [Vite](https://vite.dev)
- [React](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)

## Running locally

Requires [Node.js](https://nodejs.org) and [pnpm](https://pnpm.io).

```bash
pnpm install
pnpm dev
```

The CV content lives in `src/data/`, separate from the components that render it. The downloadable PDF is `public/Tornike_Nanobashvili_CV.pdf`; when the content changes, export a new PDF so the two stay in sync.

## Checks

The **Verify** workflow runs on every push to any branch: ESLint (`pnpm lint`), Prettier (`pnpm format:check`), and the type check and build (`pnpm build`).

## Deploying

The site is live at [tnanoba.com](https://tnanoba.com). To deploy the latest `main`, open **Actions → Deploy → Run workflow**.

The **Deploy** workflow runs the same checks as Verify, uploads the built site next to the live one, switches over, and checks that tnanoba.com serves the new build. If it doesn't, the previous build is put back. See [`.github/workflows/deploy.yaml`](.github/workflows/deploy.yaml) for the server layout and the secrets it needs.
