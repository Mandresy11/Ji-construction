import { useEffect, useRef, useState } from 'react';
import { Building2, HardHat, Hammer, BrickWall, Wrench, ShieldCheck, ArrowRight, MapPin, CheckCircle2, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';

/* ─────────────────────────────────────────
    DONNÉES (PRESTATIONS & RÉALISATIONS)
───────────────────────────────────────── */
const prestations = [
  {
    id: "01",
    iconKey: "building",
    title: "Gros Œuvre & Fondations",
    tag: "Construction",
    desc: "Terrassement, coulage de dalles en béton armé, élévation des murs et structures porteuses. Chaque chantier est soumis à des contrôles stricts pour garantir la décennale.",
    details: ["Terrassement & VRD", "Fondations et dallage béton armé", "Élévation murs porteurs", "Charpente métallique ou bois", "Contrôle qualité systématique"],
    img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1200",
  },
  {
    id: "02",
    iconKey: "hammer",
    title: "Charpente & Couverture",
    tag: "Structure",
    desc: "Conception et pose de charpentes traditionnelles ou industrielles. Étanchéité complète, isolation toiture et mise en conformité avec les normes en vigueur.",
    details: ["Charpente traditionnelle & fermette", "Toiture tuiles, ardoise, bac acier", "Étanchéité & isolation combles", "Zinguerie et évacuations EP", "Réfection complète ou partielle"],
    img: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1200",
  },
  {
    id: "03",
    iconKey: "brick",
    title: "Rénovation & Maçonnerie",
    tag: "Rénovation",
    desc: "Ouverture de murs porteurs (pose d'IPN), extension de maison, ravalement de façade et modernisation complète d'intérieurs anciens.",
    details: ["Ouverture murs porteurs & IPN", "Extension & surélévation", "Ravalement et isolation ITE", "Reprise en sous-œuvre", "Traitement fissures & humidité"],
    img: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=1200",
  },
  {
    id: "04",
    iconKey: "wrench",
    title: "Second Œuvre & Finitions",
    tag: "Finitions",
    desc: "Isolation thermique, plâtrerie, peinture, carrelage et parquets. Un rendu clé en main irréprochable, du sol au plafond.",
    details: ["Isolation thermique & phonique", "Plâtrerie / Placo / Enduits", "Peinture intérieure & extérieure", "Pose carrelage & parquet", "Menuiseries intérieures"],
    img: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?q=80&w=1200",
  },
  {
    id: "05",
    iconKey: "hardhat",
    title: "Génie Civil & Réseaux",
    tag: "Infrastructures",
    desc: "Gestion d'infrastructures complexes, travaux de voirie, réseaux VRD et aménagements techniques extérieurs pour professionnels et collectivités.",
    details: ["Voirie & aménagements extérieurs", "Réseaux VRD (eau, électricité, gaz)", "Assainissement & drainage", "Ouvrages d'art & soutènement", "Parkings & plateformes"],
    img: "https://images.unsplash.com/photo-1581093588401-fbb62a02f120?q=80&w=1200",
  },
  {
    id: "06",
    iconKey: "shield",
    title: "Suivi & Garantie Décennale",
    tag: "Garantie",
    desc: "Un accompagnement complet de A à Z avec des projets entièrement sécurisés, conformes aux normes et couverts 10 ans après réception.",
    details: ["Assurance décennale incluse", "RC Pro et garantie de parfait achèvement", "Suivi de chantier hebdomadaire", "DOE et réception contradictoire", "SAV réactif post-livraison"],
    img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1200",
  },
];

const realisations = [
  {
    title: "Villa Moderniste",
    location: "Neuilly-sur-Seine",
    tag: "Gros Œuvre",
    img: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?q=80&w=800",
    desc: "Construction R+2, structure béton armé et façade verre/acier.",
  },
  {
    title: "Immeuble de Bureaux",
    location: "La Défense",
    tag: "Rénovation",
    img: "https://images.unsplash.com/photo-1486325212027-8081e485255e?q=80&w=800",
    desc: "Réhabilitation complète R+5, second œuvre et finitions premium.",
  },
  {
    title: "Résidence Les Arches",
    location: "Boulogne-Billancourt",
    tag: "Construction Neuve",
    img: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=800",
    desc: "12 logements neufs, ossature béton, finitions personnalisées.",
  },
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
    COMPOSANT PRINCIPAL : PRESTATIONS
───────────────────────────────────────── */
const Prestations = () => {
  // Initialisation des déclencheurs de visibilité au défilement (Scroll Animations)
  const [heroRef, heroIn] = useInView(0.05);
  const [prestRef, prestIn] = useInView(0.04);
  const [realRef, realIn] = useInView(0.05);
  const [ctaRef, ctaIn] = useInView(0.05);
  
  const [activeCard, setActiveCard] = useState(null);

  // Sélecteur dynamique d'icônes Lucide
  const getIcon = (key) => {
    const props = { size: 22 };
    switch (key) {
      case 'building': return <Building2 {...props} />;
      case 'hammer':   return <Hammer {...props} />;
      case 'brick':    return <BrickWall {...props} />;
      case 'wrench':   return <Wrench {...props} />;
      case 'hardhat':  return <HardHat {...props} />;
      case 'shield':   return <ShieldCheck {...props} />;
      default:         return <Building2 {...props} />;
    }
  };

  return (
    <div className="bg-[#111111]">

      {/* ── SECTION 1 : VUE BANNIÈRE / HERO DE PRÉSENTATION ── */}
      <section
        ref={heroRef}
        className="relative overflow-hidden"
        style={{ minHeight: '52vh' }}
      >
        {/* Arrière-plan visuel avec effet de zoom au défilement */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1600')",
            transform: heroIn ? 'scale(1.03)' : 'scale(1.08)',
            transition: 'transform 1.6s cubic-bezier(.4,0,.2,1)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#111111] via-[#111111]/80 to-[#111111]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent" />

        {/* Revêtement teinté ambre subtil */}
        <div className="absolute inset-0 bg-amber-500/5" />

        <div className="relative max-w-7xl mx-auto px-6 py-24 md:py-32 flex flex-col justify-center" style={{ minHeight: '52vh' }}>

          {/* Sur-titre d'en-tête */}
          <div
            className={`flex items-center gap-3 mb-6 transition-all duration-700 ${heroIn ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}
          >
            <div className="w-6 h-[2px] bg-amber-500" />
            <span className="text-amber-500 text-[10px] font-bold tracking-[0.25em] uppercase">Notre savoir-faire BTP</span>
          </div>

          {/* Titre principal */}
          <h1
            className={`font-black uppercase leading-[0.88] mb-6 transition-all duration-700 delay-100 ${heroIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
            style={{ fontFamily: "'Oswald', sans-serif", fontSize: 'clamp(2.8rem, 6vw, 5rem)' }}
          >
            <span className="text-white">Nos prestations</span><br />
            <span className="text-amber-500">BTP</span>
          </h1>

          {/* Ligne d'accentuation */}
          <div
            className={`h-[3px] bg-amber-500 mb-6 transition-all duration-700 delay-200 ${heroIn ? 'w-12' : 'w-0'}`}
          />

          <p
            className={`text-slate-400 text-sm leading-relaxed max-w-lg mb-10 transition-all duration-700 delay-300 ${heroIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
          >
            De la préparation du terrain jusqu'aux finitions, JI Construction garantit des ouvrages durables, conformes aux normes et couverts par notre garantie décennale.
          </p>

          {/* Ligne des compteurs / Statistiques d'impact */}
          <div
            className={`flex flex-wrap gap-8 transition-all duration-700 delay-400 ${heroIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
          >
            {[
              { val: '+200', label: 'Chantiers livrés' },
              { val: '15 ans', label: "D'expérience" },
              { val: '100%', label: 'Garantie décennale' },
            ].map((s, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-px h-8 bg-amber-500/30" />
                <div>
                  <div className="text-amber-500 font-black text-xl leading-none" style={{ fontFamily: "'Oswald', sans-serif" }}>{s.val}</div>
                  <div className="text-slate-600 text-[10px] uppercase tracking-widest mt-0.5">{s.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 2 : GRILLE COMPLÈTE DES PRESTATIONS BTP ── */}
      <section ref={prestRef} className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6">

          {/* En-tête de section */}
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14">
            <div>
              <div className={`flex items-center gap-3 mb-5 transition-all duration-700 ${prestIn ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-6'}`}>
                <div className="w-6 h-[2px] bg-amber-500" />
                <span className="text-amber-500 text-[10px] font-bold tracking-[0.25em] uppercase">Expertise complète</span>
              </div>
              <h2
                className={`font-black uppercase leading-[0.92] transition-all duration-700 delay-100 ${prestIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ fontFamily: "'Oswald', sans-serif", fontSize: 'clamp(2rem, 4vw, 3.2rem)' }}
              >
                <span className="text-white">6 domaines</span><br />
                <span className="text-amber-500">d'intervention</span>
              </h2>
            </div>
            <p className={`text-slate-500 text-sm leading-relaxed max-w-xs transition-all duration-700 delay-200 ${prestIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              Chaque prestation est assurée par nos équipes en interne, sans sous-traitance, pour un contrôle qualité total.
            </p>
          </div>

          {/* Grille de cartes (Bordures de 1px simulées via l'arrière-plan et le gap) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#222222]">
            {prestations.map((p, i) => (
              <div
                key={i}
                className={`group relative bg-[#111111] hover:bg-[#1a1a1a] overflow-hidden transition-all duration-300 cursor-pointer ${prestIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                style={{ transitionDelay: `${i * 80}ms` }}
                onMouseEnter={() => setActiveCard(i)}
                onMouseLeave={() => setActiveCard(null)}
              >
                {/* Image supérieure avec effet de survol */}
                <div className="relative h-44 overflow-hidden">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700"
                    style={{
                      backgroundImage: `url('${p.img}')`,
                      transform: activeCard === i ? 'scale(1.07)' : 'scale(1.01)',
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/30 to-transparent" />
                  <div className="absolute inset-0 bg-amber-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Étiquettes d'identification (Tag & ID de série) */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                    <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-amber-500 border border-amber-500/30 bg-amber-500/10 px-2.5 py-1">
                      {p.tag}
                    </span>
                    <span className="font-mono text-[10px] text-slate-600 bg-[#111111]/80 border border-[#2a2a2a] px-2 py-0.5">
                      {p.id}
                    </span>
                  </div>
                </div>

                {/* Contenu textuel et technique de la carte */}
                <div className="p-6 md:p-7">

                  {/* Icone + Titre du corps de métier */}
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-11 h-11 flex items-center justify-center bg-amber-500/10 text-amber-500 group-hover:bg-amber-500 group-hover:text-slate-950 transition-all duration-300 shrink-0">
                      {getIcon(p.iconKey)}
                    </div>
                    <h3
                      className="text-white font-black uppercase leading-tight pt-1"
                      style={{ fontFamily: "'Oswald', sans-serif", fontSize: 'clamp(1rem, 1.8vw, 1.25rem)' }}
                    >
                      {p.title}
                    </h3>
                  </div>

                  <p className="text-slate-600 text-[12px] leading-relaxed mb-5 group-hover:text-slate-400 transition-colors duration-200">
                    {p.desc}
                  </p>

                  {/* Liste à puces détaillée (Révélée / mise en valeur au survol) */}
                  <ul className="space-y-2 border-t border-[#2a2a2a] pt-4 mb-5">
                    {p.details.map((d, di) => (
                      <li
                        key={di}
                        className="flex items-center gap-2.5 text-[11px] text-slate-700 group-hover:text-slate-500 transition-colors"
                        style={{ transitionDelay: `${di * 30}ms` }}
                      >
                        <CheckCircle2 size={11} className="text-amber-700 shrink-0 group-hover:text-amber-500 transition-colors" />
                        {d}
                      </li>
                    ))}
                  </ul>

                  {/* Action directe : Demande d'étude */}
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-amber-500/60 hover:text-amber-500 transition-colors duration-200 group/link"
                  >
                    Demander un devis
                    <ArrowRight size={11} className="transition-transform duration-200 group-hover/link:translate-x-1" />
                  </Link>
                </div>

                {/* Ligne d'accentuation inférieure dynamique */}
                <div
                  className="absolute bottom-0 left-0 h-[2px] bg-amber-500 transition-all duration-500"
                  style={{ width: activeCard === i ? '100%' : '0%' }}
                />

                {/* Ligne d'accentuation supérieure sur toute la largeur au survol */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-amber-500 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 3 : VITRINE DES DERNIERS CHANTIERS BTP ── */}
      <section ref={realRef} className="py-20 md:py-24 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-6">

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14">
            <div>
              <div className={`flex items-center gap-3 mb-5 transition-all duration-700 ${realIn ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-6'}`}>
                <div className="w-6 h-[2px] bg-amber-500" />
                <span className="text-amber-500 text-[10px] font-bold tracking-[0.25em] uppercase">Nos réalisations BTP</span>
              </div>
              <h2
                className={`font-black uppercase leading-[0.92] transition-all duration-700 delay-100 ${realIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ fontFamily: "'Oswald', sans-serif", fontSize: 'clamp(2rem, 4vw, 3.2rem)' }}
              >
                <span className="text-white">Chantiers</span><br />
                <span className="text-amber-500">récents</span>
              </h2>
            </div>
            <p className={`text-slate-500 text-sm leading-relaxed max-w-xs transition-all duration-700 delay-200 ${realIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              Quelques projets livrés ces dernières années, sélectionnés pour leur exigence technique et leurs finitions.
            </p>
          </div>

          {/* Grille d'affichage des chantiers réalisés */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {realisations.map((r, i) => (
              <div
                key={i}
                className={`group relative h-80 overflow-hidden cursor-pointer transition-all duration-700 ${realIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-[1.07]"
                  style={{ backgroundImage: `url('${r.img}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/50 to-transparent" />
                <div className="absolute inset-0 bg-amber-500/8 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="absolute top-4 left-4">
                  <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-amber-500 border border-amber-500/30 bg-amber-500/10 px-2.5 py-1">
                    {r.tag}
                  </span>
                </div>

                {/* Métadonnées géographiques et descriptifs projets */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="flex items-center gap-2 mb-1.5">
                    <MapPin size={11} className="text-amber-500" />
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

                <div className="absolute bottom-0 left-0 h-[2px] bg-amber-500 w-0 group-hover:w-full transition-all duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 4 : APPEL À L'ACTION DE FIN DE PAGE (CTA) ── */}
      <section ref={ctaRef} className="py-16 md:py-20 bg-[#111111]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className={`flex items-center justify-center gap-3 mb-5 transition-all duration-700 ${ctaIn ? 'opacity-100' : 'opacity-0'}`}>
            <div className="w-8 h-[2px] bg-amber-500" />
            <span className="text-amber-500 text-[10px] font-bold tracking-[0.25em] uppercase">Votre projet BTP</span>
            <div className="w-8 h-[2px] bg-amber-500" />
          </div>

          <h2
            className={`font-black uppercase leading-[0.92] mb-5 text-white transition-all duration-700 delay-100 ${ctaIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            style={{ fontFamily: "'Oswald', sans-serif", fontSize: 'clamp(2rem, 4vw, 3rem)' }}
          >
            Prêt à démarrer votre chantier ?
          </h2>

          <p className={`text-slate-500 text-sm mb-8 max-w-md mx-auto transition-all duration-700 delay-200 ${ctaIn ? 'opacity-100' : 'opacity-0'}`}>
            Étude personnalisée gratuite. Devis détaillé sous 48h. Un interlocuteur unique du premier rendez-vous à la réception des travaux.
          </p>

          <div className={`flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-700 delay-300 ${ctaIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            <Link
              to="/contact"
              className="inline-flex items-center gap-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-[12px] tracking-[0.18em] uppercase px-8 py-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(245,158,11,0.3)]"
              style={{ clipPath: 'polygon(0 0, 100% 0, 96% 100%, 0 100%)' }}
            >
              <FileText size={15} />
              Demander un devis gratuit
            </Link>
            <a
              href="tel:+33123456789"
              className="inline-flex items-center gap-2 text-slate-500 hover:text-white text-[11px] font-bold uppercase tracking-widest transition-colors duration-200"
            >
              Ou appelez-nous directement
              <ArrowRight size={12} />
            </a>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Prestations;