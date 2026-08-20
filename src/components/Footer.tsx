import React from 'react';
import { COMPANY_INFO } from '../data/mockData';
import { useLanguage } from '../context/LanguageContext';
import { Sun, PhoneCall, MapPin, Globe2, MessageSquare } from 'lucide-react';

export const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-slate-950 border-t border-slate-800/80 text-slate-400 pt-16 pb-12 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          {/* Company Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-amber-500 flex items-center justify-center text-slate-950 shadow-md">
                <Sun className="w-6 h-6 fill-slate-950" />
              </div>
              <div>
                <span className="font-heading font-extrabold text-xl tracking-tight text-white">SOLTECH</span>
                <span className="font-heading font-medium text-xl tracking-tight text-amber-400"> INDUSTRIES</span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm italic">
              "{COMPANY_INFO.slogan}"
            </p>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              {t.footer.description}
            </p>

            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-400 pt-2">
              <span className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-emerald-400 font-semibold">
                Tagaytay City HQ
              </span>
              <span className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800">
                Grid-Tied & Hybrid
              </span>
              <span className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-amber-400">
                Free Site Visit
              </span>
            </div>
          </div>

          {/* Services Column */}
          <div className="space-y-3">
            <h4 className="font-heading font-bold text-white text-sm tracking-wider uppercase">
              {t.footer.ourServices}
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li><a href="#services" className="hover:text-emerald-400 transition-colors">01 Design and Engineering</a></li>
              <li><a href="#services" className="hover:text-emerald-400 transition-colors">02 Worry Free Build</a></li>
              <li><a href="#services" className="hover:text-emerald-400 transition-colors">03 Energy Storage Solution</a></li>
              <li><a href="#services" className="hover:text-emerald-400 transition-colors">04 Maintenance Services</a></li>
              <li><a href="#how-it-works" className="hover:text-emerald-400 transition-colors">How Solar Energy Works</a></li>
            </ul>
          </div>

          {/* System Packages Column */}
          <div className="space-y-3">
            <h4 className="font-heading font-bold text-white text-sm tracking-wider uppercase">
              {t.footer.solarPackages}
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li><a href="#packages" className="hover:text-amber-400 transition-colors">3.3 kW Residential Grid-Tied</a></li>
              <li><a href="#packages" className="hover:text-amber-400 transition-colors">5.3 kW & 6.4 kW Systems</a></li>
              <li><a href="#packages" className="hover:text-amber-400 transition-colors">8.2 kW & 10.62 kW Hybrid</a></li>
              <li><a href="#packages" className="hover:text-amber-400 transition-colors">12.9 kW+ & Commercial MW</a></li>
              <li><a href="#calculator" className="hover:text-amber-400 transition-colors">Solar Savings Calculator</a></li>
            </ul>
          </div>

          {/* Direct Contact & Inquiries */}
          <div className="space-y-3">
            <h4 className="font-heading font-bold text-white text-sm tracking-wider uppercase">
              {t.footer.contactTitle}
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-300 font-mono">
              <li className="flex items-start space-x-2">
                <MapPin className="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0" />
                <span>{COMPANY_INFO.officeLocation}</span>
              </li>
              <li className="flex items-start space-x-2">
                <PhoneCall className="w-3.5 h-3.5 text-amber-400 mt-0.5 shrink-0" />
                <a href={`tel:${COMPANY_INFO.hotline}`} className="hover:underline font-bold text-white">
                  {COMPANY_INFO.hotline}
                </a>
              </li>
              <li className="flex items-start space-x-2">
                <Globe2 className="w-3.5 h-3.5 text-cyan-400 mt-0.5 shrink-0" />
                <a href={`https://${COMPANY_INFO.website}`} target="_blank" rel="noreferrer" className="hover:underline text-cyan-300">
                  {COMPANY_INFO.website}
                </a>
              </li>
              <li className="flex items-start space-x-2">
                <MessageSquare className="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0" />
                <span>FB Messenger Inquiries</span>
              </li>
            </ul>

            <div className="pt-2">
              <span className="text-[11px] font-mono text-emerald-400 block font-semibold">
                ✓ {COMPANY_INFO.offer}
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Standards & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} Soltech Industries (SOLTEC INDUSTRIES). {t.footer.allRightsReserved}</p>
          <div className="flex items-center space-x-6">
            <a href="#about" className="hover:text-slate-400 transition-colors">{t.navbar.about}</a>
            <a href="#packages" className="hover:text-slate-400 transition-colors">{t.navbar.packages}</a>
            <a href="#benefits" className="hover:text-slate-400 transition-colors">{t.navbar.benefits}</a>
            <a href="#faq" className="hover:text-slate-400 transition-colors">{t.navbar.faq}</a>
            <a href={`https://${COMPANY_INFO.website}`} target="_blank" rel="noreferrer" className="hover:text-slate-400 transition-colors">
              {COMPANY_INFO.website}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
