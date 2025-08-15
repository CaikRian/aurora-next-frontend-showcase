import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export default function StyleguidePage() {
  return (
    <section className="space-y-6">
      <h2 className="text-2xl font-semibold">Styleguide</h2>
      <div className="grid md:grid-cols-2 gap-6">
        <Card title="Buttons">
          <div className="flex gap-2">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
          </div>
        </Card>
        <Card title="Cards">
          <p className="text-slate-300 text-sm">
            Exemplo de card com título, conteúdo e cantos arredondados.
          </p>
        </Card>
      </div>
    </section>
  );
}
