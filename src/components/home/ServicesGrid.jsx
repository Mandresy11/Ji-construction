import { Building2, PaintBucket, HardHat, ShieldCheck, ArrowUpRight, Factory, ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useRef, useState, useCallback } from 'react';

const services = [
  {
    title: "Gros Œuvre & Structure",
    desc: "Terrassement, fondations et élévation de structures robustes en béton armé ou charpente métallique, livrés dans les règles de l'art.",
    icon: <Building2 size={20} />,
    num: "01",
    img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1200",
    tag: "Construction",
  },
  {
    title: "Rénovation & Second Œuvre",
    desc: "Modernisation de bâtiments, plâtrerie, isolation et finitions soignées pour professionnels et particuliers exigeants.",
    icon: <PaintBucket size={20} />,
    num: "02",
    img: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=1200",
    tag: "Rénovation",
  },
  {
    title: "Génie Civil & Réseaux",
    desc: "Gestion d'infrastructures complexes, travaux de voirie, réseaux VRD et aménagements techniques extérieurs.",
    icon: <HardHat size={20} />,
    num: "03",
    img: "https://images.unsplash.com/photo-1581093588401-fbb62a02f120?q=80&w=1200",
    tag: "Infrastructures",
  },
  {
    title: "Suivi & Garantie Décennale",
    desc: "Un accompagnement de A à Z avec des projets entièrement sécurisés et conformes aux normes en vigueur.",
    icon: <ShieldCheck size={20} />,
    num: "04",
    img: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1200",
    tag: "Garantie",
  },
];

