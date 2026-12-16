import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { EXPERT_PROFILE, getWhatsAppLink } from '../data/expertData';
import { WhatsAppIcon } from './WhatsAppIcon';

const NAV_LINKS = [
  { label: 'Quem sou eu', href: '#quem-sou-eu' },
  { label: 'Resultados', href: '#resultados' },
  { label: 'Como funciona', href: '#como-funciona' },
];

export function FloatingControls() {
  const [menuOpen, setMenuOpen] = useState(false);
  const whatsappUrl = getWhatsAppLink();

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  return (
    <>
      {/* Discreet fixed 3-line hamburger trigger in the top-right corner only (no header bar, no logo) */}
      <div className="fixed top-4 right-4 z-40">
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="quick-nav-menu"
          aria-label={menuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-white/92 text-[#2B2320] backdrop-blur-md border border-[#E5DDD2] shadow-sm transition-transform duration-150 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9C4A2F]"
        >
          {menuOpen ? (
            <X className="h-5 w-5" strokeWidth={1.8} />
          ) : (
            <span className="flex flex-col items-end justify-center gap-[5px]" aria-hidden="true">
              <span className="block h-[1.75px] w-5 rounded-full bg-[#2B2320]" />
              <span className="block h-[1.75px] w-5 rounded-full bg-[#2B2320]" />
              <span className="block h-[1.75px] w-3.5 rounded-full bg-[#2B2320]" />
            </span>
          )}
        </button>

        {menuOpen && (
          <>
            <div
              className="fixed inset-0 z-30 bg-[#2B2320]/15 backdrop-blur-[1px]"
              onClick={() => setMenuOpen(false)}
              aria-hidden="true"
            />
            <nav
              id="quick-nav-menu"
              aria-label="Navegação rápida"
              className="absolute right-0 mt-2.5 z-40 w-60 rounded-2xl bg-white border border-[#E5DDD2] shadow-xl p-2 text-[#2B2320]"
            >
              <div className="px-3 py-2 border-b border-[#EFE8DF]">
                <p className="text-xs text-[#2B2320]/65 font-medium">
                  {EXPERT_PROFILE.name} · {EXPERT_PROFILE.city}
                </p>
              </div>
              <ul className="py-1.5 space-y-0.5">
                {NAV_LINKS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="flex min-h-[44px] items-center px-3 rounded-xl text-sm font-medium text-[#2B2320] transition-colors hover:bg-[#FAF7F3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9C4A2F]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
                <li className="pt-1 mt-1 border-t border-[#EFE8DF]">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMenuOpen(false)}
                    className="flex min-h-[44px] items-center gap-2.5 px-3 rounded-xl text-sm font-semibold text-[#137A3A] transition-colors hover:bg-[#168A41]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168A41]"
                  >
                    <WhatsAppIcon className="h-4 w-4 text-[#25D366] shrink-0" />
                    <span>WhatsApp</span>
                  </a>
                </li>
              </ul>
            </nav>
          </>
        )}
      </div>

      {/* Fixed circular WhatsApp button in bottom-right corner (>= 56px, #25D366, white icon, subtle pulse) */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Agendar primeira consulta gratuita pelo WhatsApp"
        className="whatsapp-float-pulse fixed bottom-5 right-5 z-40 flex h-14 w-14 min-h-[56px] min-w-[56px] items-center justify-center rounded-full bg-[#25D366] text-white transition-transform duration-150 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B2320] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
      >
        <WhatsAppIcon className="h-7 w-7 text-white" />
      </a>
    </>
  );
}
