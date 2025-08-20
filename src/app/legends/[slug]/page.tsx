import { getLegendBySlug } from "@/data/legends";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type PageProps = {
  params?: Promise<{ slug: string }>;
  searchParams?: Promise<Record<string, any>>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = params ? await params : ({} as any);
  const legend = getLegendBySlug(slug);
  if (!legend) return { title: "Leyenda no encontrada" };
  return {
    title: `${legend.nombre} — Initial D`,
    description: `${legend.nombre}: logros e influencia en Initial D y el automovilismo`,
  };
}

export default async function LegendPage({ params }: PageProps) {
  const { slug } = params ? await params : ({} as any);
  const legend = getLegendBySlug(slug);
  if (!legend) return notFound();
  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold">{legend.nombre}</h1>
      </header>
      <p className="leading-7">{legend.resumen}</p>
      <section>
        <h2 className="text-xl font-semibold mb-3">Logros</h2>
        <ul className="list-disc pl-6 space-y-1">
          {legend.logros.map((l, i) => (
            <li key={i}>{l}</li>
          ))}
        </ul>
      </section>
      {legend.referencias && legend.referencias.length ? (
        <section>
          <h2 className="text-xl font-semibold mb-3">Referencias</h2>
          <ul className="list-disc pl-6 space-y-1 text-sm">
            {legend.referencias.map((r, i) => (
              <li key={i}>
                <a className="underline" target="_blank" rel="noreferrer" href={r.url}>{r.titulo}</a>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}


