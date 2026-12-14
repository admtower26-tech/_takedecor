import { MessageCircle } from 'lucide-react';
import { SITE_INFO } from '../data/siteContent';
import { buildWhatsAppUrl } from '../utils/quote';

export function WhatsAppFloatingButton() {
  const defaultHref = buildWhatsAppUrl(
    'Olá, TakeDecor! Gostaria de solicitar um orçamento de decoração.'
  );

  return (
    <a
      href={defaultHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Falar com a TakeDecor pelo WhatsApp ${SITE_INFO.whatsappDisplay}`}
      className="fixed right-4 bottom-4 z-40 inline-flex h-12 w-12 items-center justify-center gap-2 rounded-full bg-[#166534] text-sm font-semibold text-white shadow-lg transition-transform duration-150 hover:scale-[1.03] hover:bg-[#14532D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#166534] sm:right-6 sm:bottom-6 sm:w-auto sm:px-5"
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className="hidden whitespace-nowrap sm:inline">WhatsApp</span>
    </a>
  );
}
