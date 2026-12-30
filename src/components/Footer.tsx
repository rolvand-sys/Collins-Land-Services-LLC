import { useState } from 'react';
import {
  CalendarDays,
  Clock,
  ExternalLink,
  FileText,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCallModal } from '../context/CallContext';
import { useCms } from '../context/CmsContext';
import {
  COLLINS_FACEBOOK_URL,
  COLLINS_GOOGLE_PROFILE_URL,
} from '../data/defaultCms';
import { resolveAssetUrl } from '../utils/assetUrl';
import { BrandMark } from './BrandMark';

interface FooterProps {
  onOpenContractorTool: () => void;
  onOpenOwnerDashboard: () => void;
  onOpenAdminCms?: () => void;
}

const SERVICE_BASE_TAG = 'Havana · Tallahassee · North FL';

export function Footer({
  onOpenContractorTool,
  onOpenOwnerDashboard,
  onOpenAdminCms,
}: FooterProps) {
  const { language, t } = useLanguage();
  const { openCallModal } = useCallModal();
  const { cms } = useCms();
  const biz = cms.business;
  const footerCopy = cms.sections.footer;
  const [logoFailed, setLogoFailed] = useState(false);

  const cityBadges =
    biz.serviceCities.length > 0
      ? biz.serviceCities
      : [
          'Havana',
          'Tallahassee',
          'Midway',
          'Quincy',
          'Crawfordville',
          'Marianna',
          'Monticello',
          'Perry',
          'Gadsden County',
          'Leon County',
        ];

  const hasPhone = Boolean(biz.phone && biz.phone.trim().length > 0);
  const hasEmail = Boolean(biz.email && biz.email.trim().length > 0);

  return (
    <footer className="bg-[#1D2224] text-[#F2F5F3] border-t border-[#2EAB62]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-28 sm:pb-28 space-y-10">
        {/* Top Row: Brand Identity, Base Location, Schedule & Service Area */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/12">
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              {biz.logoUrl && !logoFailed ? (
                <span className="inline-flex items-center justify-center rounded-lg bg-white border border-[#2EAB62]/45 px-2.5 py-1.5 shadow-sm shrink-0 overflow-hidden">
                  <img
                    src={resolveAssetUrl(biz.logoUrl)}
                    alt={biz.businessName}
                    referrerPolicy="no-referrer"
                    onError={() => setLogoFailed(true)}
                    className="h-9 w-auto max-w-[165px] object-contain"
                  />
                </span>
              ) : (
                <BrandMark size="md" />
              )}
            </div>
            <div>
              <p className="font-display font-bold text-lg text-white leading-tight">
                {biz.businessName}
              </p>
              <p className="text-xs text-[#7AE2A3] font-medium mt-0.5">
                {SERVICE_BASE_TAG}
              </p>
            </div>
            <p className="text-sm text-[#F2F5F3]/85 leading-relaxed max-w-sm">
              {footerCopy.tagline[language]}
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#7AE2A3]">
              {t.footer.contactTitle}
            </p>
            <ul className="space-y-2.5 text-sm text-[#F2F5F3]">
              {hasPhone && (
                <li>
                  <a
                    href={biz.phoneHref}
                    onClick={(e) => {
                      e.preventDefault();
                      openCallModal();
                    }}
                    className="inline-flex items-center gap-2 hover:text-[#7AE2A3] transition-colors font-mono tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#7AE2A3] shrink-0" aria-hidden="true" />
                    <span>{biz.phone}</span>
                  </a>
                </li>
              )}

              {hasEmail && (
                <li>
                  <a
                    href={`mailto:${biz.email}`}
                    className="inline-flex items-center gap-2 hover:text-[#7AE2A3] transition-colors break-all text-xs sm:text-sm"
                  >
                    <Mail className="w-4 h-4 text-[#A3EBC0] shrink-0" aria-hidden="true" />
                    <span>{biz.email}</span>
                  </a>
                </li>
              )}

              <li className="flex items-start gap-2 text-[#F2F5F3]/85">
                <MapPin className="w-4 h-4 text-[#7AE2A3] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  1055 Scotland Rd, Havana, FL 32333
                </span>
              </li>

              <li className="flex items-center gap-2 text-[#F2F5F3]/85">
                <ShieldCheck
                  className="w-4 h-4 text-[#A3EBC0] shrink-0"
                  aria-hidden="true"
                />
                <span className="text-xs">
                  {language === 'es'
                    ? 'Propiedad de Veteranos · Desde 2018'
                    : 'Veteran Owned · Established 2018'}
                </span>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#7AE2A3]">
              {t.footer.hoursTitle}
            </p>
            <div className="flex items-start gap-2 text-sm text-[#F2F5F3]/90">
              <Clock
                className="w-4 h-4 text-[#A3EBC0] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <p>{biz.operatingHours[language]}</p>
                <p className="text-xs text-[#F2F5F3]/75 mt-1">
                  {language === 'es'
                    ? 'Respuesta a estimados en 1 día hábil.'
                    : 'We respond to estimate requests within one business day.'}
                </p>
              </div>
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-2.5 text-xs">
              <a
                href={COLLINS_GOOGLE_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#7AE2A3] hover:text-white transition-colors"
              >
                <span>Google Business</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <span className="text-white/25" aria-hidden="true">
                ·
              </span>
              <a
                href={COLLINS_FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#A3EBC0] hover:text-white transition-colors"
              >
                <span>Facebook</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="md:col-span-2 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#7AE2A3]">
              {t.footer.navigationTitle}
            </p>
            <ul className="space-y-2 text-sm text-[#F2F5F3]/85">
              <li>
                <a href="#estimator" className="hover:text-[#7AE2A3] transition-colors">
                  {t.nav.estimator}
                </a>
              </li>
              <li>
                <a href="#schedule" className="hover:text-[#7AE2A3] transition-colors">
                  {t.nav.schedule}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#7AE2A3] transition-colors">
                  {t.nav.services}
                </a>
              </li>
              <li>
                <a href="#our-work" className="hover:text-[#7AE2A3] transition-colors">
                  {t.nav.ourWork}
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-[#7AE2A3] transition-colors">
                  {t.nav.reviews}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Service Coverage Card */}
        <div className="bg-[#23292B] border border-[#2EAB62]/35 rounded-xl overflow-hidden shadow-lg">
          <div className="px-4 sm:px-5 py-3 border-b border-white/12 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-white">
              <MapPin className="w-4 h-4 text-[#7AE2A3]" aria-hidden="true" />
              <span>
                {t.footer.serviceAreaTitle} · Havana, Tallahassee &amp; North Florida
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={COLLINS_GOOGLE_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md bg-[#1E7A44] hover:bg-[#186337] border border-[#2EAB62] text-white px-3 py-1.5 text-xs font-semibold transition-colors"
              >
                <span>{language === 'es' ? 'Ver Perfil Google' : 'Google Business Profile'}</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
              <a
                href={COLLINS_FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-[#7AE2A3]/35 hover:border-[#7AE2A3] text-[#F2F5F3] hover:text-[#7AE2A3] px-3 py-1.5 text-xs font-semibold transition-colors"
              >
                <span>{language === 'es' ? 'Visitar Facebook' : 'Visit Facebook'}</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="px-4 sm:px-5 py-6 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-[#14181A] via-[#1D2224] to-[#23292B]">
            <div className="space-y-1.5 max-w-2xl">
              <p className="text-sm font-medium text-white">
                {language === 'es'
                  ? 'Desbroce forestal, limpieza de terrenos, servicios arborísticos, derechos de vía FDOT, cercas de malla ciclónica, despeje aeroportuario y retiro de escombros por tormenta.'
                  : 'Forestry mulching, land clearing, technical tree services, FDOT right-of-way clearing, chain-link fencing, airport obstruction clearing & storm debris hauling.'}
              </p>
              <p className="text-xs text-[#F2F5F3]/75">
                {language === 'es'
                  ? 'Agenda tu visita gratuita en el calendario (Lun–Vie) o llama al (850) 739-8733.'
                  : 'Schedule your free on-site estimate on the weekday calendar or call (850) 739-8733.'}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {cityBadges.map((city) => (
                <span
                  key={city}
                  className="rounded bg-[#1D2224]/90 border border-white/15 px-2.5 py-1 text-xs font-medium text-[#F2F5F3]"
                >
                  {city}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright + Credits (ONLY company name changed per instructions) + Utility Tools */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-xs text-[#A3EBC0]">
          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2.5 sm:gap-3">
            <p className="text-[#F2F5F3]/85">
              © {new Date().getFullYear()} {biz.businessName}. {footerCopy.rightsReserved[language]}
            </p>
            <a
              href="https://rafaellora.net"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 w-fit rounded-md bg-[#1E7A44] hover:bg-[#186337] border border-[#2EAB62]/65 px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition-colors whitespace-nowrap"
            >
              <span>Designed &amp; Developed By RafaelLora.net</span>
              <ExternalLink className="w-3 h-3 shrink-0 text-[#7AE2A3]" aria-hidden="true" />
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {onOpenAdminCms && (
              <button
                type="button"
                onClick={onOpenAdminCms}
                className="inline-flex items-center gap-1.5 rounded-md bg-[#2A3032] hover:bg-[#1E7A44] border border-white/15 hover:border-[#2EAB62] px-3 py-1.5 text-xs font-semibold text-[#F2F5F3] hover:text-white shadow-sm transition-colors whitespace-nowrap cursor-pointer"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Admin CMS</span>
              </button>
            )}

            <button
              type="button"
              onClick={onOpenOwnerDashboard}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F2F5F3]/85 hover:text-[#7AE2A3] transition-colors cursor-pointer px-2 py-1"
            >
              <CalendarDays className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.footer.ownerAgendaButton}</span>
            </button>

            <button
              type="button"
              onClick={onOpenContractorTool}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F2F5F3]/85 hover:text-[#7AE2A3] transition-colors cursor-pointer px-2 py-1"
            >
              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.footer.contractorToolButton}</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
