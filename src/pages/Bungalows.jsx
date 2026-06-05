import { useEffect, useRef, useState } from 'react';
import { Layers, Maximize, ArrowRight, CheckCircle2, Settings2, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

/* ─────────────────────────────────────────
    DONNÉES (MODELS, REALISATIONS, STEPS)
───────────────────────────────────────── */
const bungalowsModels = [
  {
    id: "01",
    name: "L'Éco Cozy",
    size: "15 m²",
    rooms: "Studio",
    target: "Studio de jardin / Airbnb",
    desc: "Compact et optimisé, idéal pour un espace de détente, une chambre d'hôte ou une location courte durée. Livré en 3 jours.",
    features: ["Ossature bois traité", "Isolation RT2020", "Grandes baies vitrées", "Terrasse optionnelle"],
    price: "Sur devis",
    tag: "Entrée de gamme",
    color: "emerald",
    img: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=800",
  },
  {
    id: "02",
    name: "Le Bureau Pro",
    size: "25 m²",
    rooms: "1 pièce",
    target: "Télétravail / Cabinet / Atelier",
    desc: "Conçu pour les professionnels exigeants. Isolation phonique renforcée, connexion fibre, climatisation réversible incluse.",
    features: ["Isolation phonique ++", "Clim réversible", "Prêt pour fibre optique", "Éclairage LED intégré"],
    price: "Sur devis",
    tag: "Best-seller",
    color: "amber",
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=800",
  },
  {
    id: "03",
    name: "Le Lodge Premium",
    size: "45 m²",
    rooms: "2 pièces",
    target: "Habitation complète / Suite parentale",
    desc: "Notre modèle phare. Espace de vie complet avec chambre séparée, salle de bain et cuisine équipée. Habitable toute l'année.",
    features: ["Cuisine équipée", "Salle de bain complète", "Chambre séparée", "Bardage bois noble"],
    price: "Sur devis",
    tag: "Premium",
    color: "emerald",
    img: "https://images.unsplash.com/photo-1448630360428-65456885c650?q=80&w=800",
  },
];

const realisations = [
  {
    title: "Lodge Nature Pro",
    location: "Fontainebleau",
    desc: "Bungalow 45m² pour complexe hôtelier, livré clé en main en 6 jours.",
    img: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?q=80&w=800",
    tag: "Touristique",
  },
  {
    title: "Studio de Jardin",
    location: "Versailles",
    desc: "Espace télétravail 25m², finitions haut de gamme.",
    img: "https://images.unsplash.com/photo-1549692520-acc6669e2f0c?q=80&w=800",
    tag: "Bureau",
  },
  {
    title: "Suite Parentale",
    location: "Aix-en-Provence",
    desc: "Extension résidentielle 35m², ossature bois et baies vitrées.",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800",
    tag: "Résidentiel",
  },
];

const processSteps = [
  { num: "01", title: "Consultation", desc: "Étude de votre terrain, vos besoins et votre budget. Gratuit et sans engagement." },
  { num: "02", title: "Conception", desc: "Plans 3D personnalisés, choix des matériaux et validation finale avec vous." },
  { num: "03", title: "Fabrication", desc: "Assemblage en atelier sous contrôle qualité strict. Délai : 2 à 4 semaines." },
  { num: "04", title: "Livraison", desc: "Installation sur site clé en main. Votre bungalow est prêt à habiter le jour J." },
];

/* ─────────────────────────────────────────
    HOOK SUR MESURE (IntersectionObserver)
───────────────────────────────────────── */
function useInView(threshold = 0.06) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { 
        setInView(true); 
        obs.disconnect(); 
      }
    }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

