import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SITE_INFO } from '../data/siteContent';
import {
  buildWhatsAppQuoteMessage,
  buildWhatsAppUrl,
  EVENT_TYPES,
  getTodayIsoDate,
  validateQuoteForm,
  type EventType,
  type QuoteFormInput,
} from '../utils/quote';

interface QuoteSelection {
  eventType: EventType | '';
  theme: string;
  nonce: number;
}

interface QuoteSectionProps {
  selection: QuoteSelection;
}

export function QuoteSection({ selection }: QuoteSectionProps) {
  const [formData, setFormData] = useState<QuoteFormInput>({
    clientName: '',
    eventType: selection.eventType,
    eventDate: '',
    location: '',
    theme: selection.theme,
  });

  const [errors, setErrors] = useState<Partial<Record<keyof QuoteFormInput, string>>>({});
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (selection.nonce === 0) return;
    setFormData((prev) => ({
      ...prev,
      eventType: selection.eventType || prev.eventType,
      theme: selection.theme || prev.theme,
    }));
    setSubmittedMessage(null);
    setErrors((prev) => ({
      ...prev,
      eventType: selection.eventType ? undefined : prev.eventType,
      theme: selection.theme ? undefined : prev.theme,
    }));
  }, [selection]);

  const todayIso = getTodayIsoDate();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateQuoteForm(formData, todayIso);

    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    const message = buildWhatsAppQuoteMessage(formData);
    setSubmittedMessage(message);
    setCopied(false);
  };

  const handleCopyMessage = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const whatsappUrl = submittedMessage ? buildWhatsAppUrl(submittedMessage) : SITE_INFO.whatsappHref;

  return (
    <section
      id="orcamento"
      aria-labelledby="orcamento-heading"
      className="border-t border-[#E7DFD3] bg-[#FAF8F5] py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#8C6A36]">
              Solicitar orçamento
            </p>
            <h2
              id="orcamento-heading"
              className="mt-3 font-serif text-3xl font-semibold leading-tight text-[#1F1B18] sm:text-4xl"
            >
              Conte os detalhes da sua festa e receba sua proposta pelo WhatsApp.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#5C534B]">
              Preencha o formulário ao lado com o tipo de comemoração, data e local. Montamos uma
              mensagem pronta para agilizar o atendimento da nossa equipe em Diadema.
            </p>
          </div>

          <div className="mt-10 space-y-4 border-t border-[#E7DFD3] pt-7 text-sm text-[#5C534B]">
            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#8C6A36]" aria-hidden="true" />
              <div>
                <p className="font-semibold text-[#1F1B18]">WhatsApp direto</p>
                <a
                  href={SITE_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#7A5A26] underline underline-offset-4 hover:text-[#1F1B18]"
                >
                  {SITE_INFO.whatsappDisplay}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8C6A36]" aria-hidden="true" />
              <div>
                <p className="font-semibold text-[#1F1B18]">Área de atendimento</p>
                <p>{SITE_INFO.serviceArea}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-xl border border-[#E7DFD3] bg-white p-6 sm:p-9">
            {submittedMessage ? (
              <div data-testid="quote-confirmation" className="space-y-6">
                <div>
                  <p className="text-xs font-semibold tracking-wider text-[#7A5A26]">
                    Solicitação pronta para envio
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-semibold text-[#1F1B18]">
                    Sua mensagem de orçamento foi preparada.
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5C534B]">
                    Clique no botão abaixo para abrir o WhatsApp da TakeDecor com todas as
                    informações já preenchidas.
                  </p>
                </div>

                <div className="rounded-lg border border-[#E7DFD3] bg-[#FAF8F5] p-4">
                  <div className="space-y-1.5 font-sans text-sm leading-relaxed text-[#1F1B18]">
                    {submittedMessage.split('\n').map((line, i) => {
                      if (!line.trim()) {
                        return <div key={i} className="h-1" />;
                      }
                      const boldMatch = /^\*([^*]+)\*\s*(.*)$/.exec(line);
                      if (boldMatch) {
                        return (
                          <p key={i}>
                            <span className="font-semibold text-[#1F1B18]">{boldMatch[1]}</span>{' '}
                            <span className="text-[#5C534B]">{boldMatch[2]}</span>
                          </p>
                        );
                      }
                      return <p key={i}>{line}</p>;
                    })}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#166534] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#14532D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#166534]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Enviar pelo WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[#E7DFD3] bg-white px-4 py-3 text-sm font-medium text-[#1F1B18] whitespace-nowrap transition-colors hover:bg-[#F3EDE4]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-[#166534]" aria-hidden="true" />
                        <span>Mensagem copiada</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>Copiar mensagem</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setSubmittedMessage(null)}
                    className="inline-flex min-h-[44px] items-center px-3 text-sm font-medium text-[#5C534B] underline underline-offset-4 hover:text-[#1F1B18]"
                  >
                    Editar informações
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="quote-name"
                      className="block text-sm font-medium text-[#1F1B18]"
                    >
                      Seu nome
                    </label>
                    <input
                      id="quote-name"
                      name="clientName"
                      type="text"
                      placeholder="Ex.: Mariana"
                      value={formData.clientName}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, clientName: e.target.value }))
                      }
                      className="mt-1.5 w-full rounded-md border border-[#D8CEC0] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#1F1B18] placeholder:text-[#8A7F74] focus:border-[#8C6A36] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="quote-event-type"
                      className="block text-sm font-medium text-[#1F1B18]"
                    >
                      Tipo de evento <span className="text-[#8C6A36]">*</span>
                    </label>
                    <select
                      id="quote-event-type"
                      name="eventType"
                      value={formData.eventType}
                      aria-invalid={Boolean(errors.eventType)}
                      onChange={(e) => {
                        setFormData((prev) => ({
                          ...prev,
                          eventType: e.target.value as EventType | '',
                        }));
                        setErrors((prev) => ({ ...prev, eventType: undefined }));
                      }}
                      className="mt-1.5 w-full rounded-md border border-[#D8CEC0] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#1F1B18] focus:border-[#8C6A36] focus:bg-white focus:outline-none"
                    >
                      <option value="">Selecione uma opção</option>
                      {EVENT_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                    {errors.eventType && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-[#991B1B]">
                        {errors.eventType}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="quote-date"
                      className="block text-sm font-medium text-[#1F1B18]"
                    >
                      Data do evento <span className="text-[#8C6A36]">*</span>
                    </label>
                    <input
                      id="quote-date"
                      name="eventDate"
                      type="date"
                      min={todayIso}
                      value={formData.eventDate}
                      aria-invalid={Boolean(errors.eventDate)}
                      onChange={(e) => {
                        setFormData((prev) => ({ ...prev, eventDate: e.target.value }));
                        setErrors((prev) => ({ ...prev, eventDate: undefined }));
                      }}
                      className="mt-1.5 w-full rounded-md border border-[#D8CEC0] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#1F1B18] focus:border-[#8C6A36] focus:bg-white focus:outline-none"
                    />
                    {errors.eventDate && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-[#991B1B]">
                        {errors.eventDate}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="quote-location"
                      className="block text-sm font-medium text-[#1F1B18]"
                    >
                      Local (bairro / cidade / salão) <span className="text-[#8C6A36]">*</span>
                    </label>
                    <input
                      id="quote-location"
                      name="location"
                      type="text"
                      placeholder="Ex.: Centro, Diadema - SP"
                      value={formData.location}
                      aria-invalid={Boolean(errors.location)}
                      onChange={(e) => {
                        setFormData((prev) => ({ ...prev, location: e.target.value }));
                        setErrors((prev) => ({ ...prev, location: undefined }));
                      }}
                      className="mt-1.5 w-full rounded-md border border-[#D8CEC0] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#1F1B18] placeholder:text-[#8A7F74] focus:border-[#8C6A36] focus:bg-white focus:outline-none"
                    />
                    {errors.location && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-[#991B1B]">
                        {errors.location}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="quote-theme"
                    className="block text-sm font-medium text-[#1F1B18]"
                  >
                    Tema desejado e cores <span className="text-[#8C6A36]">*</span>
                  </label>
                  <textarea
                    id="quote-theme"
                    name="theme"
                    rows={3}
                    placeholder="Ex.: Jardim encantado em bege, branco e dourado ou tema infantil específico"
                    value={formData.theme}
                    aria-invalid={Boolean(errors.theme)}
                    onChange={(e) => {
                      setFormData((prev) => ({ ...prev, theme: e.target.value }));
                      setErrors((prev) => ({ ...prev, theme: undefined }));
                    }}
                    className="mt-1.5 w-full rounded-md border border-[#D8CEC0] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#1F1B18] placeholder:text-[#8A7F74] focus:border-[#8C6A36] focus:bg-white focus:outline-none"
                  />
                  {errors.theme && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-[#991B1B]">
                      {errors.theme}
                    </p>
                  )}
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-md bg-[#1F1B18] px-6 py-3 text-sm font-semibold text-[#FAF8F5] transition-colors duration-150 hover:bg-[#3A322C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C6A36] sm:w-auto"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Gerar orçamento para WhatsApp</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
