import { Building2, Phone, Mail, MapPin, ArrowUpRight, Clock, Globe2, ShieldCheck, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const schedules = [
    { day: 'Lun – Ven', hours: '07h30 – 18h00' },
    { day: 'Samedi', hours: '08h00 – 13h00' },
    { day: 'Dimanche', hours: 'Fermé' },
  ];

  const zones = ['Île-de-France', 'Normandie', 'Hauts-de-France', 'PACA', 'Grand Est'];

  const certifs = [
    { label: 'Garantie Décennale', sub: 'Assurance RC Pro' },
    { label: 'Qualibat RGE', sub: 'Rénovation énergétique' },
    { label: 'Certifié ISO 9001', sub: 'Management qualité' },
  ];

  return (
    <footer
      className="bg-[#060b16] text-slate-400"
      style={{ borderTop: '1px solid rgba(30,45,71,0.8)' }}
    >

      {/* ── BANDEAU PRE-FOOTER : Appel à l'action direct (CTA Devis gratuit) ── */}
      <div className="bg-amber-500">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p
            className="text-amber-950 font-black uppercase text-sm tracking-[0.08em]"
            style={{ fontFamily: "'Oswald', sans-serif" }}
          >
            Votre projet commence ici — Devis gratuit sous 48h
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2.5 bg-amber-950 hover:bg-[#080d1a] text-amber-500 text-[11px] font-black uppercase tracking-widest px-7 py-3 transition-all duration-200 shrink-0"
            style={{ clipPath: 'polygon(0 0, 100% 0, 96% 100%, 0 100%)' }}
          >
            <FileText size={13} />
            Demander un devis
          </Link>
        </div>
      </div>

      {/* ── EN-TÊTE DU FOOTER : Identité de marque, badges de confiance et réseaux sociaux ── */}
      <div
        className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-5"
        style={{ borderBottom: '1px solid rgba(30,45,71,0.5)' }}
      >
        {/* Bloc Logo et Branding d'entreprise */}
        <div
          className="flex items-center gap-3 text-white font-black text-xl tracking-wide"
          style={{ fontFamily: "'Oswald', sans-serif" }}
        >
          <Building2 className="text-amber-500" size={24} />
          <div>
            <span>JI <span className="text-amber-500">CONSTRUCTION</span></span>
            <div className="text-[9px] font-medium tracking-[0.28em] text-slate-600 uppercase mt-0.5">
              Bâtiment · Habitat · BTP
            </div>
          </div>
        </div>

        {/* Badges de certification (Affichage bureau uniquement) */}
        <div className="hidden lg:flex items-center gap-3">
          {certifs.map((c, i) => (
            <div
              key={i}
              className="flex items-center gap-2 border border-[#1e2d47] px-3.5 py-2.5 hover:border-amber-500/30 transition-colors duration-200 group"
            >
              <ShieldCheck size={13} className="text-amber-500/60 group-hover:text-amber-500 transition-colors shrink-0" />
              <div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.1em]" style={{ fontFamily: "'Oswald', sans-serif" }}>
                  {c.label}
                </div>
                <div className="text-[9px] text-slate-700">{c.sub}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Liens externes vers les réseaux sociaux professionnels */}
        <div className="flex gap-2">
          <a
            href="#"
            className="w-9 h-9 flex items-center justify-center border border-[#1e2d47] text-slate-600 hover:border-amber-500 hover:text-amber-500 transition-all duration-200"
            aria-label="Facebook"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
            </svg>
          </a>
          <a
            href="#"
            className="w-9 h-9 flex items-center justify-center border border-[#1e2d47] text-slate-600 hover:border-emerald-400 hover:text-emerald-400 transition-all duration-200"
            aria-label="LinkedIn"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
            </svg>
          </a>
          <a
            href="#"
            className="w-9 h-9 flex items-center justify-center border border-[#1e2d47] text-slate-600 hover:border-[#E1306C] hover:text-[#E1306C] transition-all duration-200"
            aria-label="Instagram"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
          </a>
        </div>
      </div>

      {/* ── GRILLE PRINCIPALE : Navigation multiniveaux et coordonnées (5 colonnes) ── */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 md:gap-8">

        {/* Colonne 1 : Court descriptif institutionnel + rappels des labels sur mobile */}
        <div className="lg:col-span-1 space-y-5">
          <p className="text-[12px] text-slate-500 leading-relaxed">
            Experts en construction, gros œuvre, rénovation et conception de bungalows modulaires haut de gamme depuis 2010.
          </p>
          <div className="flex items-center gap-2">
            <div className="w-8 h-[2px] bg-amber-500" />
            <span className="text-[9px] text-amber-500/60 font-bold tracking-[0.25em] uppercase">Est. 2010 · 15 ans</span>
          </div>
          
          {/* Version mobile uniquement : Injection des certifications */}
          <div className="lg:hidden space-y-2 pt-2">
            {certifs.map((c, i) => (
              <div key={i} className="flex items-center gap-2 border border-[#1e2d47] px-3 py-2">
                <ShieldCheck size={12} className="text-amber-500/60 shrink-0" />
                <div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.1em]">{c.label}</div>
                  <div className="text-[9px] text-slate-700">{c.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Colonne 2 : Liens de navigation sectorielle — Prestations BTP */}
        <div>
          <h4
            className="text-white text-[11px] font-bold uppercase tracking-[0.2em] mb-5 pb-3"
            style={{ borderBottom: '1px solid rgba(30,45,71,0.8)', fontFamily: "'Oswald', sans-serif" }}
          >
            Prestations BTP
          </h4>
          <ul className="space-y-2.5">
            {['Gros Œuvre', 'Rénovation Intérieure', 'Second Œuvre & Finitions', 'Génie Civil', 'Charpente & Couverture'].map(item => (
              <li key={item}>
                <a href="#" className="group flex items-center justify-between text-[12px] text-slate-500 hover:text-amber-500 transition-colors duration-200">
                  <span>{item}</span>
                  <ArrowUpRight size={11} className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-amber-500" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Colonne 3 : Liens de navigation sectorielle — Gamme Bungalows */}
        <div>
          <h4
            className="text-white text-[11px] font-bold uppercase tracking-[0.2em] mb-5 pb-3"
            style={{ borderBottom: '1px solid rgba(30,45,71,0.8)', fontFamily: "'Oswald', sans-serif" }}
          >
            Gamme Bungalows
          </h4>
          <ul className="space-y-2.5">
            {['Bungalows de Jardin', 'Bureaux Modulaires', 'Projets Touristiques', 'Suites Parentales', 'Sur-mesure'].map(item => (
              <li key={item}>
                <a href="#" className="group flex items-center justify-between text-[12px] text-slate-500 hover:text-emerald-400 transition-colors duration-200">
                  <span>{item}</span>
                  <ArrowUpRight size={11} className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-emerald-400" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Colonne 4 : Plages horaires et rayon géographique d'activité */}
        <div className="space-y-7">
          {/* Tableau récapitulatif des horaires */}
          <div>
            <h4
              className="text-white text-[11px] font-bold uppercase tracking-[0.2em] mb-5 pb-3 flex items-center gap-2"
              style={{ borderBottom: '1px solid rgba(30,45,71,0.8)', fontFamily: "'Oswald', sans-serif" }}
            >
              <Clock size={12} className="text-amber-500" />
              Horaires d'ouverture
            </h4>
            <ul className="space-y-2.5">
              {schedules.map(({ day, hours }) => (
                <li key={day} className="flex items-center justify-between gap-4">
                  <span className="text-[11px] text-slate-600">{day}</span>
                  <span className={`text-[11px] font-bold tabular-nums ${hours === 'Fermé' ? 'text-slate-700' : 'text-slate-400'}`}>
                    {hours}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
              <span className="text-[10px] text-emerald-500 font-bold tracking-wider uppercase">Actuellement ouvert</span>
            </div>
          </div>

          {/* Zones couvertes (Badges de délimitation) */}
          <div>
            <h4
              className="text-white text-[11px] font-bold uppercase tracking-[0.2em] mb-4 pb-3 flex items-center gap-2"
              style={{ borderBottom: '1px solid rgba(30,45,71,0.8)', fontFamily: "'Oswald', sans-serif" }}
            >
              <Globe2 size={12} className="text-amber-500" />
              Zone d'intervention
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {zones.map(z => (
                <span
                  key={z}
                  className="text-[9px] font-bold uppercase tracking-[0.12em] text-slate-600 border border-[#1e2d47] px-2 py-1 hover:border-amber-500/40 hover:text-slate-400 transition-colors duration-200 cursor-default"
                >
                  {z}
                </span>
              ))}
              <span className="text-[9px] font-bold uppercase tracking-[0.12em] text-amber-500/60 border border-amber-500/20 px-2 py-1 cursor-default">
                + Toute France
              </span>
            </div>
          </div>
        </div>

        {/* Colonne 5 : Coordonnées de contact direct et raccourci CTA */}
        <div>
          <h4
            className="text-white text-[11px] font-bold uppercase tracking-[0.2em] mb-5 pb-3"
            style={{ borderBottom: '1px solid rgba(30,45,71,0.8)', fontFamily: "'Oswald', sans-serif" }}
          >
            Contactez-nous
          </h4>
          <ul className="space-y-4 text-[12px] mb-6">
            <li className="flex items-start gap-3">
              <MapPin className="text-amber-500 shrink-0 mt-0.5" size={14} />
              <span className="text-slate-500 leading-relaxed">123 Rue du Chantier,<br />75000 Paris</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="text-amber-500 shrink-0" size={14} />
              <a href="tel:+33123456789" className="text-slate-500 hover:text-white transition-colors">+33 1 23 45 67 89</a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="text-amber-500 shrink-0" size={14} />
              <a href="mailto:contact@ji-construction.fr" className="text-slate-500 hover:text-white transition-colors break-all">
                contact@ji-construction.fr
              </a>
            </li>
          </ul>

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 w-full justify-center border border-amber-500/30 text-amber-500 hover:bg-amber-500 hover:text-slate-950 text-[10px] font-bold uppercase tracking-widest py-3 transition-all duration-200"
          >
            <FileText size={12} />
            Devis gratuit
          </Link>
        </div>
      </div>

      {/* ── BANDEAU TECHNIQUE : Liste exhaustive des certifications légales (Desktop) ── */}
      <div
        className="max-w-7xl mx-auto px-6 py-5 hidden lg:flex items-center gap-6"
        style={{ borderTop: '1px solid rgba(30,45,71,0.4)', borderBottom: '1px solid rgba(30,45,71,0.4)' }}
      >
        <span className="text-[9px] text-slate-700 uppercase tracking-[0.25em] shrink-0">Certifications :</span>
        <div className="flex flex-wrap gap-4">
          {[
            'Garantie Décennale',
            'Assurance RC Pro',
            'Qualibat RGE',
            'ISO 9001',
            'Artisan Qualifié',
            'Charte Environnement',
          ].map(c => (
            <span
              key={c}
              className="inline-flex items-center gap-1.5 text-[9px] text-slate-600 hover:text-slate-400 transition-colors uppercase tracking-[0.15em] cursor-default"
            >
              <span className="w-1 h-1 rounded-full bg-amber-500/40 shrink-0" />
              {c}
            </span>
          ))}
        </div>
      </div>

      {/* ── PIED DE PAGE : Mentions légales, SIRET et Copyright ── */}
      <div
        className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3"
      >
        <p className="text-[10px] text-slate-700">
          © {currentYear} JI Construction. Tous droits réservés. · SIRET 123 456 789 00010
        </p>
        <div className="flex gap-5">
          {['Mentions légales', 'Politique de confidentialité', 'Plan du site'].map(link => (
            <a
              key={link}
              href="#"
              className="text-[10px] text-slate-700 hover:text-slate-400 transition-colors"
            >
              {link}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;