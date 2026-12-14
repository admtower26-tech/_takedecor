import { ABOUT_IMAGE } from '../data/siteContent';
import { ResilientImage } from './ResilientImage';

export function AboutSection() {
  return (
    <section
      id="sobre"
      aria-labelledby="sobre-heading"
      className="border-t border-[#E7DFD3] bg-white py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-stretch gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6">
          <div className="h-full min-h-[340px] overflow-hidden rounded-xl border border-[#E7DFD3] bg-[#F3EDE4]">
            <ResilientImage
              src={ABOUT_IMAGE.url}
              alt={ABOUT_IMAGE.alt}
              fallbackTitle="Ateliê TakeDecor"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="flex flex-col justify-center lg:col-span-6">
          <p className="text-xs font-semibold tracking-wider text-[#8C6A36]">
            Sobre nós · Diadema – SP
          </p>

          <h2
            id="sobre-heading"
            className="mt-3 font-serif text-3xl font-semibold leading-tight text-[#1F1B18] sm:text-4xl"
          >
            Decoração personalizada com delicadeza, equilíbrio e propósito.
          </h2>

          <p className="mt-5 text-base leading-relaxed text-[#5C534B]">
            A TakeDecor nasceu em Diadema com a proposta de criar cenários que traduzem a essência
            de cada celebração. Acreditamos que uma festa memorável nasce do encontro entre
            proporções harmônicas, materiais de qualidade e respeito à história de quem celebra.
          </p>

          <p className="mt-4 text-base leading-relaxed text-[#5C534B]">
            Trabalhamos com acervo selecionado em tons neutros, dourado suave e paletas pastéis,
            combinando painéis contemporâneos, arranjos florais e balões orgânicos para atender
            eventos intimistas em casa ou grandes recepções em toda a região do ABC Paulista.
          </p>

          <dl className="mt-8 grid grid-cols-1 gap-6 border-t border-[#E7DFD3] pt-7 sm:grid-cols-2">
            <div>
              <dt className="font-serif text-lg font-semibold text-[#1F1B18]">
                Curadoria sob medida
              </dt>
              <dd className="mt-1 text-sm leading-relaxed text-[#5C534B]">
                Adaptamos cores, texturas e medidas ao ambiente exato da sua festa.
              </dd>
            </div>
            <div>
              <dt className="font-serif text-lg font-semibold text-[#1F1B18]">
                Cuidado do início ao fim
              </dt>
              <dd className="mt-1 text-sm leading-relaxed text-[#5C534B]">
                Alinhamento prévio pelo WhatsApp, entrega pontual e desmontagem no horário combinado.
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
