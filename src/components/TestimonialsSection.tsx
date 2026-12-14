import { Quote } from 'lucide-react';
import { SITE_INFO, TESTIMONIALS } from '../data/siteContent';

export function TestimonialsSection() {
  return (
    <section
      id="depoimentos"
      aria-labelledby="depoimentos-heading"
      className="border-t border-[#E7DFD3] bg-[#F3EDE4]/55 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#E7DFD3] pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#8C6A36]">
              Depoimentos de clientes
            </p>
            <h2
              id="depoimentos-heading"
              className="mt-3 font-serif text-3xl font-semibold leading-tight text-[#1F1B18] sm:text-4xl"
            >
              Histórias reais de quem celebrou com a TakeDecor.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#5C534B]">
            Avaliações reais autorizadas por clientes atendidos em Diadema e cidades vizinhas do
            ABC Paulista. Acompanhe também novos registros em{' '}
            <a
              href={SITE_INFO.instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#7A5A26] underline underline-offset-4 hover:text-[#1F1B18]"
            >
              {SITE_INFO.instagramHandle}
            </a>
            .
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <figure
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-[#E7DFD3] bg-white p-7"
            >
              <div>
                <Quote className="h-6 w-6 text-[#C8A46B]" aria-hidden="true" />
                <blockquote className="mt-4 text-sm leading-relaxed text-[#1F1B18] sm:text-[15px]">
                  “{item.quote}”
                </blockquote>
              </div>

              <figcaption className="mt-6 border-t border-[#E7DFD3] pt-5">
                <p className="font-serif text-lg font-semibold text-[#1F1B18]">
                  {item.author}
                </p>
                <p className="mt-0.5 text-xs text-[#5C534B]">
                  <span>{item.eventLabel}</span>
                  <span className="mx-1.5" aria-hidden="true">
                    ·
                  </span>
                  <span>{item.location}</span>
                </p>
                <p className="mt-2 text-xs font-medium text-[#7A5A26]">
                  {item.outcome}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
