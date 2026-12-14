import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE, SITE_INFO } from '../data/siteContent';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-[#1F1B18]"
    >
      <div className="relative min-h-[560px] lg:min-h-[660px] w-full">
        <div className="absolute inset-0">
          <ResilientImage
            src={HERO_IMAGE.url}
            alt={HERO_IMAGE.alt}
            loading="eager"
            fallbackTitle="TakeDecor · Decoração de Festas"
            className="h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#1F1B18]/88 via-[#1F1B18]/60 to-[#1F1B18]/20"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#1F1B18]/75 via-transparent to-[#1F1B18]/25"
          />
        </div>

        <div className="relative z-10 mx-auto flex min-h-[560px] lg:min-h-[660px] max-w-[1200px] flex-col justify-end px-5 py-14 sm:px-8 lg:justify-center lg:py-20">
          <div className="max-w-2xl">
            <p className="mb-4 text-xs sm:text-sm font-medium tracking-wide text-[#E8D5B5]">
              <span>Diadema – SP</span>
              <span className="mx-2" aria-hidden="true">
                ·
              </span>
              <span>Atendimento em todo o ABC Paulista</span>
            </p>

            <h1
              id="hero-heading"
              className="font-serif text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]"
            >
              {SITE_INFO.heroTitle}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#F3EDE4] sm:text-lg">
              {SITE_INFO.heroSubtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a
                href="#orcamento"
                className="inline-flex min-h-[44px] items-center gap-2.5 rounded-md bg-[#C8A46B] px-7 py-3.5 text-sm font-semibold text-[#1F1B18] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#D6B682] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Solicitar Orçamento</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#galeria"
                className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#FAF8F5] underline decoration-[#C8A46B]/70 underline-offset-8 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#E8D5B5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Ver decorações realizadas
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 bg-[#FAF8F5] text-[#1F1B18]">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 divide-y divide-[#E7DFD3] px-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-8">
          <div className="py-5 sm:pr-6">
            <p className="font-serif text-xl font-semibold text-[#1F1B18]">
              Projeto 100% personalizado
            </p>
            <p className="mt-1 text-sm text-[#5C534B]">
              Paleta, mobiliário e florais escolhidos para o seu espaço e ocasião.
            </p>
          </div>
          <div className="py-5 sm:px-6">
            <p className="font-serif text-xl font-semibold text-[#1F1B18]">
              Montagem e desmontagem
            </p>
            <p className="mt-1 text-sm text-[#5C534B]">
              Equipe própria pontual para você aproveitar cada momento sem preocupações.
            </p>
          </div>
          <div className="py-5 sm:pl-6">
            <p className="font-serif text-xl font-semibold text-[#1F1B18]">
              Diadema e ABC Paulista
            </p>
            <p className="mt-1 text-sm text-[#5C534B]">
              Atendimento em residências, salões de condomínio e buffets da região.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
