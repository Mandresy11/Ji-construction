const ITEMS = [
  'Travaux BTP',
  'Bungalows',
  'Génie Civil',
  'Rénovation',
  'Gros Œuvre',
  'Structures Bois',
  'Livraison Clé en Main',
  'Garantie Décennale',
  'Projets Touristiques',
  'Sur-mesure',
];

const Ticker = ({ variant = 'amber' }) => {
  const color = variant === 'emerald' ? 'text-emerald-400' : 'text-amber-500';
  const separator = variant === 'emerald' ? '▸' : '◆';

  const content = [...ITEMS, ...ITEMS].map((item, i) => (
    <span key={i} className="inline-flex items-center gap-4 shrink-0">
      <span className="text-[11px] font-bold tracking-[0.22em] uppercase text-slate-400 hover:text-white transition-colors duration-200 whitespace-nowrap cursor-default">
        {item}
      </span>
      <span className={`text-[8px] ${color} shrink-0`}>{separator}</span>
    </span>
  ));

  return (
    <div
      className={`w-full overflow-hidden bg-[#080d1a] border-y border-[#1e2d47] py-3.5`}
      style={{ contain: 'layout style' }}
    >
      <div
        className="flex gap-4 w-max"
        style={{
          animation: 'ticker-scroll 30s linear infinite',
          willChange: 'transform',
        }}
      >
        {content}
      </div>
      <style>{`
        @keyframes ticker-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
};

export default Ticker;