import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FileText, ChevronDown } from 'lucide-react';

const ROTATING_WORDS = ['Bâtir', 'Innover', 'Concevoir', 'Livrer'];
const ROTATING_SUBTITLES = ['autrement', 'pour demain', 'ensemble', 'clé en main'];

const Hero = () => {
  const [wordIndex, setWordIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [hovered, setHovered] = useState(null);
  const [mounted, setMounted] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    // Animation d'entrée au montage du composant
    const t = setTimeout(() => setMounted(true), 80);
    
    // Boucle de rotation du texte d'accroche central
    intervalRef.current = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setWordIndex(i => (i + 1) % ROTATING_WORDS.length);
        setIsAnimating(false);
      }, 380); // Durée du fade-out avant le switch du mot
    }, 2800);
    
    return () => { clearInterval(intervalRef.current); clearTimeout(t); };
  }, []);

  return (
    <section
      className="relative w-full bg-[#0a0f1e] overflow-hidden"
      style={{ height: 'calc(100vh - 70px)', minHeight: 580 }}
    >

      {/* Panels interactifs en Split-Screen */}
      <div className="absolute inset-0 flex flex-col md:flex-row">

        {/* Panel de gauche : Activités Gros Œuvre / BTP */}
        <div
          onMouseEnter={() => setHovered('btp')}
          onMouseLeave={() => setHovered(null)}
          style={{
            transition: 'flex 0.7s cubic-bezier(.4,0,.2,1)',
            flex: hovered === 'btp' ? '0 0 62%' : hovered === 'bungalow' ? '0 0 38%' : '0 0 50%',
          }}
          className="relative h-1/2 md:h-full overflow-hidden cursor-pointer"
        >
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-[1200ms]"
            style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1400')",
              transform: hovered === 'btp' ? 'scale(1.06)' : 'scale(1.01)',
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1e] via-[#0a0f1e]/60 to-[#0a0f1e]/40" />
          <div
            className="absolute inset-0 bg-amber-500/10 transition-opacity duration-500"
            style={{ opacity: hovered === 'btp' ? 1 : 0 }}
          />

          {/* Contenu bas de page */}
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 lg:p-12" style={{ paddingBottom: '2.5rem' }}>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-[2px] bg-amber-500" />
              <span className="text-amber-500 text-[10px] font-bold tracking-[0.25em] uppercase">
                Gros Œuvre & Rénovation
              </span>
            </div>
            <h2
              className="text-white font-black uppercase leading-none mb-5"
              style={{
                fontFamily: "'Oswald', sans-serif",
                fontSize: hovered === 'btp' ? 'clamp(2.5rem, 5vw, 4.5rem)' : 'clamp(2rem, 3.5vw, 3.5rem)',
                transition: 'font-size 0.5s ease',
              }}
            >
              Travaux<br />& <span className="text-amber-500">BTP</span>
            </h2>
            <Link
              to="/prestations"
              className="inline-flex items-center gap-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-[11px] tracking-widest uppercase px-6 py-3.5 transition-all duration-200"
              style={{
                clipPath: 'polygon(0 0, 100% 0, 96% 100%, 0 100%)',
                opacity: hovered === 'btp' ? 1 : 0.85,
                transform: hovered === 'btp' ? 'translateY(0)' : 'translateY(4px)',
                transition: 'opacity 0.3s, transform 0.3s',
              }}
            >
              Découvrir nos services <ArrowRight size={14} />
            </Link>
          </div>

          <div
            className="absolute top-0 right-0 w-[3px] bg-amber-500 transition-all duration-500 hidden md:block"
            style={{ height: hovered === 'btp' ? '100%' : '0%' }}
          />
        </div>

        {/* Séparateur visuel mobile */}
        <div className="block md:hidden w-full h-px bg-white/10 shrink-0 z-10" />

        {/* Panel de droite : Activités Modules / Bungalows */}
        <div
          onMouseEnter={() => setHovered('bungalow')}
          onMouseLeave={() => setHovered(null)}
          style={{
            transition: 'flex 0.7s cubic-bezier(.4,0,.2,1)',
            flex: hovered === 'bungalow' ? '0 0 62%' : hovered === 'btp' ? '0 0 38%' : '0 0 50%',
          }}
          className="relative h-1/2 md:h-full overflow-hidden cursor-pointer"
        > 
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-[1200ms]"
            style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1510798831971-661eb04b3739?q=80&w=1400')",
              transform: hovered === 'bungalow' ? 'scale(1.06)' : 'scale(1.01)',
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1e] via-[#0a0f1e]/60 to-[#0a0f1e]/40" />
          <div
            className="absolute inset-0 bg-emerald-500/10 transition-opacity duration-500"
            style={{ opacity: hovered === 'bungalow' ? 1 : 0 }}
          />

          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 lg:p-12" style={{ paddingBottom: '2.5rem' }}>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-[2px] bg-emerald-400" />
              <span className="text-emerald-400 text-[10px] font-bold tracking-[0.25em] uppercase">
                Espaces Clé en Main
              </span>
            </div>
            <h2
              className="text-white font-black uppercase leading-none mb-5"
              style={{
                fontFamily: "'Oswald', sans-serif",
                fontSize: hovered === 'bungalow' ? 'clamp(2.5rem, 5vw, 4.5rem)' : 'clamp(2rem, 3.5vw, 3.5rem)',
                transition: 'font-size 0.5s ease',
              }}
            >
              <span className="text-emerald-400">Bunga</span>lows<br />Premium
            </h2>
            <Link
              to="/bungalows"
              className="inline-flex items-center gap-3 border-2 border-emerald-400 text-emerald-400 hover:bg-emerald-400 hover:text-slate-950 font-bold text-[11px]  uppercase px-6 py-3.5 transition-all duration-200"
              style={{
                opacity: hovered === 'bungalow' ? 1 : 0.85,
                transform: hovered === 'bungalow' ? 'translateY(0)' : 'translateY(4px)',
                transition: 'opacity 0.3s, transform 0.3s',
              }}
            >
              Voir nos modèles <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>

      {/* Superposition du texte de marque central (Ancré dans le tiers supérieur pour éviter les chevauchements) */}
      <div
        className="absolute inset-0 z-20 flex flex-col items-center justify-start pointer-events-none select-none"
        style={{ paddingTop: 'clamp(4rem, 12vh, 9rem)' }}
      >
        {/* Masque radial sombre pour isoler et faire ressortir le texte par-dessus les images de fond */}
        <div
          className="absolute"
          style={{
            width: '72%',
            height: '420px',
            background: 'radial-gradient(ellipse at center, rgba(8,13,26,0.78) 0%, transparent 65%)',
            filter: 'blur(22px)',
          }}
        />

        {/* Balise d'introduction */}
        <div
          className="relative flex items-center gap-3 mb-5"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? 'translateY(0)' : 'translateY(-10px)',
            transition: 'opacity 0.6s ease, transform 0.6s ease',
          }}
        >
          <div className="w-8 h-px bg-amber-500/50" />
          <span className="text-[9px] font-bold tracking-[0.3em] uppercase text-slate-500">
            JI Construction · Est. 2010
          </span>
          <div className="w-8 h-px bg-amber-500/50" />
        </div>

        {/* Secteurs d'activité de l'entreprise */}
        <div
          className="relative text-center mb-3"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? 'translateY(0)' : 'translateY(12px)',
            transition: 'opacity 0.65s ease 0.1s, transform 0.65s ease 0.1s',
          }}
        >
          <p
            className="text-white font-black uppercase leading-tight tracking-tight"
            style={{
              fontFamily: "'Oswald', sans-serif",
              fontSize: 'clamp(1.15rem, 2.4vw, 1.75rem)',
              letterSpacing: '0.06em',
            }}
          >
            Construction générale
            <span className="text-amber-500 mx-3">·</span>
            Bungalows sur mesure
          </p>
        </div>

        {/* Grille de texte animée (Mots tournants) */}
        <div
          className="relative flex items-baseline gap-3 md:gap-5"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? 'translateY(0)' : 'translateY(16px)',
            transition: 'opacity 0.7s ease 0.18s, transform 0.7s ease 0.18s',
          }}
        >
          <span
            className="font-black uppercase tracking-tighter text-white"
            style={{
              fontFamily: "'Oswald', sans-serif",
              fontSize: 'clamp(2.8rem, 6.5vw, 5.5rem)',
              opacity: isAnimating ? 0 : 1,
              transform: isAnimating ? 'translateY(-12px)' : 'translateY(0)',
              transition: 'opacity 0.32s ease, transform 0.32s ease',
              lineHeight: 1,
            }}
          >
            {ROTATING_WORDS[wordIndex]}
          </span>
          <span
            className="font-black uppercase tracking-tighter text-amber-500"
            style={{
              fontFamily: "'Oswald', sans-serif",
              fontSize: 'clamp(2.8rem, 6.5vw, 5.5rem)',
              opacity: isAnimating ? 0 : 1,
              transform: isAnimating ? 'translateY(12px)' : 'translateY(0)',
              transition: 'opacity 0.32s ease 0.06s, transform 0.32s ease 0.06s',
              lineHeight: 1,
            }}
          >
            {ROTATING_SUBTITLES[wordIndex]}
          </span>
        </div>

        {/* Ligne de séparation décorative */}
        <div
          className="h-[2px] bg-amber-500 mt-4 mb-4"
          style={{
            width: mounted ? 56 : 0,
            transition: 'width 0.8s ease 0.4s',
          }}
        />

        {/* Liste des mots-clés secondaires */}
        <p
          className="text-slate-400 text-[11px] md:text-[12px] tracking-[0.22em] uppercase text-center mb-8"
          style={{
            opacity: mounted ? 1 : 0,
            transition: 'opacity 0.7s ease 0.5s',
          }}
        >
          BTP · Habitat modulaire · Génie Civil · Livraison clé en main
        </p>

        {/* Actions principales (Lien interactif rétabli via pointer-events-auto) */}
        <div
          className="relative flex flex-col sm:flex-row items-center gap-3 pointer-events-auto"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? 'translateY(0)' : 'translateY(14px)',
            transition: 'opacity 0.7s ease 0.6s, transform 0.7s ease 0.6s',
          }}
        >
          {/* Action principale : Demande de devis */}
          <Link
            to="/contact"
            className="group inline-flex items-center gap-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-[12px] tracking-[0.18em] uppercase px-8 py-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(245,158,11,0.35)]"
            style={{ clipPath: 'polygon(0 0, 100% 0, 96% 100%, 0 100%)' }}
          >
            <FileText size={15} className="shrink-0" />
            Demander un devis gratuit
          </Link>

          {/* Action secondaire : Redirection vers le catalogue prestations */}
          <Link
            to="/prestations"
            className="group inline-flex items-center gap-2.5 border border-white/20 hover:border-white/50 text-slate-300 hover:text-white font-bold text-[11px] tracking-[0.18em] uppercase px-7 py-4 transition-all duration-200 backdrop-blur-sm"
          >
            Nos prestations
            <ArrowRight size={13} className="transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Badges de réassurance et arguments de confiance */}
        <div
          className="relative flex items-center gap-5 mt-6 pointer-events-none"
          style={{
            opacity: mounted ? 1 : 0,
            transition: 'opacity 0.7s ease 0.75s',
          }}
        >
          {['+200 projets', 'Garantie décennale', 'Devis sous 48h'].map((badge, i) => (
            <div key={i} className="flex items-center gap-1.5">
              <div className="w-1 h-1 rounded-full bg-amber-500/60" />
              <span className="text-[9px] text-slate-600 uppercase tracking-[0.2em]">{badge}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Indicateur de défilement vers le bas (Scroll Indicator) */}
      <div
        className="absolute left-1/2 -translate-x-1/2 z-20 hidden md:flex flex-col items-center gap-2 pointer-events-none"
        style={{
          bottom: '2rem',
          opacity: mounted ? 1 : 0,
          transition: 'opacity 1s ease 1s',
        }}
      >
        <span className="text-slate-700 text-[9px] tracking-[0.25em] uppercase">Scroll</span>
        <ChevronDown size={14} className="text-slate-700 animate-bounce" />
      </div>

    </section>
  );
};

export default Hero;