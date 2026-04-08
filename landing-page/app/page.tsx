import Chat from "@/components/Chat";
import Image from "next/image";

export default function Home() {
  return (
    <main className="h-screen bg-white flex flex-col lg:flex-row overflow-hidden">
      <div className="flex flex-col px-12 py-16 lg:w-1/2 h-full">

        <div className="flex flex-col flex-1 justify-center mb-12">
          <Image
            src="/CastorBot-Logo.png"
            alt="CastorBot"
            width={160}
            height={160}
            className="rounded-lg pb-10"
            unoptimized
          />

          <h1 className="text-6xl font-semibold text-dark leading-tight mb-6">
            Votre expert<br />
            salle de bain<br />
            <span className="text-primary">disponible 24h/24</span>
          </h1>

          <p className="text-dark/60 text-lg leading-relaxed max-w-md mb-12">
            Posez vos questions, obtenez des recommandations personnalisées selon votre budget et votre projet sans attendre en magasin.
          </p>

          <div className="flex flex-col gap-5">
            {[
              ["6000+ produits", "Catalogue Castorama enrichi"],
              ["Réponse instantanée", "Plus d'attente en magasin"],
              ["Conseils personnalisés", "Selon votre budget et superficie"],
            ].map(([title, desc]) => (
              <div key={title} className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-accent flex-shrink-0" />
                <span className="text-dark text-sm font-medium">{title}</span>
                <span className="text-dark/40 text-sm">-  {desc}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12">
          <p className="text-primary text-xl uppercase mb-4">
            Produits recommandés
          </p>
          <div className="grid grid-cols-3 gap-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="border border-dark/20 rounded-xl p-4 flex flex-col gap-2">
                <div className="w-full aspect-square bg-dark/5 rounded-lg" />
                <div className="h-3 bg-dark/10 rounded w-3/4" />
                <div className="h-3 bg-dark/5 rounded w-1/2" />
                <div className="h-4 bg-accent/30 rounded w-1/3 mt-1" />
              </div>
            ))}
          </div>
        </div>

      </div>

      <Chat />
    </main>
  );
}