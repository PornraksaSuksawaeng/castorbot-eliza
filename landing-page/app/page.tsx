import Chat from "@/components/Chat";
import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-dvh lg:h-dvh bg-white flex flex-col lg:flex-row overflow-x-hidden lg:overflow-hidden">
      <div className="w-full lg:w-1/2 flex flex-col px-5 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-16 lg:h-dvh lg:overflow-y-auto">
        <div className="flex flex-col mb-8 lg:mb-10">
          <Image
            src="/CastorBot-Logo.png"
            alt="CastorBot"
            width={160}
            height={160}
            className="rounded-lg pb-6 sm:pb-8 lg:pb-10 w-auto h-auto max-w-[96px] sm:max-w-[128px] lg:max-w-[160px]"
            unoptimized
          />

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-dark leading-tight mb-4 sm:mb-5 lg:mb-6 max-w-xl">
            Votre expert<br />
            salle de bain<br />
            <span className="text-primary">disponible 24h/24</span>
          </h1>

          <p className="text-dark/60 text-base sm:text-lg leading-relaxed max-w-md mb-8 sm:mb-10 lg:mb-12">
            Posez vos questions, obtenez des recommandations personnalisées selon votre budget et votre projet sans attendre en magasin.
          </p>

          <div className="flex flex-col gap-3 sm:gap-4 lg:gap-5">
            {[
              ["6000+ produits", "Catalogue Castorama enrichi"],
              ["Réponse instantanée", "Plus d'attente en magasin"],
              ["Conseils personnalisés", "Selon votre budget et superficie"],
            ].map(([title, desc]) => (
              <div key={title} className="flex items-start sm:items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-accent flex-shrink-0" />
                <span className="text-dark text-sm font-medium">{title}</span>
                <span className="text-dark/40 text-sm">- {desc}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-2 sm:mt-4 lg:mt-6">
          <p className="text-primary text-sm sm:text-base lg:text-xl uppercase mb-3 lg:mb-4 tracking-wide">
            Produits recommandés
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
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

      <Chat className="w-full lg:w-1/2 lg:mx-0 min-h-[50dvh] lg:min-h-0" />
    </main>
  );
}