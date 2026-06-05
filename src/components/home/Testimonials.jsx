import { useEffect, useRef, useState, useCallback } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    name: "Laurent Mercier",
    role: "Directeur Immobilier",
    company: "Groupe Arcadia",
    text: "JI Construction a livré notre immeuble de bureaux avec 2 semaines d'avance sur le planning. La qualité des finitions is irréprochable et l'équipe a su anticiper chaque contrainte technique du chantier. Je les recommande sans réserve.",
    rating: 5,
    project: "Immeuble R+5 La Défense",
    type: "BTP",
    avatar: "LM",
    color: "amber",
  },
  {
    name: "Sophie Renard",
    role: "Particulière",
    company: "Aix-en-Provence",
    text: "Notre bungalow de jardin a été installé en seulement 4 jours. C'est magnifique, parfaitement intégré au paysage. Mon mari l'a transformé en atelier, moi j'ai un coin lecture. L'équipe a été professionnelle et très à l'écoute du moindre détail.",
    rating: 5,
    project: "Studio de Jardin 25m²",
    type: "BUNGALOW",
    avatar: "SR",
    color: "emerald",
  },
  {
    name: "Marc Dupont",
    role: "Gérant",
    company: "Hôtel Les Pins",
    text: "Nous avons commandé 8 lodges premium pour notre domaine. Chaque bungalow est une réussite architecturale. Nos clients adorent. Le rapport qualité-prix est excellent et le suivi après livraison est exemplaire. Prochain projet : 4 lodges supplémentaires.",
    rating: 5,
    project: "8 Lodges Touristiques",
    type: "BUNGALOW",
    avatar: "MD",
    color: "emerald",
  },
  {
    name: "Claire Fontaine",
    role: "Architecte",
    company: "Studio CF Architecture",
    text: "J'envoie tous mes clients qui ont des projets de construction ou rénovation chez JI Construction. Leur rigueur technique correspond exactement aux exigences de mes plans. Le dialogue est fluide et les délais sont toujours respectés.",
    rating: 5,
    project: "Villa contemporaine Neuilly",
    type: "BTP",
    avatar: "CF",
    color: "amber",
  },
  {
    name: "Thomas Bernard",
    role: "Entrepreneur",
    company: "TB Consulting",
    text: "Mon bureau modulaire est devenu mon meilleur investissement. En 6 jours, j'avais un espace de travail professionnel dans mon jardin. Isolation phonique parfaite, connexion fibre, clim réversible. Exactement ce que je voulais, livré sans surprise.",
    rating: 5,
    project: "Bureau Pro 30m²",
    type: "BUNGALOW",
    avatar: "TB",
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

const Testimonials = () => {
  const [sectionRef, inView] = useInView(0.05);
  const [active, setActive] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const total = testimonials.length;
  const autoRef = useRef(null);

  {/* Contrôle du slider : Gestion de l'état de transition et calcul de l'index circulaire */}
  const go = useCallback((dir) => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setActive(i => (i + dir + total) % total);
    setTimeout(() => setIsTransitioning(false), 500);
  }, [isTransitioning, total]);

  {/* Cycle de défilement : Initialisation et nettoyage de l'intervalle automatique (5s) */}
  useEffect(() => {
    autoRef.current = setInterval(() => go(1), 5000);
    return () => clearInterval(autoRef.current);
  }, [go]);

  const current = testimonials[active];

  return (
    <section ref={sectionRef} className="bg-[#060b16] py-20 md:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        {/* En-tête de section (Titre d'appel + Métriques globales de réassurance) */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14">
          <div>
            <div className={`flex items-center gap-3 mb-5 transition-all duration-700 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-6'}`}>
              <div className="w-6 h-[2px] bg-amber-500" />
              <span className="text-amber-500 text-[10px] font-bold tracking-[0.25em] uppercase">Témoignages clients</span>
            </div>
            <h2
              className={`font-black uppercase leading-[0.92] transition-all duration-700 delay-100 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ fontFamily: "'Oswald', sans-serif", fontSize: 'clamp(2.2rem, 4.5vw, 3.6rem)' }}
            >
              <span className="text-white">Ils nous ont</span><br />
              <span className="text-amber-500">fait confiance</span>
            </h2>
          </div>

          {/* KPIs de performance : Note globale et ratio de satisfaction */}
          <div className={`flex items-center gap-4 transition-all duration-700 delay-200 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <div className="text-right">
              <div className="text-4xl font-black text-white" style={{ fontFamily: "'Oswald', sans-serif" }}>4.9</div>
              <div className="flex gap-1 justify-end mt-1">
                {[...Array(5)].map((_, i) => <Star key={i} size={12} className="fill-amber-500 text-amber-500" />)}
              </div>
              <div className="text-[10px] text-slate-600 mt-1 tracking-widest">SUR 200+ AVIS</div>
            </div>
            <div className="w-px h-14 bg-[#1e2d47]" />
            <div className="text-left">
              <div className="text-4xl font-black text-white" style={{ fontFamily: "'Oswald', sans-serif" }}>98%</div>
              <div className="text-[10px] text-slate-600 mt-2 tracking-widest uppercase">Clients<br />satisfaits</div>
            </div>
          </div>
        </div>

        {/* Zone interactive d'affichage du témoignage actif */}
        <div className={`transition-all duration-700 delay-300 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>

          {/* Carte principale avec filigrane contextuel et bordure de délimitation */}
          <div
            className="relative border border-[#1e2d47] p-8 md:p-12 lg:p-16 overflow-hidden transition-all duration-500"
            style={{ minHeight: 320 }}
          >
            {/* Filigrane décoratif : Teinte ajustée dynamiquement selon la catégorie (BTP / Bungalow) */}
            <Quote
              size={180}
              className="absolute -top-4 -right-4 opacity-[0.03] select-none pointer-events-none"
              style={{ color: current.color === 'amber' ? '#f59e0b' : '#34d399' }}
            />

            {/* Indicateur de couleur supérieur */}
            <div className={`absolute top-0 left-0 h-[3px] transition-all duration-700 ${current.color === 'amber' ? 'bg-amber-500' : 'bg-emerald-500'}`}
              style={{ width: '60px' }}
            />

            <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-8 items-start">
              
              {/* Corps du message : Note, Texte avec fondu de transition et Métadonnées de l'auteur */}
              <div>
                <div className="flex gap-1 mb-6">
                  {[...Array(current.rating)].map((_, i) => (
                    <Star key={i} size={14} className={`fill-current ${current.color === 'amber' ? 'text-amber-500' : 'text-emerald-400'}`} />
                  ))}
                </div>

                <blockquote
                  className="text-slate-300 text-base md:text-lg leading-relaxed mb-8"
                  style={{
                    opacity: isTransitioning ? 0 : 1,
                    transform: isTransitioning ? 'translateY(8px)' : 'translateY(0)',
                    transition: 'opacity 0.3s ease, transform 0.3s ease',
                  }}
                >
                  "{current.text}"
                </blockquote>

                {/* Profil de l'interlocuteur et badges de rappel du projet */}
                <div
                  className="flex items-center gap-4"
                  style={{
                    opacity: isTransitioning ? 0 : 1,
                    transition: 'opacity 0.3s ease 0.1s',
                  }}
                >
                  {/* Avatar avec initiales */}
                  <div
                    className={`w-12 h-12 flex items-center justify-center text-sm font-black ${current.color === 'amber' ? 'bg-amber-500 text-slate-950' : 'bg-emerald-500 text-slate-950'}`}
                    style={{ fontFamily: "'Oswald', sans-serif" }}
                  >
                    {current.avatar}
                  </div>
                  <div>
                    <div className="text-white font-bold text-sm" style={{ fontFamily: "'Oswald', sans-serif", letterSpacing: '0.05em' }}>
                      {current.name}
                    </div>
                    <div className="text-slate-600 text-[11px] mt-0.5">
                      {current.role} · {current.company}
                    </div>
                  </div>
                  <div className="ml-4 hidden sm:block">
                    <div className={`inline-flex items-center gap-1.5 text-[9px] font-bold tracking-[0.2em] uppercase px-3 py-1.5 border ${
                      current.color === 'amber' ? 'text-amber-500 border-amber-500/30 bg-amber-500/5' : 'text-emerald-400 border-emerald-400/30 bg-emerald-400/5'
                    }`}>
                      {current.type} · {current.project}
                    </div>
                  </div>
                </div>
              </div>

              {/* Navigation latérale : Commandes manuelles (Précédent / Suivant) et indicateur de progression linéaire */}
              <div className="flex lg:flex-col items-center gap-3">
                <button
                  onClick={() => go(-1)}
                  className="w-11 h-11 flex items-center justify-center border border-[#1e2d47] text-slate-500 hover:border-amber-500 hover:text-amber-500 transition-all duration-200"
                  aria-label="Précédent"
                >
                  <ChevronLeft size={16} />
                </button>
                <div className="flex lg:flex-col gap-1.5">
                  {testimonials.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => { if (!isTransitioning) { setIsTransitioning(true); setActive(i); setTimeout(() => setIsTransitioning(false), 500); } }}
                      className="transition-all duration-300"
                      style={{
                        width: active === i ? 3 : 3,
                        height: active === i ? 28 : 8,
                        background: active === i ? '#f59e0b' : '#1e2d47',
                        border: 'none',
                        cursor: 'pointer',
                        padding: 0,
                        }}
                    />
                  ))}
                </div>
                <button
                  onClick={() => go(1)}
                  className="w-11 h-11 flex items-center justify-center border border-[#1e2d47] text-slate-500 hover:border-amber-500 hover:text-amber-500 transition-all duration-200"
                  aria-label="Suivant"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* Grille de miniatures inférieure (Accès direct par onglet utilisateur) */}
          <div className="grid grid-cols-5 gap-1 mt-1">
            {testimonials.map((t, i) => (
              <button
                key={i}
                onClick={() => { if (!isTransitioning) { setIsTransitioning(true); setActive(i); setTimeout(() => setIsTransitioning(false), 500); } }}
                className={`p-4 text-left border transition-all duration-200 ${
                  active === i ? 'border-[#1e2d47] bg-[#0d1526]' : 'border-transparent hover:border-[#1e2d47]'
                }`}
              >
                <div className="flex items-center gap-2 mb-1.5">
                  <div
                    className={`w-6 h-6 flex items-center justify-center text-[9px] font-black shrink-0 ${
                      active === i
                        ? t.color === 'amber' ? 'bg-amber-500 text-slate-950' : 'bg-emerald-500 text-slate-950'
                        : 'bg-[#1e2d47] text-slate-500'
                    }`}
                    style={{ fontFamily: "'Oswald', sans-serif" }}
                  >
                    {t.avatar}
                  </div>
                  <span className={`text-[10px] font-bold hidden sm:block transition-colors ${active === i ? 'text-white' : 'text-slate-600'}`}>
                    {t.name.split(' ')[0]}
                  </span>
                </div>
                <div className={`text-[9px] tracking-wider hidden md:block transition-colors ${active === i ? (t.color === 'amber' ? 'text-amber-500' : 'text-emerald-400') : 'text-slate-700'}`}>
                  {t.type}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;