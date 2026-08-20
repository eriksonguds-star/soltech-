import React, { useState } from 'react';
import { X, Sparkles, Building2, CheckCircle2, ArrowRight, ShieldCheck, Mail, Phone, MapPin, CalendarCheck, Loader2 } from 'lucide-react';
import { CalculatorState } from '../types';
import { COMPANY_INFO } from '../data/mockData';

interface ProposalModalProps {
  isOpen: boolean;
  onClose: () => void;
  calculatorState: CalculatorState;
}

export const ProposalModal: React.FC<ProposalModalProps> = ({
  isOpen,
  onClose,
  calculatorState,
}) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    propertyType: 'Residential',
    location: 'Tagaytay City / Cavite / Nationwide',
    systemPreference: 'Grid-Tied System (Net Metering)',
    averageMonthlyBill: '₱10,000 – ₱20,000',
    preferredDate: '',
    notes: 'Requesting Free Consultation and Site Visit for roof inspection and customized package sizing.',
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 1200);
  };

  return (
    <div
      id="proposal-builder-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md animate-fadeIn"
    >
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-5 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <CalendarCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-lg text-white">
                Book Free Consultation & Site Visit
              </h3>
              <p className="text-xs text-slate-400">
                Soltech Industries • Tagaytay City & Nationwide Solar Engineering
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Area */}
        <div className="p-6 overflow-y-auto flex-1 text-slate-200">
          {!success ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="p-3.5 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl flex items-center space-x-2.5 text-xs text-emerald-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>
                  <strong>100% Free Site Survey:</strong> Our certified solar engineers will inspect your roof structure, evaluate shading, and prepare a 3D simulation with guaranteed savings.
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-1">Full Name / Contact Person *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Juan dela Cruz"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-1">Contact Phone / Mobile *</label>
                  <input
                    type="tel"
                    required
                    placeholder="0917-xxx-xxxx"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-1">Email Address</label>
                  <input
                    type="email"
                    placeholder="name@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-1">Property Location (City / Province) *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Tagaytay City, Cavite"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-1">Property Classification</label>
                  <select
                    value={formData.propertyType}
                    onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                  >
                    <option value="Residential">Residential Home / Villa</option>
                    <option value="Commercial">Commercial Office / Store</option>
                    <option value="Industrial">Industrial Plant / Warehouse</option>
                    <option value="Agricultural">Agri-Farm / Resort</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-1">System Type Desired</label>
                  <select
                    value={formData.systemPreference}
                    onChange={(e) => setFormData({ ...formData, systemPreference: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                  >
                    <option value="Grid-Tied System (Net Metering)">Grid-Tied System (Net Metering)</option>
                    <option value="Hybrid System (With Battery Backup)">Hybrid System (Battery Storage)</option>
                    <option value="Off-Grid Independent System">Off-Grid Independent System</option>
                    <option value="Not Sure - Need Engineer Advice">Need Engineer Advice</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-1">Average Monthly Bill</label>
                  <select
                    value={formData.averageMonthlyBill}
                    onChange={(e) => setFormData({ ...formData, averageMonthlyBill: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                  >
                    <option value="Below ₱5,000">Below ₱5,000</option>
                    <option value="₱5,000 – ₱10,000">₱5,000 – ₱10,000</option>
                    <option value="₱10,000 – ₱25,000">₱10,000 – ₱25,000</option>
                    <option value="₱25,000 – ₱60,000">₱25,000 – ₱60,000</option>
                    <option value="₱60,000 – ₱200,000+">₱60,000 – ₱200,000+ (Commercial)</option>
                    <option value="₱500,000+ (Industrial)">₱500,000+ (Heavy Industrial)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-400 mb-1">Additional Notes / Roof Details</label>
                <textarea
                  rows={2}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="pt-3 flex items-center justify-between">
                <span className="text-[11px] font-mono text-slate-400">
                  Or call directly: <a href={`tel:${COMPANY_INFO.hotline}`} className="text-amber-400 font-bold">{COMPANY_INFO.hotline}</a>
                </span>

                <div className="flex items-center space-x-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2.5 rounded-xl border border-slate-700 hover:bg-slate-800 text-xs text-slate-300 font-medium"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={loading}
                    className="px-6 py-2.5 bg-gradient-to-r from-emerald-500 to-amber-500 hover:from-emerald-400 hover:to-amber-400 text-slate-950 font-bold rounded-xl text-xs transition-all flex items-center space-x-2 shadow-lg shadow-emerald-500/20"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Submitting Request...</span>
                      </>
                    ) : (
                      <>
                        <CalendarCheck className="w-4 h-4" />
                        <span>Schedule Free Site Visit</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </form>
          ) : (
            <div className="space-y-6 text-center py-6 animate-fadeIn">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div className="space-y-2">
                <h4 className="font-heading font-extrabold text-2xl text-white">
                  Consultation Request Received!
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                  Thank you, <strong className="text-white">{formData.name}</strong>. A Soltech certified renewable energy engineer from our Tagaytay City office will contact you at <strong className="text-amber-400">{formData.phone}</strong> to confirm your free site visit and 3D solar assessment.
                </p>
              </div>

              <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 max-w-md mx-auto text-left text-xs space-y-1.5 text-slate-300">
                <div className="flex justify-between">
                  <span className="text-slate-400">System Preference:</span>
                  <span className="font-medium text-white">{formData.systemPreference}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Location:</span>
                  <span className="font-medium text-white">{formData.location}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Expected Bill:</span>
                  <span className="font-medium text-emerald-400">{formData.averageMonthlyBill}</span>
                </div>
              </div>

              <button
                onClick={onClose}
                className="px-8 py-3 bg-gradient-to-r from-emerald-500 to-amber-500 hover:from-emerald-400 hover:to-amber-400 text-slate-950 font-bold rounded-xl text-xs sm:text-sm"
              >
                Return to Site
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
