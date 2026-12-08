import Image from 'next/image'; // 👈 Zidna hadhi
import Hero from '@/components/sections/Hero';
import CatalogSection from '@/components/catalog/CatalogSection';

const PROCESS = [
  { step: '01', title: 'Filtrez', text: 'Choisissez une catégorie et vérifiez le statut de stock en direct.' },
  { step: '02', title: 'Composez', text: 'Ajustez les quantités directement sur les cartes produits.' },
  { step: '03', title: 'Partagez', text: 'Nom, téléphone, position GPS — tout part sur WhatsApp.' },
];

export default function Home() {
  return (
    <>
      <Hero />
      <CatalogSection />

      {/* Process */}
      <section id="process" className="scroll-mt-24 border-t border-white/[0.06] py-20">
        <div className="container-x">
          <div className="mb-10 max-w-xl">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-500/80">
              Commander
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Trois étapes, zéro friction
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {PROCESS.map((p) => (
              <div
                key={p.step}
                className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 transition hover:border-gold-500/25"
              >
                <span className="font-display text-sm font-semibold text-gold-500/70">{p.step}</span>
                <h3 className="mt-3 font-display text-lg font-semibold text-white">{p.title}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-white/45">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.06] py-12">
        <div className="container-x flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          
          {/* LOGO FEL 9A3 */}
          <div className="flex flex-col items-start gap-3">
            <Image 
              src="/logo.png" 
              alt="Bessou Logo" 
              width={160} 
              height={50} 
              className="h-12 w-auto object-contain" 
            />
            <p className="text-[12px] text-white/35">
              Fournisseur HORECA — Tunis, Tunisie
            </p>
          </div>

          <p className="text-[11px] text-white/25">
            © 2026 Bessou Supply. Tarifs HT indicatifs, susceptibles d’évoluer.
          </p>
        </div>
      </footer>
    </>
  );
}