/* ─────────────────────────────────────────
    SOUS-COMPOSANT : EN-TÊTE DE SECTION
───────────────────────────────────────── */
const SectionHeader = ({ tag, title, accent, sub, inView, delay = 0 }) => (
  <div>
    <div 
      className={`flex items-center gap-3 mb-5 transition-all duration-700 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-6'}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="w-6 h-[2px] bg-emerald-500" />
      <span className="text-emerald-400 text-[10px] font-bold tracking-[0.25em] uppercase">{tag}</span>
    </div>
    <h2
      className={`font-black uppercase leading-[0.92] mb-4 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      style={{ fontFamily: "'Oswald', sans-serif", fontSize: 'clamp(2.2rem, 4.5vw, 3.6rem)', transitionDelay: `${delay + 100}ms` }}
    >
      <span className="text-white">{title} </span>
      <span className="text-emerald-400">{accent}</span>
    </h2>
    {sub && (
      <p 
        className={`text-slate-500 text-sm leading-relaxed max-w-xl transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
        style={{ transitionDelay: `${delay + 200}ms` }}
      >
        {sub}
      </p>
    )}
  </div>
);

/* ─────────────────────────────────────────
    COMPOSANT PRINCIPAL : BUNGALOWS
───────────────────────────────────────── */
const Bungalows = () => {
  // Initialisation des déclencheurs de visibilité au défilement (Scroll Animations)
  const [heroRef, heroIn] = useInView(0.05);
  const [modelsRef, modelsIn] = useInView(0.05);
  const [processRef, processIn] = useInView(0.05);
  const [realRef, realIn] = useInView(0.05);

  const [hovered, setHovered] = useState(null);

  return (
    <div className="bg-[#080d1a] page-bungalows">

      {/* ── SECTION 1 : VUE BANNIÈRE / HERO DE PRÉSENTATION ── */}
      <section ref={heroRef} className="overflow-hidden">
        <div className="flex flex-col lg:flex-row min-h-[88vh]">

          {/* Visuel d'ambiance à gauche */}
          <div
            className={`relative lg:w-[55%] shrink-0 overflow-hidden transition-all duration-1000 ${heroIn ? 'opacity-100' : 'opacity-0'}`}
            style={{ minHeight: '50vw', maxHeight: '88vh' }}
          >
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1400"
              alt="Bungalow haut de gamme"
              className="w-full h-full object-cover"
              style={{
                transform: heroIn ? 'scale(1.02)' : 'scale(1.08)',
                transition: 'transform 1.6s cubic-bezier(.4,0,.2,1)',
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#080d1a]/80 hidden lg:block" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#080d1a] via-transparent to-transparent lg:hidden" />

            {/* Badge de livraison clé en main */}
            <div
              className={`absolute left-6 lg:left-10 bg-[#080d1a]/90 border border-[#1e2d47] backdrop-blur-sm px-5 py-3.5 flex items-center gap-3 transition-all duration-700 delay-700 ${heroIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
              style={{ bottom: '4rem' }}
            >
              <div className="w-2 h-2 bg-emerald-500 rounded-full shrink-0 animate-pulse" />
              <div>
                <div className="text-[11px] font-bold text-slate-200 uppercase tracking-widest" style={{ fontFamily: "'Oswald', sans-serif" }}>
                  Clé en main
                </div>
                <div className="text-[10px] text-slate-600 mt-0.5">Livraison & installation sur site</div>
              </div>
            </div>
            <span className="absolute top-5 right-5 font-mono text-[10px] text-slate-600 bg-[#080d1a]/80 border border-[#1e2d47] px-2.5 py-1">EST. 2010</span>
          </div>

          {/* Proposition de valeur et textes à droite */}
          <div className="lg:flex-1 flex items-center px-6 sm:px-10 lg:px-16 xl:px-20 py-14 lg:py-24">
            <div className="max-w-lg w-full">

              <div className={`flex items-center gap-3 mb-6 transition-all duration-700 delay-100 ${heroIn ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-6'}`}>
                <div className="w-6 h-[2px] bg-emerald-500" />
                <span className="text-emerald-400 text-[10px] font-bold tracking-[0.25em] uppercase">Concept innovant</span>
              </div>

              <h1
                className={`font-black uppercase leading-[0.92] mb-6 transition-all duration-700 delay-150 ${heroIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ fontFamily: "'Oswald', sans-serif", fontSize: 'clamp(2.4rem, 4.5vw, 3.6rem)' }}
              >
                <span className="text-white">Conception &</span><br />
                <span className="text-white">réalisation de</span><br />
                <span className="text-emerald-400">Bungalows</span>
              </h1>

              <div className={`h-[3px] bg-emerald-500 mb-7 transition-all duration-700 delay-200 ${heroIn ? 'w-10' : 'w-0'}`} />

              <p className={`text-slate-500 text-sm leading-relaxed mb-8 transition-all duration-700 delay-300 ${heroIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                Nous créons des espaces de vie ou de travail modulaires, esthétiques et durables. Projets touristiques, bureaux de jardin ou extensions résidentielles — nos bungalows s'adaptent à toutes vos envies.
              </p>

              {/* Liste à puces technique descriptive */}
              <ul className="space-y-0 mb-9 border-t border-[#1e2d47]">
                {["Structure bois ou métallique haute résistance", "Isolation thermique et acoustique renforcée", "Livraison et installation clé en main sur site", "Designs modernes, minimalistes et éco-responsables"].map((point, i) => (
                  <li
                    key={i}
                    style={{ transitionDelay: `${350 + i * 80}ms` }}
                    className={`group flex items-center gap-3.5 border-b border-[#1e2d47] py-3.5 text-[12px] text-slate-500 hover:text-slate-200 hover:pl-1.5 transition-all duration-200 cursor-default ${heroIn ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`}
                  >
                    <CheckCircle2 size={15} className="text-emerald-700 shrink-0 group-hover:text-emerald-400 transition-colors" />
                    {point}
                  </li>
                ))}
              </ul>

              {/* Boutons d'engagement direct (CTAs) */}
              <div className={`flex flex-col sm:flex-row gap-4 transition-all duration-700 delay-[700ms] ${heroIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                <a
                  href="#modeles"
                  className="inline-flex items-center gap-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-[11px] font-bold uppercase tracking-widest px-6 py-3.5 transition-all duration-200 hover:-translate-y-0.5"
                  style={{ clipPath: 'polygon(0 0, 100% 0, 96% 100%, 0 100%)' }}
                >
                  <Settings2 size={14} />
                  Voir nos modèles
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 text-slate-500 hover:text-white text-[11px] font-bold uppercase tracking-widest py-3.5 transition-colors duration-200 group"
                >
                  Demander un devis
                  <ArrowRight size={13} className="transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 2 : CATALOGUE ET OFFRE DE MODÈLES DISPONIBLES ── */}
      <section id="modeles" ref={modelsRef} className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6">

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14">
            <SectionHeader
              tag="Gamme bungalows"
              title="Nos"
              accent="modèles"
              sub="Trois gammes pour répondre à tous les besoins, toutes les surfaces, tous les budgets. Chaque modèle est personnalisable."
              inView={modelsIn}
            />
            <Link
              to="/contact"
              className={`shrink-0 inline-flex items-center gap-2 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500 hover:text-slate-950 text-[10px] font-bold uppercase tracking-widest px-6 py-3.5 transition-all duration-200 ${modelsIn ? 'opacity-100' : 'opacity-0'}`}
            >
              Devis personnalisé <ArrowRight size={12} />
            </Link>
          </div>

          {/* Grille des cartes modèles de bungalows */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#1e2d47]">
            {bungalowsModels.map((model, i) => (
              <div
                key={i}
                className={`group relative bg-[#060b16] hover:bg-[#0a1220] overflow-hidden transition-all duration-300 cursor-pointer ${modelsIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                style={{ transitionDelay: `${i * 120}ms` }}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
              >
                {/* Indicateur visuel "Best-seller" */}
                {model.tag === 'Best-seller' && (
                  <div className="absolute top-4 left-4 z-10 bg-amber-500 text-slate-950 text-[9px] font-black uppercase tracking-widest px-2.5 py-1">
                    ★ Best-seller
                  </div>
                )}

                {/* Arrière-plan visuel avec effet de zoom au survol */}
                <div className="relative h-52 overflow-hidden">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700"
                    style={{
                      backgroundImage: `url('${model.img}')`,
                      transform: hovered === i ? 'scale(1.07)' : 'scale(1.01)',
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#060b16] via-[#060b16]/30 to-transparent" />

                  {/* Numéro de série / Identifiant */}
                  <span className="absolute top-4 right-4 font-mono text-[10px] text-slate-600 bg-[#060b16]/80 border border-[#1e2d47] px-2 py-0.5">
                    {model.id}
                  </span>

                  {/* Étiquette / Tag de gamme */}
                  <div className="absolute bottom-4 left-4 flex items-center gap-3">
                    <span className={`text-[9px] font-bold uppercase tracking-[0.2em] px-2.5 py-1 border ${model.color === 'emerald' ? 'text-emerald-400 border-emerald-400/30 bg-emerald-400/10' : 'text-amber-500 border-amber-500/30 bg-amber-500/10'}`}>
                      {model.tag}
                    </span>
                  </div>
                </div>

                {/* Spécifications et caractéristiques de l'élément */}
                <div className="p-6 md:p-7">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <h3
                      className="text-white font-black uppercase leading-tight"
                      style={{ fontFamily: "'Oswald', sans-serif", fontSize: 'clamp(1.2rem, 2vw, 1.5rem)' }}
                    >
                      {model.name}
                    </h3>
                    <div className="text-right shrink-0">
                      <div className={`text-sm font-black ${model.color === 'emerald' ? 'text-emerald-400' : 'text-amber-500'}`}>
                        {model.price}
                      </div>
                    </div>
                  </div>

                  {/* Caractéristiques (Superficie & Nombre de pièces) */}
                  <div className="flex gap-4 mb-4">
                    <span className="flex items-center gap-1.5 text-[11px] text-slate-600">
                      <Maximize size={12} className="text-slate-700" /> {model.size}
                    </span>
                    <span className="flex items-center gap-1.5 text-[11px] text-slate-600">
                      <Layers size={12} className="text-slate-700" /> {model.rooms}
                    </span>
                  </div>

                  <p className="text-slate-600 text-[12px] leading-relaxed mb-5 group-hover:text-slate-400 transition-colors duration-200">
                    {model.desc}
                  </p>

                  {/* Liste des équipements structurels inclus */}
                  <ul className="space-y-2 mb-6 border-t border-[#1e2d47] pt-5">
                    {model.features.map((f, fi) => (
                      <li key={fi} className="flex items-center gap-2.5 text-[11px] text-slate-600 group-hover:text-slate-500 transition-colors">
                        <CheckCircle2 size={12} className={model.color === 'emerald' ? 'text-emerald-700 shrink-0' : 'text-amber-700 shrink-0'} />
                        {f}
                      </li>
                    ))}
                  </ul>

                  {/* Lien de requête devis associé */}
                  <Link
                    to="/contact"
                    className={`w-full inline-flex items-center justify-center gap-2 text-[10px] font-bold uppercase tracking-widest py-3.5 border transition-all duration-200 ${
                      model.color === 'emerald'
                        ? 'border-emerald-500/30 text-emerald-400 hover:bg-emerald-500 hover:text-slate-950 hover:border-emerald-500'
                        : 'border-amber-500/30 text-amber-500 hover:bg-amber-500 hover:text-slate-950 hover:border-amber-500'
                    }`}
                  >
                    Demander un devis <ArrowRight size={12} />
                  </Link>
                </div>

                {/* Ligne décorative animée en bordure basse */}
                <div
                  className={`absolute bottom-0 left-0 h-[2px] transition-all duration-500 ${model.color === 'emerald' ? 'bg-emerald-500' : 'bg-amber-500'}`}
                  style={{ width: hovered === i ? '100%' : '0%' }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 3 : LE PROCESSUS MÉTHODOLOGIQUE DE PROJET ── */}
      <section ref={processRef} className="py-20 md:py-24 bg-[#060b16]">
        <div className="max-w-7xl mx-auto px-6">

          <div className="mb-14">
            <SectionHeader
              tag="Comment ça marche"
              title="Notre"
              accent="processus"
              sub="De la première idée à la remise des clés, nous gérons chaque étape pour vous."
              inView={processIn}
            />
          </div>

          {/* Chronologie / Étapes de traitement */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-[#1e2d47]">
            {processSteps.map((step, i) => (
              <div
                key={i}
                className={`group relative bg-[#060b16] hover:bg-[#0a1220] p-8 overflow-hidden transition-all duration-300 ${processIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-emerald-500 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />

                {/* Trait d'union reliant les blocs d'étapes (Desktop) */}
                {i < processSteps.length - 1 && (
                  <div className="absolute top-10 right-0 w-px h-6 bg-[#1e2d47] hidden lg:block" />
                )}

                <span
                  className="block font-mono text-[42px] font-black leading-none mb-4 select-none"
                  style={{ color: 'rgba(52,211,153,0.08)', fontFamily: "'Oswald', sans-serif" }}
                >
                  {step.num}
                </span>
                <h3
                  className="text-white font-black uppercase text-[15px] mb-3"
                  style={{ fontFamily: "'Oswald', sans-serif", letterSpacing: '0.06em' }}
                >
                  {step.title}
                </h3>
                <p className="text-slate-600 text-[12px] leading-relaxed group-hover:text-slate-400 transition-colors duration-200">
                  {step.desc}
                </p>
                <div className="mt-5 w-6 h-[2px] bg-emerald-500/30 group-hover:bg-emerald-500 group-hover:w-10 transition-all duration-300" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 4 : VITRINE DES RÉALISATIONS EFFECTUÉES ── */}
      <section ref={realRef} className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6">

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14">
            <SectionHeader
              tag="Nos réalisations"
              title="Bungalows"
              accent="livrés"
              sub="Quelques projets récents réalisés pour nos clients particuliers et professionnels."
              inView={realIn}
            />
          </div>

          {/* Galerie d'images des chantiers achevés */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {realisations.map((r, i) => (
              <div
                key={i}
                className={`group relative h-72 overflow-hidden cursor-pointer transition-all duration-700 ${realIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-[1.07]"
                  style={{ backgroundImage: `url('${r.img}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080d1a] via-[#080d1a]/40 to-transparent" />
                <div className="absolute inset-0 bg-emerald-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="absolute top-4 left-4">
                  <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-emerald-400 border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1">
                    {r.tag}
                  </span>
                </div>

                {/* Données de localisation et descriptif projet */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="flex items-center gap-2 mb-1.5">
                    <MapPin size={11} className="text-emerald-400" />
                    <span className="text-[10px] text-slate-500">{r.location}</span>
                  </div>
                  <h3
                    className="text-white font-black uppercase leading-tight mb-2"
                    style={{ fontFamily: "'Oswald', sans-serif", fontSize: '1.2rem' }}
                  >
                    {r.title}
                  </h3>
                  <p className="text-slate-500 text-[11px] leading-relaxed max-h-0 overflow-hidden group-hover:max-h-16 transition-all duration-300">
                    {r.desc}
                  </p>
                </div>

                <div className="absolute bottom-0 left-0 h-[2px] bg-emerald-500 w-0 group-hover:w-full transition-all duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 5 : APPEL À L'ACTION DE FIN DE PAGE (CTA FOOTER) ── */}
      <section className="bg-[#060b16] py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="w-8 h-[2px] bg-emerald-500" />
            <span className="text-emerald-400 text-[10px] font-bold tracking-[0.25em] uppercase">Votre projet</span>
            <div className="w-8 h-[2px] bg-emerald-500" />
          </div>
          <h2
            className="font-black uppercase leading-[0.92] mb-5 text-white"
            style={{ fontFamily: "'Oswald', sans-serif", fontSize: 'clamp(2rem, 4vw, 3rem)' }}
          >
            Prêt à lancer votre bungalow ?
          </h2>
          <p className="text-slate-500 text-sm mb-8 max-w-md mx-auto">
            Devis gratuit sous 48h. Un interlocuteur unique, de la conception à la livraison.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-[12px] tracking-[0.18em] uppercase px-8 py-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(52,211,153,0.3)]"
              style={{ clipPath: 'polygon(0 0, 100% 0, 96% 100%, 0 100%)' }}
            >
              Demander un devis gratuit <ArrowRight size={14} />
            </Link>
            <a
              href="tel:+33123456789"
              className="inline-flex items-center gap-2 text-slate-500 hover:text-white text-[11px] font-bold uppercase tracking-widest transition-colors duration-200"
            >
              Ou appelez-nous directement
            </a>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Bungalows;