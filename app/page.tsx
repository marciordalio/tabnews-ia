import Link from "next/link";
import { personagens } from "./data/personagens";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0f] flex flex-col items-center py-10 px-4">

      {/* header estilo arcade */}
      <div className="mb-2 text-center">
        <div className="text-xs tracking-[6px] text-gray-500 uppercase mb-1">Marvel</div>
        <h1 className="text-5xl font-black tracking-widest uppercase text-white">
          X-<span className="text-yellow-400">MEN</span>
        </h1>
        <div className="text-xs tracking-[4px] text-gray-500 uppercase mt-1">Choose Your Fighter</div>
      </div>

      {/* linha decorativa */}
      <div className="w-full max-w-4xl h-[2px] bg-gradient-to-r from-transparent via-yellow-400 to-transparent my-6" />

      {/* grade de personagens */}
      <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 max-w-4xl w-full">
        {personagens.map((p) => (
          <Link key={p.id} href={`/personagem/${p.id}`} className="group relative aspect-square rounded-lg overflow-hidden border-2 border-[#222] hover:border-yellow-400 transition-all duration-150 hover:scale-110 hover:z-10">
            {/* fundo gradiente */}
            <div className={`absolute inset-0 bg-gradient-to-b ${p.bg} opacity-80`} />

            {/* avatar */}
            <div className="absolute inset-0 flex items-center justify-center text-5xl group-hover:scale-125 transition-transform duration-150">
              {p.avatar}
            </div>

            {/* nome embaixo */}
            <div className="absolute bottom-0 inset-x-0 bg-black/70 py-1 text-center">
              <span className="text-[9px] font-bold uppercase tracking-widest" style={{ color: p.cor }}>
                {p.nome}
              </span>
            </div>
          </Link>
        ))}
      </div>

      <div className="w-full max-w-4xl h-[2px] bg-gradient-to-r from-transparent via-yellow-400 to-transparent my-6" />
      <p className="text-gray-700 text-xs tracking-widest uppercase">Clique para selecionar</p>
    </main>
  );
}
