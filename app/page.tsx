import { Suspense } from "react";
import Confetti from "./components/Confetti";

async function getTotalConteudos(): Promise<number | null> {
  try {
    const res = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1&page=1",
      { next: { revalidate: 3600 } }
    );
    const total = res.headers.get("x-pagination-total-rows");
    return total ? parseInt(total, 10) : null;
  } catch {
    return null;
  }
}

async function TotalConteudos() {
  const total = await getTotalConteudos();
  if (total === null) return null;

  return (
    <p className="text-gray-500 text-sm">
      <span className="text-[#3D9EE8] font-bold text-base">
        {total.toLocaleString("pt-BR")}
      </span>{" "}
      conteúdos já publicados
    </p>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0f] flex flex-col items-center justify-center px-4 gap-8">
      <Confetti />

      <div className="text-center max-w-xl">
        <h1 className="text-2xl font-bold text-[#3D9EE8] uppercase tracking-widest mb-6">
          Em construção
        </h1>
        <p className="text-gray-300 text-lg leading-relaxed">
          Estamos neste exato momento reconstruindo o tabNews, um lugar na
          internet para quem trabalha com tecnologia e precisa consumir
          conteúdos com valor concreto.
        </p>
      </div>

      <Suspense>
        <TotalConteudos />
      </Suspense>

      <a
        href="https://tabnews.com.br"
        target="_blank"
        rel="noopener noreferrer"
        className="animate-float px-8 py-3 bg-[#3D9EE8] hover:bg-[#2e8fd8] text-white text-sm uppercase tracking-widest font-bold rounded transition-colors duration-150"
      >
        Visitar o tabNews
      </a>
    </main>
  );
}
