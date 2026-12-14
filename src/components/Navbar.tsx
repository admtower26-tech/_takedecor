import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SITE_INFO } from '../data/siteContent';

const NAV_LINKS = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#galeria', label: 'Galeria' },
  { href: '#depoimentos', label: 'Depoimentos' },
  { href: '#orcamento', label: 'Contato' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E7DFD3] bg-[#FAF8F5]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-5 py-2.5 sm:px-8 sm:py-3.5">
        <a
          href="#inicio"
          className="font-serif text-2xl font-semibold tracking-tight text-[#1F1B18] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C6A36]"
        >
          {SITE_INFO.brandName}
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5C534B]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-[#1F1B18] hover:underline hover:underline-offset-8 hover:decoration-[#8C6A36] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C6A36]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#orcamento"
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#1F1B18] px-5 py-2.5 text-sm font-medium text-[#FAF8F5] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#3A322C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C6A36]"
          >
            Solicitar Orçamento
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="menu-mobile"
            aria-label={mobileOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#E7DFD3] text-[#1F1B18] md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C6A36]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="menu-mobile"
          aria-label="Menu móvel"
          className="border-t border-[#E7DFD3] bg-[#FAF8F5] px-5 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="flex min-h-[44px] items-center rounded-md px-2 text-base font-medium text-[#1F1B18] transition-colors hover:bg-[#F3EDE4]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#orcamento"
              onClick={handleLinkClick}
              className="mt-2 flex min-h-[44px] items-center justify-center rounded-md bg-[#1F1B18] px-5 py-2.5 text-sm font-medium text-[#FAF8F5]"
            >
              Solicitar Orçamento
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
