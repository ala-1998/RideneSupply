'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { useGLTF, OrbitControls, Environment, ContactShadows } from '@react-three/drei';
import { Suspense } from 'react';

// Composant elli yjib el 3D model
function Model() {
  const { scene } = useGLTF('/coffee-set.glb'); // Esm el fichier elli 7attitou fel public
  return (
    <primitive 
      object={scene} 
      scale={1.5} // 👈 Beddel el ra9m hedha (1.5 walla 0.5) bch tkabber walla ts8er el 3D model
      position={[0, -1, 0]} // 👈 Beddel el position bch yji fel wast
    />
  );
}

const STATS = [
  { value: '4 500+', label: 'Références en catalogue' },
  { value: '48h', label: 'Livraison Grand Tunis' },
  { value: '0', label: 'Frais de compte client' },
];

export default function Hero() {
  const reduce = useReducedMotion();

  const rise = (delay = 0) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 22 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section id="top" className="relative overflow-hidden pt-32 md:pt-44">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-gold-500/[0.09] blur-[130px]"
      />

      <div className="container-x">
        <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            {/* --- El texte kima houwa --- */}
            <motion.div
              {...rise(0)}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-white/55"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-gold-400" />
              Fournisseur HORECA — Tunisie
            </motion.div>

            <motion.h1
              {...rise(0.08)}
              className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              Le stock de votre
              <br />
              <span className="bg-gradient-to-r from-gold-300 via-gold-400 to-gold-600 bg-clip-text text-transparent">
                lounge, en temps réel.
              </span>
            </motion.h1>

            <motion.p
              {...rise(0.16)}
              className="mt-6 max-w-xl text-[15px] leading-relaxed text-white/55"
            >
              Chicha, consommables, verrerie, sirops et garnitures — un seul catalogue
              pour les cafés, bars et restaurants. Vérifiez la disponibilité, composez
              votre commande, envoyez-la sur WhatsApp en 30 secondes.     
              
              Service de livraison rapide à domicile partout en Tunisie.
            </motion.p>

            <motion.div {...rise(0.24)} className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#catalogue"
                className="rounded-full bg-gradient-to-b from-gold-400 to-gold-600 px-6 py-3 text-sm font-semibold text-ink-950 transition hover:shadow-glow active:scale-[0.98]"
              >
                Voir le catalogue
              </a>
              <a
                href="#process"
                className="rounded-full border border-white/12 bg-white/[0.03] px-6 py-3 text-sm font-medium text-white/75 transition hover:border-gold-500/40 hover:text-white"
              >
                Comment commander
              </a>
            </motion.div>

            <motion.dl {...rise(0.32)} className="mt-12 grid max-w-lg grid-cols-3 gap-6">
              {STATS.map((s) => (
                <div key={s.label}>
                  <dt className="font-display text-2xl font-semibold text-gold-300">{s.value}</dt>
                  <dd className="mt-1 text-[11px] leading-snug text-white/40">{s.label}</dd>
                </div>
              ))}
            </motion.dl>
          </div>

          {/* ── EL 3D CANVAS ────────────────────────────── */}
          <motion.div
            {...rise(0.2)}
            className="relative aspect-square w-full max-w-[460px] justify-self-center lg:justify-self-end"
          >
            <div className="absolute inset-0 rounded-[2rem] border border-white/[0.07] bg-gradient-to-br from-white/[0.05] via-transparent to-transparent" />
            <div className="absolute inset-6 rounded-[1.6rem] border border-gold-500/15 pointer-events-none" />
            
            {/* Houni yet7el el Canvas mte3 el 3D */}
            <div className="absolute inset-0 cursor-grab active:cursor-grabbing">
              <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
                <ambientLight intensity={0.5} />
                <directionalLight position={[10, 10, 5]} intensity={1.5} />
                <Suspense fallback={null}>
                  <Model />
                  <Environment preset="city" />
                  <ContactShadows position={[0, -1.5, 0]} opacity={0.5} scale={10} blur={2} far={4} />
                </Suspense>
                {/* OrbitControls y5allik t7arek el 3D b el souris */}
                <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1.5} />
              </Canvas>
            </div>

            <div className="absolute -bottom-3 left-1/2 h-24 w-2/3 -translate-x-1/2 rounded-full bg-gold-500/20 blur-3xl pointer-events-none" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}