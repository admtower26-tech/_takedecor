export const WHATSAPP_NUMBER = '5511945868278';
export const WHATSAPP_DISPLAY = '(11) 94586-8278';

export const EVENT_TYPES = [
  'Decoração de aniversários',
  'Festas infantis',
  'Chá revelação',
  'Chá de bebê',
  'Eventos especiais',
  'Decorações personalizadas',
] as const;

export type EventType = (typeof EVENT_TYPES)[number];

export const GALLERY_CATEGORIES = [
  'Todos',
  'Aniversários',
  'Infantil',
  'Chá Revelação & Bebê',
  'Eventos Especiais',
] as const;

export type GalleryCategory = (typeof GALLERY_CATEGORIES)[number];

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'Todos'>;
  eventType: EventType;
  location: string;
  palette: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  featured?: boolean;
}

export interface QuoteFormInput {
  clientName: string;
  eventType: EventType | '';
  eventDate: string;
  location: string;
  theme: string;
}

export interface QuoteValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof QuoteFormInput, string>>;
}

export function getTodayIsoDate(now: Date = new Date()): string {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatDateBR(isoDate: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate.trim());
  if (!match) return isoDate;
  const [, year, month, day] = match;
  return `${day}/${month}/${year}`;
}

export function validateQuoteForm(
  input: QuoteFormInput,
  referenceDateIso: string = getTodayIsoDate()
): QuoteValidationResult {
  const errors: Partial<Record<keyof QuoteFormInput, string>> = {};

  if (!input.eventType) {
    errors.eventType = 'Selecione o tipo de evento.';
  }

  if (!input.eventDate || !/^\d{4}-\d{2}-\d{2}$/.test(input.eventDate)) {
    errors.eventDate = 'Informe a data prevista do evento.';
  } else if (input.eventDate < referenceDateIso) {
    errors.eventDate = 'Escolha uma data igual ou posterior a hoje.';
  }

  if (!input.location || input.location.trim().length < 3) {
    errors.location = 'Informe o bairro, cidade ou espaço do evento.';
  }

  if (!input.theme || input.theme.trim().length < 3) {
    errors.theme = 'Descreva o tema ou a paleta de cores desejada.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildWhatsAppQuoteMessage(input: QuoteFormInput): string {
  const greetingName = input.clientName.trim();
  const header = greetingName
    ? `Olá, TakeDecor! Meu nome é ${greetingName} e gostaria de solicitar um orçamento.`
    : 'Olá, TakeDecor! Gostaria de solicitar um orçamento para decoração.';

  const lines = [
    header,
    '',
    `*Tipo de evento:* ${input.eventType}`,
    `*Data prevista:* ${formatDateBR(input.eventDate)}`,
    `*Local:* ${input.location.trim()}`,
    `*Tema desejado:* ${input.theme.trim()}`,
    '',
    'Aguardo seu retorno com a disponibilidade e proposta personalizada.',
  ];

  return lines.join('\n');
}

export function buildWhatsAppUrl(
  message: string,
  phone: string = WHATSAPP_NUMBER
): string {
  const cleanPhone = phone.replace(/\D/g, '');
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export function filterGalleryItems(
  items: GalleryItem[],
  category: GalleryCategory
): GalleryItem[] {
  if (category === 'Todos') return items;
  return items.filter((item) => item.category === category);
}
