import { useEffect, useRef, useState } from 'react';
import { ShieldCheck, Clock3, Ruler, Users2, Award, Zap } from 'lucide-react';

const reasons = [
  {
    icon: <ShieldCheck size={22} />,
    title: "Garantie Décennale",
    desc: "Chaque ouvrage est couvert par notre assurance décennale. Vous êtes protégé 10 ans après livraison, sans exception.",
    num: "01",
    color: "amber",
  },
  {
    icon: <Clock3 size={22} />,
    title: "Respect des Délais",
    desc: "Nous planifions chaque chantier avec précision. Nos clients reçoivent leurs travaux à la date convenue — c'est une promesse.",
    num: "02",
    color: "amber",
  },
  {
    icon: <Ruler size={22} />,
    title: "Étude Personnalisée",
    desc: "Aucun projet ne se ressemble. Nous effectuons une étude complète de votre terrain, budget et besoins avant de démarrer.",
    num: "03",
    color: "emerald",
  },
  {
    icon: <Users2 size={22} />,
    title: "Accompagnement Complet",
    desc: "Un interlocuteur unique du premier rendez-vous à la remise des clés. Vous n'avez pas à courir après les informations.",
    num: "04",
    color: "emerald",
  },
  {
    icon: <Award size={22} />,
    title: "15 Ans d'Expertise",
    desc: "Plus de 200 chantiers réalisés depuis 2010. Notre expérience terrain se traduit directement en qualité d'exécution.",
    num: "05",
    color: "amber",
  },
  {
    icon: <Zap size={22} />,
    title: "Livraison Clé en Main",
    desc: "BTP ou bungalow, nous prenons en charge l'intégralité du projet : conception, construction et installation sur site.",
    num: "06",
    color: "emerald",
  },
];

function useInView(threshold = 0.06) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setInView(true); obs.disconnect(); }
    }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

const WhyUs = () => {
  const [sectionRef, inView] = useInView(0.05);

  return (
    <section ref={sectionRef} className="bg-[#080d1a] py-20 md:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        {/* En-tête de la section (Titre + Pitch de réassurance) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-16 items-end">
          <div>
            <div className={`flex items-center gap-3 mb-5 transition-all duration-700 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-6'}`}>
              <div className="w-6 h-[2px] bg-amber-500" />
              <span className="text-amber-500 text-[10px] font-bold tracking-[0.25em] uppercase">Pourquoi nous choisir</span>
            </div>
            <h2
              className={`font-black uppercase leading-[0.92] transition-all duration-700 delay-100 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ fontFamily: "'Oswald', sans-serif", fontSize: 'clamp(2.2rem, 4.5vw, 3.6rem)' }}
            >
              <span className="text-white">Ce qui nous</span><br />
              <span className="text-amber-500">distingue</span>
            </h2>
          </div>
          <p className={`text-slate-500 text-sm leading-relaxed max-w-sm transition-all duration-700 delay-200 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            JI Construction n'est pas qu'un prestataire BTP. Nous sommes votre partenaire de confiance pour chaque étape de votre projet, du premier croquis à la livraison finale.
          </p>
        </div>

        {/* Grille d'arguments (Effet de grille via gap-px sur fond contrasté) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#1e2d47]">
          {reasons.map((reason, i) => (
            <div
              key={i}
              className={`group relative bg-[#080d1a] hover:bg-[#0c1424] p-8 md:p-9 transition-all duration-300 overflow-hidden
                ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${200 + i * 80}ms`, transitionProperty: 'all' }}
            >
              {/* Ligne d'accent supérieure (Ambre ou Émeraude selon la catégorie du bloc) */}
              <div
                className={`absolute top-0 left-0 right-0 h-[2px] origin-left transition-transform duration-300 scale-x-0 group-hover:scale-x-100 ${reason.color === 'amber' ? 'bg-amber-500' : 'bg-emerald-500'}`}
              />

              {/* Filigrane numérique en arrière-plan */}
              <span
                className="absolute top-4 right-5 font-mono text-[48px] font-black leading-none select-none transition-opacity duration-300 group-hover:opacity-30"
                style={{ color: reason.color === 'amber' ? 'rgba(245,158,11,0.06)' : 'rgba(52,211,153,0.06)', fontFamily: "'Oswald', sans-serif" }}
              >
                {reason.num}
              </span>

              {/* Conteneur de l'icône avec inversion des couleurs au survol (hover) */}
              <div
                className={`w-12 h-12 flex items-center justify-center mb-6 transition-colors duration-300 ${
                  reason.color === 'amber'
                    ? 'bg-amber-500/10 text-amber-500 group-hover:bg-amber-500 group-hover:text-slate-950'
                    : 'bg-emerald-500/10 text-emerald-400 group-hover:bg-emerald-500 group-hover:text-slate-950'
                }`}
              >
                {reason.icon}
              </div>

              {/* Titre de l'argument */}
              <h3
                className="text-white font-black uppercase text-[15px] mb-3 transition-colors duration-200 group-hover:text-white"
                style={{ fontFamily: "'Oswald', sans-serif", letterSpacing: '0.05em' }}
              >
                {reason.title}
              </h3>

              {/* Description textuelle */}
              <p className="text-slate-600 text-[12px] leading-relaxed group-hover:text-slate-400 transition-colors duration-200">
                {reason.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Bandeau d'appel à l'action (CTA) en bas de section */}
        <div className={`mt-12 border border-[#1e2d47] p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 transition-all duration-700 delay-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <div>
            <p className="text-white font-bold text-sm mb-1" style={{ fontFamily: "'Oswald', sans-serif", letterSpacing: '0.08em' }}>
              VOTRE PROJET MÉRITE LE MEILLEUR
            </p>
            <p className="text-slate-600 text-[11px] tracking-wide">
              Consultation gratuite · Devis sous 48h · Aucun engagement
            </p>
          </div>
          <a
            href="/contact"
            className="inline-flex items-center gap-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 text-[11px] font-bold uppercase tracking-widest px-7 py-4 transition-all duration-200 hover:-translate-y-0.5 shrink-0"
            style={{ clipPath: 'polygon(0 0, 100% 0, 96% 100%, 0 100%)' }}
          >
            Démarrer mon projet
          </a>
        </div>

      </div>
    </section>
  );
};

export default WhyUs;