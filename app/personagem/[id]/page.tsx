import Link from "next/link";
import { notFound } from "next/navigation";
import { personagens } from "../../data/personagens";

export function generateStaticParams() {
  return personagens.map((p) => ({ id: p.id }));
}

export default async function PersonagemPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const p = personagens.find((x) => x.id === id);
  if (!p) notFound();

  return (
    <main className="min-h-screen bg-[#0a0a0f] flex flex-col items-center justify-center px-4 py-16 text-center">
      <div className="text-8xl mb-6">{p.avatar}</div>

      <h1
        className="text-4xl font-bold tracking-widest uppercase mb-2"
        style={{ color: p.cor, textShadow: `0 0 24px ${p.cor}` }}
      >
        {p.nome}
      </h1>

      <p className="text-xs text-gray-500 tracking-widest uppercase mb-8">{p.subtitulo}</p>

      <p className="max-w-lg text-gray-300 leading-relaxed mb-8">{p.descricao}</p>

      <div className="flex flex-wrap gap-2 justify-center mb-12">
        {p.poderes.map((poder) => (
          <span
            key={poder}
            className="px-4 py-1 rounded-full text-xs tracking-wide border"
            style={{ color: p.cor, borderColor: p.cor }}
          >
            {poder}
          </span>
        ))}
      </div>

      <Link
        href="/"
        className="border-2 border-gray-600 text-gray-400 px-8 py-3 rounded-xl uppercase tracking-widest text-sm hover:border-white hover:text-white transition-colors"
      >
        ← Voltar
      </Link>
    </main>
  );
}
