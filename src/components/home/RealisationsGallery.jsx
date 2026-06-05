import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, MapPin } from 'lucide-react';

const projects = [
  {
    id: "01",
    category: "BTP",
    title: "Villa Moderniste",
    location: "Neuilly-sur-Seine",
    desc: "Construction complète d'une villa contemporaine R+2, structure béton armé et façade verre/acier.",
    tag: "Gros Œuvre",
    color: "amber",
    img: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?q=80&w=1200",
    size: "large",
  },
  {
    id: "02",
    category: "BUNGALOW",
    title: "Lodge Nature Pro",
    location: "Fontainebleau",
    desc: "Bungalow 45m² isolé toutes saisons pour un complexe hôtelier haut de gamme.",
    tag: "Sur-mesure",
    color: "emerald",
    img: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?q=80&w=1200",
    size: "small",
  },
  {
    id: "03",
    category: "BUNGALOW",
    title: "Studio de Jardin",
    location: "Versailles",
    desc: "Espace de télétravail 25m², finitions haut de gamme, livré clé en main en 5 jours.",
    tag: "Livraison Rapide",
    color: "emerald",
    img: "https://images.unsplash.com/photo-1549692520-acc6669e2f0c?q=80&w=1200",
    size: "small",
  },
  {
    id: "04",
    category: "BTP",
    title: "Immeuble de Bureaux",
    location: "La Défense",
    desc: "Réhabilitation complète d'un immeuble R+5, second œuvre et finitions premium.",
    tag: "Rénovation",
    color: "amber",
    img: "https://images.unsplash.com/photo-1486325212027-8081e485255e?q=80&w=1200",
    size: "small",
  },
  {
    id: "05",
    category: "BTP",
    title: "Résidence Les Arches",
    location: "Boulogne-Billancourt",
    desc: "Programme de 12 logements neufs, ossature béton, isolation RT2020, finitions personnalisées.",
    tag: "Construction Neuve",
    color: "amber",
    img: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1200",
    size: "small",
  },
  {
    id: "06",
    category: "BUNGALOW",
    title: "Suite Parentale",
    location: "Aix-en-Provence",
    desc: "Extension résidentielle 35m² intégrée au jardin, ossature bois et grandes baies vitrées.",
    tag: "Extension",
    color: "emerald",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200",
    size: "large",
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

const RealisationsGallery = () => {
  const [sectionRef, inView] = useInView(0.05);
  const [filter, setFilter] = useState('ALL');
  const [hovered, setHovered] = useState(null);

  const filters = ['ALL', 'BTP', 'BUNGALOW'];
  const filtered = filter === 'ALL' ? projects : projects.filter(p => p.category === filter);

  return (
    <section ref={sectionRef} className="bg-[#060b16] py-20 md:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        {/* En-tête de section & Zone de filtrage de la galerie */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14">
          <div>
            <div className={`flex items-center gap-3 mb-5 transition-all duration-700 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-6'}`}>
              <div className="w-6 h-[2px] bg-amber-500" />
              <span className="text-amber-500 text-[10px] font-bold tracking-[0.25em] uppercase">Nos réalisations</span>
            </div>
            <h2
              className={`font-black uppercase leading-[0.92] transition-all duration-700 delay-100 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ fontFamily: "'Oswald', sans-serif", fontSize: 'clamp(2.2rem, 4.5vw, 3.6rem)' }}
            >
              <span className="text-white">Projets qui</span><br />
              <span className="text-amber-500">parlent d'eux-mêmes</span>
            </h2>
          </div>

          {/* Boutons de filtrage (Pills) adaptatifs selon la catégorie sélectionnée */}
          <div className={`flex gap-2 transition-all duration-700 delay-200 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            {filters.map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-5 py-2.5 text-[10px] font-bold tracking-[0.2em] uppercase border transition-all duration-200 ${
                  filter === f
                    ? f === 'BUNGALOW'
                      ? 'bg-emerald-500 border-emerald-500 text-slate-950'
                      : 'bg-amber-500 border-amber-500 text-slate-950'
                    : 'border-[#1e2d47] text-slate-500 hover:border-slate-500 hover:text-slate-300'
                }`}
              >
                {f === 'ALL' ? 'Tout voir' : f}
              </button>
            ))}
          </div>
        </div>

        {/* Grille Mosaïque asymétrique (Système de spans basé sur un conteneur 12 colonnes) */}
        <div
          className={`grid grid-cols-1 md:grid-cols-12 gap-4 transition-all duration-700 delay-300 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          {filtered.map((project, i) => {
            const isLarge = project.size === 'large';
            const colSpan = isLarge ? 'md:col-span-7' : 'md:col-span-5';
            const height = isLarge ? 'h-[380px] md:h-[480px]' : 'h-[280px] md:h-[340px]';

            return (
              <div
                key={project.id}
                className={`relative overflow-hidden group cursor-pointer ${colSpan} ${height}`}
                onMouseEnter={() => setHovered(project.id)}
                onMouseLeave={() => setHovered(null)}
                style={{
                  transitionDelay: `${i * 60}ms`,
                }}
              >
                {/* Rendu Média : Image de fond gérant l'effet de zoom fluide */}
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700"
                  style={{
                    backgroundImage: `url('${project.img}')`,
                    transform: hovered === project.id ? 'scale(1.08)' : 'scale(1.01)',
                  }}
                />

                {/* Overlays de contraste : Dégradé sombre pour lisibilité du texte + Teinte de couleur contextuelle au hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#060b16] via-[#060b16]/50 to-transparent" />
                <div
                  className={`absolute inset-0 transition-opacity duration-500 ${project.color === 'amber' ? 'bg-amber-500/10' : 'bg-emerald-500/10'}`}
                  style={{ opacity: hovered === project.id ? 1 : 0 }}
                />

                {/* Top bar de la carte : Index ID et Badge technique contextuel */}
                <div className="absolute top-0 left-0 right-0 flex items-center justify-between p-4 md:p-5">
                  <span className={`text-[9px] font-bold tracking-[0.25em] uppercase px-2.5 py-1 border ${
                    project.color === 'amber'
                      ? 'text-amber-500 border-amber-500/30 bg-amber-500/10'
                      : 'text-emerald-400 border-emerald-400/30 bg-emerald-400/10'
                  }`}>
                    {project.tag}
                  </span>
                  <span className="font-mono text-[10px] text-slate-600 bg-[#060b16]/80 px-2 py-0.5">
                    {project.id}
                  </span>
                </div>

                {/* Contenu textuel inférieur : Révélation de la description et du lien d'ancrage au survol */}
                <div className="absolute bottom-0 left-0 right-0 p-5 md:p-7">
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin size={11} className={project.color === 'amber' ? 'text-amber-500' : 'text-emerald-400'} />
                    <span className="text-[10px] text-slate-500 tracking-wider">{project.location}</span>
                  </div>
                  <h3
                    className="text-white font-black uppercase leading-tight mb-2"
                    style={{ fontFamily: "'Oswald', sans-serif", fontSize: 'clamp(1.1rem, 2vw, 1.5rem)' }}
                  >
                    {project.title}
                  </h3>
                  
                  {/* Bloc de description dynamique (Contrôle fluide du maxHeight et de l'opacité) */}
                  <p
                    className="text-slate-500 text-[12px] leading-relaxed max-w-xs transition-all duration-300"
                    style={{
                      maxHeight: hovered === project.id ? '60px' : '0px',
                      opacity: hovered === project.id ? 1 : 0,
                      overflow: 'hidden',
                    }}
                  >
                    {project.desc}
                  </p>

                  {/* Bouton CTA d'exploration interne dévoilé au hover */}
                  <div
                    className={`mt-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest transition-all duration-300 ${project.color === 'amber' ? 'text-amber-500' : 'text-emerald-400'}`}
                    style={{
                      opacity: hovered === project.id ? 1 : 0,
                      transform: hovered === project.id ? 'translateY(0)' : 'translateY(6px)',
                    }}
                  >
                    Voir le projet
                    <ArrowUpRight size={12} />
                  </div>
                </div>

                {/* Ligne d'accent décorative inférieure animée sur l'axe X */}
                <div
                  className={`absolute bottom-0 left-0 h-[3px] transition-all duration-500 ${project.color === 'amber' ? 'bg-amber-500' : 'bg-emerald-400'}`}
                  style={{ width: hovered === project.id ? '100%' : '0%' }}
                />
              </div>
            );
          })}
        </div>

        {/* Bouton CTA global en pied de section */}
        <div className={`flex justify-center mt-12 transition-all duration-700 delay-500 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <button
            className="inline-flex items-center gap-3 border border-[#1e2d47] text-slate-500 hover:border-amber-500 hover:text-amber-500 text-[11px] font-bold uppercase tracking-widest px-8 py-4 transition-all duration-200 group"
          >
            Voir toutes nos réalisations
            <ArrowUpRight size={14} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default RealisationsGallery;