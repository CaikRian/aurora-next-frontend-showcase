import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export default function HomePage() {
  return (
    <section className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-3xl md:text-5xl font-bold">Aurora</h1>
        <p className="text-slate-300 max-w-2xl">
          Boilerplate de portfólio para demonstrar React + Next.js, Design System interno,
          testes unitários, SEO e otimizações de front-end.
        </p>
      </header>

      <div className="grid md:grid-cols-3 gap-6">
        <Card title="Design System">
          Componentes reutilizáveis (Button, Card) com props tipadas e temas.
        </Card>
        <Card title="SEO & Performance">
          Metadata API, next-seo, imagens otimizadas e rotas app/.
        </Card>
        <Card title="Qualidade & Testes">
          Jest + Testing Library, ESLint/Prettier e CI de exemplo.
        </Card>
      </div>

      <div className="flex gap-3">
        <Link href="/dashboard">
          <Button>Ir para o Dashboard</Button>
        </Link>
        <Link href="/styleguide">
          <Button variant="outline">Ver Styleguide</Button>
        </Link>
      </div>
    </section>
  );
}
