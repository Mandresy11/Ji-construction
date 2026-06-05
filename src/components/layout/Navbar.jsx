import { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, FileText } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Gestion de l'effet d'opacité et de flou au défilement de la page
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { name: 'Accueil', path: '/' },
    { name: 'Prestations BTP', path: '/prestations' },
    { name: 'Bungalows', path: '/bungalows' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav
      className="sticky top-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? 'rgba(8,13,26,0.97)' : '#080d1a',
        borderBottom: '1px solid rgba(30,45,71,0.8)',
        backdropFilter: scrolled ? 'blur(14px)' : 'none',
        fontFamily: "'Oswald', sans-serif",
      }}
    >
      <div className="flex items-stretch h-[70px] max-w-full">

        {/* ── BLOC LOGO : Identité visuelle avec découpe asymétrique en biseau ── */}
        <Link
          to="/"
          className="flex items-center shrink-0 bg-amber-500 hover:bg-amber-400 transition-colors duration-200"
          style={{
            clipPath: 'polygon(0 0, 100% 0, 88% 100%, 0 100%)',
            padding: '0 56px 0 24px',
            minWidth: 220,
          }}
        >
          <div>
            <div className="text-[17px] tracking-wide text-amber-950 uppercase leading-tight font-black">
              JI CONSTRUCTION
            </div>
            <div className="text-[9px] font-medium tracking-[0.28em] text-amber-800 uppercase mt-0.5">
              Bâtiment · Habitat · BTP
            </div>
          </div>
        </Link>

        {/* ── NAVIGATION NAVIGATION DESKTOP : Liens principaux avec soulignement animé ── */}
        <div className="hidden md:flex items-center ml-4 gap-1">
          {navLinks.map((link, i) => (
            <NavLink
              key={i}
              to={link.path}
              end={link.path === '/'}
              className={({ isActive }) =>
                `relative flex items-center h-full px-4 xl:px-5 text-[11px] font-bold tracking-[0.18em] uppercase transition-colors duration-150
                after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-amber-500
                after:origin-left after:transition-transform after:duration-300
                ${isActive
                  ? 'text-amber-500 after:scale-x-100'
                  : 'text-slate-400 hover:text-white after:scale-x-0 hover:after:scale-x-100'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Espacement flexible central */}
        <div className="flex-1" />

        {/* Label de date de fondation (Affichage grands écrans uniquement) */}
        <div className="hidden xl:flex items-center px-5 text-[9px] font-light tracking-[0.3em] text-slate-700 whitespace-nowrap border-r border-white/[0.04]">
          EST. 2010
        </div>

        {/* ── BOUTON CTA DEVIS : Accès prioritaire mis en valeur (Desktop) ── */}
        <NavLink
          to="/contact"
          className="hidden md:flex items-center gap-2.5 bg-amber-500 hover:bg-amber-400 px-6 xl:px-8 transition-colors duration-200 cursor-pointer group"
        >
          <FileText size={15} className="text-amber-950 shrink-0" />
          <span className="text-[11px] font-black tracking-[0.18em] uppercase text-amber-950 whitespace-nowrap">
            Devis Gratuit
          </span>
        </NavLink>

        {/* ── BOUTON HAMBURGER : Déclencheur du menu mobile ── */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden flex items-center px-5 border-l border-white/[0.06] text-slate-400 hover:text-amber-500 transition-colors bg-transparent"
          aria-label="Menu"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* ── MENU DÉROULANT MOBILE : Navigation verticale avec volet extensible ── */}
      <div
        className="md:hidden overflow-hidden transition-all duration-300"
        style={{ maxHeight: isOpen ? '500px' : '0', borderTop: isOpen ? '1px solid rgba(30,45,71,0.8)' : 'none' }}
      >
        <div className="pb-4">
          {navLinks.map((link, i) => (
            <NavLink
              key={i}
              to={link.path}
              end={link.path === '/'}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `relative flex items-center h-[52px] px-6 text-[11px] font-bold tracking-[0.18em] uppercase
                border-b border-white/[0.04] transition-all duration-150
                before:absolute before:left-0 before:top-0 before:bottom-0 before:w-[2px] before:bg-amber-500 before:transition-transform before:duration-150
                ${isActive
                  ? 'text-amber-500 pl-8 before:scale-y-100'
                  : 'text-slate-500 hover:text-amber-500 hover:pl-8 before:scale-y-0'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
          
          {/* Version mobile du bouton CTA Devis */}
          <div className="px-6 pt-5">
            <NavLink
              to="/contact"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-amber-950 text-[11px] font-black tracking-[0.18em] uppercase py-4 transition-colors"
            >
              <FileText size={14} />
              Demander un devis gratuit
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;