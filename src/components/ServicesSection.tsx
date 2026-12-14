import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/siteContent';
import { type EventType } from '../utils/quote';

interface ServicesSectionProps {
  onSelectService: (eventType: EventType) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="servicos"
      aria-labelledby="servicos-heading"
      className="border-t border-[#E7DFD3] bg-[#FAF8F5] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#E7DFD3] pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#8C6A36]">
              Nossos serviços
            </p>
            <h2
              id="servicos-heading"
              className="mt-3 font-serif text-3xl font-semibold leading-tight text-[#1F1B18] sm:text-4xl"
            >
              Cenários pensados para cada fase da sua história.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#5C534B] sm:text-base">
            Escolha o formato da sua comemoração para iniciar um orçamento sob medida com a equipe
            TakeDecor.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12">
          {SERVICES.map((service, idx) => {
            const isFullWidth = idx === SERVICES.length - 1;
            const spanClass = isFullWidth
              ? 'md:col-span-2 lg:col-span-12 bg-[#F3EDE4]/70'
              : idx < 2
                ? 'lg:col-span-6 bg-[#F3EDE4]/70'
                : 'lg:col-span-4 bg-white';

            return (
              <article
                key={service.index}
                className={`flex flex-col justify-between rounded-xl border border-[#E7DFD3] p-7 transition-colors duration-150 hover:border-[#C8A46B] ${spanClass} ${
                  isFullWidth ? 'lg:flex-row lg:items-end lg:gap-12' : ''
                }`}
              >
                <div className={isFullWidth ? 'lg:max-w-2xl' : ''}>
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-serif text-2xl font-semibold tabular-nums text-[#8C6A36]">
                      {service.index}.
                    </span>
                    <span className="text-xs font-medium text-[#5C534B]">
                      {service.tagline}
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif text-2xl font-semibold text-[#1F1B18]">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#5C534B] sm:text-[15px]">
                    {service.description}
                  </p>
                </div>

                <div
                  className={
                    isFullWidth
                      ? 'mt-6 border-t border-[#E7DFD3] pt-5 lg:mt-0 lg:shrink-0 lg:border-t-0 lg:pt-0 lg:text-right'
                      : 'mt-6 border-t border-[#E7DFD3] pt-5'
                  }
                >
                  <p className="text-xs text-[#5C534B]">
                    {service.highlights.join(' · ')}
                  </p>

                  <button
                    type="button"
                    onClick={() => onSelectService(service.eventType)}
                    aria-label={`Solicitar orçamento para ${service.title.toLowerCase()}`}
                    className="mt-4 inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#7A5A26] whitespace-nowrap transition-colors duration-150 hover:text-[#1F1B18] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C6A36]"
                  >
                    <span>Solicitar orçamento</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
