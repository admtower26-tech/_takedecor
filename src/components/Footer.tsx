import { Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { SITE_INFO } from '../data/siteContent';

export function Footer() {
  return (
    <footer className="border-t border-[#E7DFD3] bg-[#1F1B18] text-[#FAF8F5]">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 px-5 py-14 sm:px-8 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="font-serif text-2xl font-semibold tracking-tight text-white">
            {SITE_INFO.brandName}
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#D8CEC0]">
            Decoração personalizada de festas infantis, aniversários, chá revelação, chá de bebê e
            eventos especiais em Diadema – SP e região do ABC Paulista.
          </p>
          <p className="mt-4 text-xs text-[#C8A46B]">{SITE_INFO.hours}</p>
        </div>

        <div className="md:col-span-3">
          <h3 className="text-xs font-semibold tracking-wider text-[#C8A46B]">
            Navegação
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-[#D8CEC0]">
            <li>
              <a href="#inicio" className="transition-colors hover:text-white">
                Início
              </a>
            </li>
            <li>
              <a href="#sobre" className="transition-colors hover:text-white">
                Sobre nós
              </a>
            </li>
            <li>
              <a href="#servicos" className="transition-colors hover:text-white">
                Serviços
              </a>
            </li>
            <li>
              <a href="#galeria" className="transition-colors hover:text-white">
                Galeria
              </a>
            </li>
            <li>
              <a href="#depoimentos" className="transition-colors hover:text-white">
                Depoimentos
              </a>
            </li>
            <li>
              <a href="#orcamento" className="transition-colors hover:text-white">
                Solicitar orçamento
              </a>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <h3 className="text-xs font-semibold tracking-wider text-[#C8A46B]">
            Contato e localização
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-[#D8CEC0]">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C8A46B]" aria-hidden="true" />
              <span>{SITE_INFO.address}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-[#C8A46B]" aria-hidden="true" />
              <a
                href={SITE_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-white"
              >
                WhatsApp: {SITE_INFO.whatsappDisplay}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Instagram className="h-4 w-4 shrink-0 text-[#C8A46B]" aria-hidden="true" />
              <a
                href={SITE_INFO.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-white"
              >
                Instagram: {SITE_INFO.instagramHandle}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-[#C8A46B]" aria-hidden="true" />
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="transition-colors hover:text-white"
              >
                {SITE_INFO.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-2 px-5 py-5 text-xs text-[#B5AAA0] sm:flex-row sm:items-center sm:px-8">
          <p>© {new Date().getFullYear()} TakeDecor · Todos os direitos reservados.</p>
          <p>Diadema – SP · ABC Paulista</p>
        </div>
      </div>
    </footer>
  );
}
