module.exports = [
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[project]/projects/B-AIA-210-MPL-2-1-eliza-4/landing-page/app/favicon.ico (static in ecmascript, tag client)", ((__turbopack_context__) => {

__turbopack_context__.v("/_next/static/media/favicon.0x3dzn~oxb6tn.ico" + (globalThis["NEXT_CLIENT_ASSET_SUFFIX"] || ''));}),
"[project]/projects/B-AIA-210-MPL-2-1-eliza-4/landing-page/app/favicon.ico.mjs { IMAGE => \"[project]/projects/B-AIA-210-MPL-2-1-eliza-4/landing-page/app/favicon.ico (static in ecmascript, tag client)\" } [app-rsc] (structured image object, ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$projects$2f$B$2d$AIA$2d$210$2d$MPL$2d$2$2d$1$2d$eliza$2d$4$2f$landing$2d$page$2f$app$2f$favicon$2e$ico__$28$static__in__ecmascript$2c$__tag__client$29$__ = __turbopack_context__.i("[project]/projects/B-AIA-210-MPL-2-1-eliza-4/landing-page/app/favicon.ico (static in ecmascript, tag client)");
;
const __TURBOPACK__default__export__ = {
    src: __TURBOPACK__imported__module__$5b$project$5d2f$projects$2f$B$2d$AIA$2d$210$2d$MPL$2d$2$2d$1$2d$eliza$2d$4$2f$landing$2d$page$2f$app$2f$favicon$2e$ico__$28$static__in__ecmascript$2c$__tag__client$29$__["default"],
    width: 256,
    height: 256
};
}),
"[project]/projects/B-AIA-210-MPL-2-1-eliza-4/landing-page/app/page.tsx [app-rsc] (ecmascript)", ((__turbopack_context__, module, exports) => {

```tsx
import Chat from "@/components/Chat";

export default function Home() {
  return (
    <main className="min-h-screen bg-white flex flex-col lg:flex-row">
      <div className="flex flex-col px-12 py-16 lg:w-1/2 lg:min-h-screen">

        {/* Top — infos */}
        <div className="flex flex-col flex-1 justify-center mb-12">
          <div className="flex items-center gap-2.5 mb-12">
            <div className="w-9 h-9 bg-primary rounded-lg flex items-center justify-center">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
            </div>
            <span className="text-dark font-medium text-lg tracking-tight">CastorBot</span>
          </div>

          <h1 className="text-6xl font-medium text-dark leading-tight mb-6">
            Votre expert<br />
            salle de bain<br />
            <span className="text-primary">disponible 24h/24</span>
          </h1>

          <p className="text-dark/60 text-base leading-relaxed max-w-md mb-12">
            Posez vos questions, obtenez des recommandations personnalisées selon votre budget et votre projet — sans attendre en magasin.
          </p>

          <div className="flex flex-col gap-5">
            {[
              ["40+ produits", "Catalogue Castorama enrichi"],
              ["Réponse instantanée", "Plus d'attente en magasin"],
              ["Conseils personnalisés", "Selon votre budget et superficie"],
            ].map(([title, desc]) => (
              <div key={title} className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-accent flex-shrink-0" />
                <span className="text-dark text-sm font-medium">{title}</span>
                <span className="text-dark/40 text-sm">— {desc}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom — produits recommandés */}
        <div>
          <p className="text-dark/40 text-xs uppercase tracking-widest mb-5">
            Produits recommandés
          </p>
          <div className="grid grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-primary-dark rounded-2xl p-4 flex flex-col gap-3">
                <div className="w-full aspect-square bg-white/10 rounded-xl" />
                <div className="h-3 bg-white/20 rounded-full w-3/4" />
                <div className="h-3 bg-white/10 rounded-full w-1/2" />
                <div className="h-5 bg-accent/80 rounded-full w-1/3 mt-1" />
              </div>
            ))}
          </div>
        </div>

      </div>

      <Chat />
    </main>
  );
}
```;
}),
"[project]/projects/B-AIA-210-MPL-2-1-eliza-4/landing-page/app/page.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/projects/B-AIA-210-MPL-2-1-eliza-4/landing-page/app/page.tsx [app-rsc] (ecmascript)"));
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0-srks-._.js.map