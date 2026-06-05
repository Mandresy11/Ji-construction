import { useState } from 'react';
import { Send, FileText, CheckCircle } from 'lucide-react';

const QuoteForm = () => {
  const [projectType, setProjectType] = useState('btp');
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    budget: '',
    details: '',
    specificOption: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Ici on simule l'envoi du formulaire
    setSubmitted(true);
    setTimeout(() => {
      // Optionnel : réinitialiser après quelques secondes
    }, 5000);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, name: value }));
  };

  return (
    <section id="devis" className="py-24 px-6 bg-slate-900 text-white scroll-mt-20">
      <div className="max-w-4xl mx-auto">
        
        {/* En-tête */}
        <div className="text-center mb-12">
          <span className="text-amber-500 font-bold uppercase tracking-widest text-xs bg-amber-500/10 px-3 py-1 rounded-full">
            Contact & Estimation
          </span>
          <h2 className="text-3xl md:text-5xl font-black mt-3 mb-4">
            Prêt à lancer votre projet ?
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm md:text-base">
            Décrivez-nous vos besoins et recevez une étude technique ainsi qu'un devis personnalisé sous 48h.
          </p>
        </div>

        {/* Formulaire ou Message de succès */}
        <div className="bg-slate-950 rounded-2xl p-8 md:p-12 border border-white/5 shadow-2xl relative overflow-hidden">
          
          {submitted ? (
            <div className="text-center py-12 space-y-4 animate-fadeIn">
              <div className="inline-flex p-4 bg-emerald-500/10 text-emerald-400 rounded-full mb-2">
                <CheckCircle size={48} />
              </div>
              <h3 className="text-2xl font-bold text-white">Demande reçue avec succès !</h3>
              <p className="text-slate-400 max-w-md mx-auto text-sm">
                Merci {formData.name || 'pour votre intérêt'}. Notre équipe technique étudie votre dossier et vous recontactera par email sous 48 heures ouvrées.
              </p>
              <button 
                onClick={() => setSubmitted(false)}
                className="text-sm text-amber-500 hover:underline pt-4 cursor-pointer"
              >
                Faire une nouvelle simulation
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Sélecteur de type de projet (BTP vs Bungalow) */}
              <div className="grid grid-cols-2 gap-4 p-1.5 bg-slate-900 rounded-lg border border-white/5">
                <button
                  type="button"
                  onClick={() => setProjectType('btp')}
                  className={`py-3 rounded-md font-bold text-sm transition-all cursor-pointer ${
                    projectType === 'btp' 
                      ? 'bg-amber-500 text-slate-950 shadow' 
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Projet BTP & Rénovation
                </button>
                <button
                  type="button"
                  onClick={() => setProjectType('bungalow')}
                  className={`py-3 rounded-md font-bold text-sm transition-all cursor-pointer ${
                    projectType === 'bungalow' 
                      ? 'bg-emerald-400 text-slate-950 shadow' 
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Conception Bungalow
                </button>
              </div>

              {/* Infos Personnelles */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Nom Complet</label>
                  <input 
                    type="text" 
                    required
                    placeholder="Jean Dupont"
                    className="w-full bg-slate-900 border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-amber-500 transition-colors"
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Adresse Email</label>
                  <input 
                    type="email" 
                    required
                    placeholder="jean.dupont@example.com"
                    className="w-full bg-slate-900 border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-amber-500 transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Téléphone</label>
                  <input 
                    type="tel" 
                    required
                    placeholder="06 12 34 56 78"
                    className="w-full bg-slate-900 border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-amber-500 transition-colors"
                  />
                </div>
              </div>

              {/* Options Dynamiques basées sur l'état projectType */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    {projectType === 'btp' ? 'Type de travaux principal' : 'Modèle de Bungalow'}
                  </label>
                  <select className="w-full bg-slate-900 border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-amber-500 text-slate-300">
                    {projectType === 'btp' ? (
                      <>
                        <option>Gros Œuvre / Construction Neuve</option>
                        <option>Rénovation Complète / Extension</option>
                        <option>Aménagement Extérieur / Maçonnerie</option>
                        <option>Autre prestation de bâtiment</option>
                      </>
                    ) : (
                      <>
                        <option>Studio de Jardin (Moins de 20m²)</option>
                        <option>Bureau Modulaire / Professionnel</option>
                        <option>Bungalow Habitable Multi-pièces</option>
                        <option>Projet Touristique / Sur-mesure</option>
                      </>
                    )}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Enveloppe Budgétaire</label>
                  <select className="w-full bg-slate-900 border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-amber-500 text-slate-300">
                    <option>Moins de 15 000 €</option>
                    <option>15 000 € - 50 000 €</option>
                    <option>50 000 € - 100 000 €</option>
                    <option>Plus de 100 000 €</option>
                  </select>
                </div>
              </div>

              {/* Message / Description du besoin */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Détails de votre demande</label>
                <textarea 
                  rows="4"
                  placeholder="Décrivez ici les spécificités de votre terrain, les dimensions souhaitées ou les contraintes d'accès..."
                  className="w-full bg-slate-900 border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-amber-500 transition-colors resize-none text-slate-300"
                ></textarea>
              </div>

              {/* Bouton de soumission */}
              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  className={`w-full md:w-auto font-bold px-8 py-4 rounded-xl shadow-lg transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-3 cursor-pointer ${
                    projectType === 'btp'
                      ? 'bg-amber-500 hover:bg-amber-600 text-slate-950'
                      : 'bg-emerald-400 hover:bg-emerald-500 text-slate-950'
                  }`}
                >
                  <Send size={18} />
                  <span>Envoyer ma demande</span>
                </button>
              </div>

            </form>
          )}

        </div>

      </div>
    </section>
  );
};

export default QuoteForm;