const stats = [
  { value: "+200", label: "Projets réalisés", sub: "Chantiers livrés depuis 2010, BTP et bungalows confondus" },
  { value: "10 ans", label: "Garantie décennale", sub: "Chaque ouvrage couvert dès la réception des travaux" },
  { value: "98%", label: "Clients satisfaits", sub: "Sur 200+ avis collectés auprès de nos clients directs" },
  { value: "15 ans", label: "D'expérience terrain", sub: "Fondée en 2010, JI Construction opère partout en France" },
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

const ServicesGrid = () => {
  const [sectionRef, inView] = useInView();
  const [active, setActive] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const dragStartX = useRef(null);
  const total = services.length;

  const go = useCallback((dir) => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setActive(i => (i + dir + total) % total);
    setTimeout(() => setIsTransitioning(false), 500);
  }, [isTransitioning, total]);

  // Navigation aux flèches du clavier
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowLeft') go(-1);
      if (e.key === 'ArrowRight') go(1);
    };
    window.addEventListener('keydown', onKey);
    
    // Clean up de l'event listener
    return () => window.removeEventListener('keydown', onKey);
  }, [go]);

  const getSlideStyle = (index) => {
    const diff = ((index - active) % total + total) % total;
    const normalised = diff > total / 2 ? diff - total : diff;
    // On masque les cartes éloignées pour n'afficher que la carte centrale et ses deux voisines directes
    const abs = Math.abs(normalised);
    if (abs > 1) return { display: 'none' }; 

    const isCenter = normalised === 0;
    const isRight = normalised === 1;
    const isLeft = normalised === -1;

    return {
      position: 'absolute',
      top: 0,
      bottom: 0,
      transition: 'all 0.55s cubic-bezier(.4,0,.2,1)',
      cursor: isCenter ? 'default' : 'pointer',
      zIndex: isCenter ? 10 : 5,
      // Tailles relatives (focus vs arrière-plan)
      width: isCenter ? '58%' : '22%',
      // Alingement horizontal des slides
      left: isCenter ? '21%' : isLeft ? '0%' : 'auto',
      right: isRight ? '0%' : 'auto',
      // Effet Coverflow 3D (mise en retrait et assombrissement des côtés)
      filter: isCenter ? 'none' : 'brightness(0.4)',
      transform: isCenter ? 'scale(1)' : isLeft ? 'scale(0.95)' : 'scale(0.95)',
    };
  };

  return (
    <section ref={sectionRef} className="bg-[#0a0f1e] py-16 md:py-24 overflow-hidden">

      {/* En-tête de la section */}
      <div className="max-w-7xl mx-auto px-6 mb-12 md:mb-16">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <div className={`flex items-center gap-3 mb-5 transition-all duration-700 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-6'}`}>
              <Factory size={13} className="text-amber-500" />
              <span className="text-amber-500 text-[10px] font-bold tracking-[0.25em] uppercase">Notre savoir-faire</span>
            </div>
            <h2
              className={`font-black uppercase leading-[0.92] transition-all duration-700 delay-100 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ fontFamily: "'Oswald', sans-serif", fontSize: 'clamp(2.4rem, 5vw, 4rem)' }}
            >
              <span className="text-white">L'excellence du</span>{' '}
              <span className="text-amber-500">BTP</span>
              <br />
              <span className="text-white">dans sa globalité</span>
            </h2>
          </div>
          <p className={`text-slate-500 text-sm leading-relaxed max-w-xs transition-all duration-700 delay-200 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            De la préparation du terrain jusqu'aux finitions, JI Construction garantit des ouvrages durables et de haute quality technique.
          </p>
        </div>
      </div>

      {/* Zone principale du carrousel tactile */}
      <div
        className={`relative transition-all duration-700 delay-300 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        style={{ height: 'clamp(320px, 50vw, 580px)' }}
        onMouseDown={e => { dragStartX.current = e.clientX; }}
        onMouseUp={e => {
          if (dragStartX.current === null) return;
          const delta = e.clientX - dragStartX.current;
          if (Math.abs(delta) > 40) go(delta < 0 ? 1 : -1);
          dragStartX.current = null;
        }}
        onTouchStart={e => { dragStartX.current = e.touches[0].clientX; }}
        onTouchEnd={e => {
          if (dragStartX.current === null) return;
          const delta = e.changedTouches[0].clientX - dragStartX.current;
          if (Math.abs(delta) > 40) go(delta < 0 ? 1 : -1);
          dragStartX.current = null;
        }}
      >
        {services.map((service, index) => {
          const style = getSlideStyle(index);
          if (style.display === 'none') return null;
          const isCenter = ((index - active) % total + total) % total === 0;

          return (
            <div
              key={index}
              style={style}
              onClick={() => !isCenter && go(((index - active) % total + total) % total === 1 ? 1 : -1)}
              aria-label={isCenter ? undefined : `Voir ${service.title}`}
            >
              {/* Image de fond du slide */}
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url('${service.img}')` }}
              />

              {/* Overlay en dégradé pour garantir la lisibilité du texte blanc */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#06090f] via-[#06090f]/40 to-transparent" />

              {/* Filtre ambre très discret pour réchauffer la carte active au premier plan */}
              {isCenter && (
                <div className="absolute inset-0 bg-amber-500/5" />
              )}

              {/* Contenu détaillé : affiché uniquement sur la carte centrale */}
              {isCenter && (
                <div className="absolute bottom-0 left-0 right-0 p-8 md:p-10">
                  {/* Ligne Meta : Numéro + Badge de catégorie */}
                  <div className="flex items-center gap-4 mb-4">
                    <span className="font-mono text-[10px] text-slate-600 tracking-widest">{service.num}</span>
                    <span className="text-amber-500 text-[9px] font-bold tracking-[0.25em] uppercase bg-amber-500/10 border border-amber-500/20 px-2.5 py-1">
                      {service.tag}
                    </span>
                  </div>

                  {/* Bloc Titre : Icône + Libellé du service */}
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-11 h-11 flex items-center justify-center bg-amber-500 text-slate-950 shrink-0">
                      {service.icon}
                    </div>
                    <h3
                      className="text-white font-black uppercase leading-tight"
                      style={{ fontFamily: "'Oswald', sans-serif", fontSize: 'clamp(1.3rem, 2.5vw, 1.9rem)' }}
                    >
                      {service.title}
                    </h3>
                  </div>

                  {/* Description courte */}
                  <p className="text-slate-400 text-[13px] leading-relaxed max-w-lg mb-5">
                    {service.desc}
                  </p>

                  {/* Lien d'action (CTA) */}
                  <button className="inline-flex items-center gap-2 text-amber-500 text-[11px] font-bold tracking-widest uppercase border-b border-amber-500/40 pb-0.5 hover:border-amber-500 transition-colors duration-200">
                    En savoir plus
                    <ArrowUpRight size={13} />
                  </button>
                </div>
              )}

              {/* Mode minimaliste : affiché uniquement pour les cartes en retrait sur les côtés */}
              {!isCenter && (
                <div className="absolute bottom-0 left-0 right-0 p-5 md:p-7">
                  <span className="font-mono text-[10px] text-slate-700 tracking-widest block mb-2">{service.num}</span>
                  <h3
                    className="text-slate-400 font-black uppercase leading-tight text-sm"
                    style={{ fontFamily: "'Oswald', sans-serif" }}
                  >
                    {service.title}
                  </h3>
                </div>
              )}

              {/* Bordure d'accent ambre à la base de la carte active */}
              {isCenter && (
                <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-amber-500" />
              )}
            </div>
          );
        })}

        {/* Flèches physiques de navigation */}
        <button
          onClick={() => go(-1)}
          className="absolute left-[calc(22%-2.5rem)] top-1/2 -translate-y-1/2 z-20 w-11 h-11 flex items-center justify-center bg-[#0a0f1e]/80 border border-[#1e2d47] text-slate-400 hover:border-amber-500 hover:text-amber-500 transition-all duration-200 backdrop-blur-sm"
          aria-label="Précédent"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          onClick={() => go(1)}
          className="absolute right-[calc(22%-2.5rem)] top-1/2 -translate-y-1/2 z-20 w-11 h-11 flex items-center justify-center bg-[#0a0f1e]/80 border border-[#1e2d47] text-slate-400 hover:border-amber-500 hover:text-amber-500 transition-all duration-200 backdrop-blur-sm"
          aria-label="Suivant"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      {/* Points de repère (Pagination du bas) */}
      <div className="flex items-center justify-center gap-2.5 mt-7">
        {services.map((_, i) => (
          <button
            key={i}
            onClick={() => { if (!isTransitioning) { setIsTransitioning(true); setActive(i); setTimeout(() => setIsTransitioning(false), 500); } }}
            className="transition-all duration-300"
            style={{
              width: active === i ? 28 : 8,
              height: 3,
              background: active === i ? '#f59e0b' : '#1e2d47',
              border: 'none',
              cursor: 'pointer',
              padding: 0,
            }}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Grille des indicateurs et chiffres clés */}
      <div className="max-w-7xl mx-auto px-6 mt-14 md:mt-16">
        <div className={`grid grid-cols-2 md:grid-cols-4 gap-px bg-[#1e2d47] transition-all duration-700 delay-500 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          {stats.map((stat, i) => (
            <div key={i} className="group bg-[#0a0f1e] hover:bg-[#0d1526] px-6 py-7 text-center transition-colors duration-200 relative overflow-hidden">
              {/* Ligne d'accent supérieure révélée en smooth scale au survol */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-amber-500 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
              <div className="text-2xl md:text-3xl font-black text-amber-500" style={{ fontFamily: "'Oswald', sans-serif" }}>
                {stat.value}
              </div>
              <div className="text-[10px] text-slate-500 mt-1.5 uppercase tracking-widest font-bold">{stat.label}</div>
              {/* Le sous-texte explicatif est caché par défaut et se déploie verticalement au survol de la tuile */}
              <p className="text-[10px] text-slate-700 mt-2 leading-relaxed max-h-0 overflow-hidden group-hover:max-h-20 transition-all duration-300 ease-in-out">
                {stat.sub}
              </p>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
};

export default ServicesGrid;