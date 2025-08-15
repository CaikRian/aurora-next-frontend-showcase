# Aurora — Next.js 14 Front-end Showcase

Projeto de portfólio para demonstrar habilidades: **React + Next.js**, **Design System interno**, **Testes**, **SEO/Performance**, **Redux**, **Docker** e **CI**.

## ✨ O que tem aqui
- **React + Next.js (App Router)** com TypeScript
- **Design System interno** (Button, Card) + Tailwind
- **Redux Toolkit** (estado e hooks tipados)
- **API Route** (`/api/ping`) para simular integração com backend
- **Testes** (Jest + Testing Library)
- **SEO** com Metadata API + `next-seo` + `next-sitemap`
- **Dockerfile** e **docker-compose**
- **CI (GitHub Actions)** com typecheck, lint, testes e build

## 🚀 Rodar local
```bash
npm install
npm run dev
# http://localhost:3005
```
- Landing com overview: `/`
- Dashboard (estado + chamada API): `/dashboard`
- Styleguide (componentes): `/styleguide`

## ✅ Testes
```bash
npm test
npm run coverage
```

## 🐳 Docker
```bash
docker build -t aurora .
docker run -p 3005:3005 aurora
```

## 📈 SEO
```bash
npm run sitemap   # gera sitemap/robots
```

## 📦 Estrutura
```
src/
  app/           # app router
  components/    # ui (design system)
  store/         # redux toolkit
  styles/        # tailwind
  lib/           # seo config
__tests__/       # testes
```

