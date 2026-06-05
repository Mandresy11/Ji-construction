import { CheckCircle2, Settings2, ArrowRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

const points = [
  "Structure bois ou métallique haute résistance",
  "Isolation thermique et acoustique renforcée",
  "Livraison et installation clé en main sur site",
  "Designs modernes, minimalistes et éco-responsables",
];

function useInView(threshold = 0.08) {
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

const BungalowFeature = () => {
  const [sectionRef, inView] = useInView(0.06);

  return (
    <section ref={sectionRef} className="bg-[#080d1a] overflow-hidden">
      <div className="flex flex-col lg:flex-row min-h-[90vh]">

        {/* Bloc Média (Gauche) : Image immersive en Split-Screen */}
        <div
          className={`relative lg:w-[55%] shrink-0 overflow-hidden transition-all duration-1000 ${inView ? 'opacity-100' : 'opacity-0'}`}
          style={{ minHeight: '50vw', maxHeight: '90vh' }}
        >
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200"
            alt="Bungalow haut de gamme"
            loading="lazy"
            className="w-full h-full object-cover"
            style={{
              transform: inView ? 'scale(1.02)' : 'scale(1.07)',
              transition: 'transform 1.4s cubic-bezier(.4,0,.2,1)',
            }}
          />

          {/* Overlays de fondu (Desktop vs Mobile) pour fondre l'image dans l'arrière-plan global */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#080d1a]/80 hidden lg:block" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080d1a] via-transparent to-transparent lg:hidden" />

          {/* Badge flottant réassurance (Sécurisé avec bottom-20 anti-overlap footer) */}
          <div
            className={`absolute left-6 lg:left-10 bg-[#080d1a]/90 border border-[#1e2d47] backdrop-blur-sm px-5 py-3.5 flex items-center gap-3 transition-all duration-700 delay-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
            style={{ bottom: '5rem' }}
          >
            <div className="w-2 h-2 bg-emerald-500 rounded-full shrink-0 animate-pulse" />
            <div>
              <div
                className="text-[11px] font-bold text-slate-200 uppercase tracking-widest"
                style={{ fontFamily: "'Oswald', sans-serif" }}
              >
                Clé en main
              </div>
              <div className="text-[10px] text-slate-600 mt-0.5">Livraison & installation sur site</div>
            </div>
          </div>

          {/* Tag de légitimité de l'entreprise */}
          <span className="absolute top-5 right-5 font-mono text-[10px] text-slate-600 bg-[#080d1a]/80 border border-[#1e2d47] px-2.5 py-1">
            EST. 2010
          </span>
        </div>

        {/* Bloc Contenu (Droite) : Pitch commercial & Arguments techniques */}
        <div className="lg:flex-1 flex items-center px-6 sm:px-10 lg:px-16 xl:px-20 py-14 md:py-20 lg:py-24">
          <div className="max-w-lg w-full">

            {/* Tag de sur-titre émeraude */}
            <div className={`flex items-center gap-3 mb-6 transition-all duration-700 delay-100 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-6'}`}>
              <div className="w-6 h-[2px] bg-emerald-500" />
              <span className="text-emerald-400 text-[10px] font-bold tracking-[0.25em] uppercase">
                Concept innovant
              </span>
            </div>

            {/* Titre principal */}
            <h2
              className={`font-black uppercase leading-[0.92] mb-6 transition-all duration-700 delay-150 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{
                fontFamily: "'Oswald', sans-serif",
                fontSize: 'clamp(2.2rem, 4vw, 3.2rem)',
              }}
            >
              <span className="text-white">Conception &</span>
              <br />
              <span className="text-white">réalisation de</span>
              <br />
              <span className="text-emerald-400">Bungalows</span>
            </h2> 

            {/* Ligne d'accent décorative animée au scroll */}
            <div className={`h-[3px] bg-emerald-500 mb-7 transition-all duration-700 delay-200 ${inView ? 'w-10' : 'w-0'}`} />

            {/* Description du service */}
            <p className={`text-slate-500 text-sm leading-relaxed mb-8 transition-all duration-700 delay-300 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              Nous créons des espaces de vie ou de travail modulaires, esthétiques et durables. Que ce soit pour un projet touristique, un bureau de jardin ou une extension residential, nos bungalows s'adaptent à toutes vos envies.
            </p>

            {/* Liste à puces technique (Animation en cascade via transitionDelay) */}
            <ul className="space-y-0 mb-9 border-t border-[#1e2d47]">
              {points.map((point, i) => (
                <li
                  key={i}
                  style={{ transitionDelay: `${350 + i * 90}ms` }}
                  className={`group flex items-center gap-3.5 border-b border-[#1e2d47] py-3.5 text-[12px] sm:text-[13px] text-slate-500 hover:text-slate-200 hover:pl-1.5 transition-all duration-200 cursor-default ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`}
                >
                  <CheckCircle2 size={15} className="text-emerald-700 shrink-0 group-hover:text-emerald-400 transition-colors" />
                  {point}
                </li>
              ))}
            </ul>

            {/* Appels à l'action (Boutons CTA primaires et secondaires) */}
            <div className={`flex flex-col sm:flex-row gap-4 transition-all duration-700 delay-[730ms] ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              <Link
                to="/bungalows"
                className="inline-flex items-center gap-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-[11px] font-bold uppercase tracking-widest px-6 py-3.5 transition-all duration-200 hover:-translate-y-0.5"
                style={{ clipPath: 'polygon(0 0, 100% 0, 96% 100%, 0 100%)' }}
              >
                <Settings2 size={14} />
                Voir nos bungalows
              </Link>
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
  );
};

export default BungalowFeature;