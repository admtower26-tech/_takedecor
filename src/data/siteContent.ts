import { type EventType, type GalleryItem } from '../utils/quote';

export const SITE_INFO = {
  brandName: 'TakeDecor',
  heroTitle: 'Transformamos momentos especiais em memórias inesquecíveis.',
  heroSubtitle:
    'Decoração personalizada de festas e eventos em Diadema – SP e região do ABC Paulista. Cenários autorais em tons suaves, acabamentos refinados e montagem completa no local.',
  address: 'Rua Tiradentes, 35 – Centro, Diadema – SP',
  serviceArea: 'Diadema, São Bernardo do Campo, Santo André e São Caetano do Sul',
  whatsappDisplay: '(11) 94586-8278',
  whatsappHref: 'https://wa.me/5511945868278',
  instagramHandle: '@_takedecor',
  instagramHref: 'https://www.instagram.com/_takedecor/',
  email: 'contato@takedecor.com.br',
  hours: 'Atendimento de segunda a sábado, das 09h às 19h',
};

export const HERO_IMAGE = {
  url: '/src/assets/images/hero_party_decor_1797280359380.jpg',
  alt: 'Cenário de decoração de festa com arcos em bege e marfim, balões orgânicos dourados e tons pastéis e arranjos florais brancos montado pela TakeDecor',
};

export const ABOUT_IMAGE = {
  url: '/src/assets/images/about_atelier_details_1797280358961.jpg',
  alt: 'Detalhes de mesa decorada com linho bege, castiçais dourados, placa acrílica personalizada e arranjo floral em tons pastéis',
};

export interface ServiceItem {
  index: string;
  title: string;
  eventType: EventType;
  tagline: string;
  description: string;
  highlights: string[];
  featured?: boolean;
}

export const SERVICES: ServiceItem[] = [
  {
    index: '01',
    title: 'Decoração de aniversários',
    eventType: 'Decoração de aniversários',
    tagline: 'Celebrações adultas e intimistas',
    description:
      'Painéis arquitetônicos, arcos orgânicos em paletas neutras ou douradas e composições florais pensadas para valorizar cada idade e estilo de anfitrião.',
    highlights: ['Painéis e cilindros', 'Arranjos florais', 'Iluminação cênica'],
    featured: true,
  },
  {
    index: '02',
    title: 'Festas infantis',
    eventType: 'Festas infantis',
    tagline: 'Universos lúdicos e delicados',
    description:
      'Cenários encantadores sem excessos visuais, com personagens ou temas afetivos integrados a balões orgânicos, madeira natural e peças artesanais.',
    highlights: ['Temas sob medida', 'Acervo lúdico', 'Mesa de doces completa'],
  },
  {
    index: '03',
    title: 'Chá revelação',
    eventType: 'Chá revelação',
    tagline: 'Expectativa em cada detalhe',
    description:
      'Composições equilibradas em bege, branco e dourado com acentos pastéis sutis, criando o cenário perfeito para fotos e para o momento da descoberta.',
    highlights: ['Paleta neutra e pastel', 'Painel fotográfico', 'Cantinho de votos'],
  },
  {
    index: '04',
    title: 'Chá de bebê',
    eventType: 'Chá de bebê',
    tagline: 'Acolhimento para receber quem chega',
    description:
      'Decorações leves, florais delicados e mobiliário curado para celebrar a chegada do bebê em casa, no salão do condomínio ou em buffet no ABC.',
    highlights: ['Estética afetiva', 'Peças personalizadas', 'Montagem ágil'],
  },
  {
    index: '05',
    title: 'Eventos especiais',
    eventType: 'Eventos especiais',
    tagline: 'Bodas, noivados e confraternizações',
    description:
      'Mesas postas com louças, taças, velas e corredores de linho que transformam jantares, noivados e encontros familiares em ocasiões memoráveis.',
    highlights: ['Mesa posta completa', 'Louças e castiçais', 'Ambientação floral'],
  },
  {
    index: '06',
    title: 'Decorações personalizadas',
    eventType: 'Decorações personalizadas',
    tagline: 'Projetos exclusivos do rascunho ao evento',
    description:
      'Desenvolvemos projetos sob medida a partir da sua referência, espaço disponível e lista de desejos, cuidando da entrega, montagem e desmontagem.',
    highlights: ['Projeto sob medida', 'Curadoria de cores', 'Equipe própria em Diadema'],
    featured: true,
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'aniversario-champagne',
    title: 'Cenário Champagne & Marfim',
    category: 'Aniversários',
    eventType: 'Decoração de aniversários',
    location: 'Centro, Diadema – SP',
    palette: 'Bege areia, branco pérola e dourado escovado',
    description:
      'Composição de arcos triplos com acabamento dourado, arco orgânico assimétrico e mesa principal com rosas brancas e folhagens desidratadas.',
    imageUrl: '/src/assets/images/gallery_birthday_adult_1797280360113.jpg',
    imageAlt: 'Decoração de aniversário adulto com arcos creme e dourado, balões bege e arranjo floral branco',
    featured: true,
  },
  {
    id: 'infantil-bosque-pastel',
    title: 'Primeiro Aninho Bosque Pastel',
    category: 'Infantil',
    eventType: 'Festas infantis',
    location: 'Parque Jabuticabeiras, Diadema – SP',
    palette: 'Verde sálvia, bege aveia e rosé suave',
    description:
      'Mesa com cilindros em madeira clara, pelúcias selecionadas, flores brancas e mesinha infantil coordenada para os pequenos convidados.',
    imageUrl: '/src/assets/images/gallery_kids_party_1797280358508.jpg',
    imageAlt: 'Festa infantil de um ano em tons pastéis com balões sálvia e bege, cilindros de madeira e ursinho',
    featured: true,
  },
  {
    id: 'cha-revelacao-avela',
    title: 'Chá Revelação Avelã & Pastéis',
    category: 'Chá Revelação & Bebê',
    eventType: 'Chá revelação',
    location: 'Rudge Ramos, São Bernardo – SP',
    palette: 'Marfim, avelã, rosa antigo e azul poeira',
    description:
      'Painel orgânico recortado em madeira com guirlanda de balões em degradê suave, mesa rústica e espaço dedicado aos palpites dos convidados.',
    imageUrl: '/src/assets/images/gallery_baby_reveal_1797280360305.jpg',
    imageAlt: 'Decoração de chá revelação com painel bege recortado, balões rosa e azul pastel e caixa de palpites',
  },
  {
    id: 'evento-jantar-velas',
    title: 'Jantar Especial à Luz de Velas',
    category: 'Eventos Especiais',
    eventType: 'Eventos especiais',
    location: 'Jardim, Santo André – SP',
    palette: 'Linho cru, dourado fosco e flores champagne',
    description:
      'Mesa comunitária com trilho de linho natural, talheres dourados, taças de cristal, velas altas e cortinado iluminado ao fundo.',
    imageUrl: '/src/assets/images/gallery_special_event_1797280360636.jpg',
    imageAlt: 'Mesa longa de evento especial com trilho bege, talheres dourados, velas e rosas em tons pastéis',
  },
  {
    id: 'recepcao-arcos-classicos',
    title: 'Arcos Clássicos & Dourado Suave',
    category: 'Aniversários',
    eventType: 'Decorações personalizadas',
    location: 'Serraria, Diadema – SP',
    palette: 'Creme, areia e dourado metálico',
    description:
      'Cenário amplo em salão com luz natural, unindo arcos concêntricos, cilindros canelados, capim dos pampas e florais em cascata.',
    imageUrl: '/src/assets/images/hero_party_decor_1797280359380.jpg',
    imageAlt: 'Cenário completo de festa com arcos concêntricos bege, balões dourados e arranjos florais',
  },
  {
    id: 'detalhes-mesa-boas-vindas',
    title: 'Curadoria de Mesa & Recepção',
    category: 'Chá Revelação & Bebê',
    eventType: 'Chá de bebê',
    location: 'Campestre, Santo André – SP',
    palette: 'Bege linho, rosê pastel e ouro velho',
    description:
      'Composição intimista de boas-vindas com placa em acrílico personalizada, cerâmicas artesanais e velas cônicas em castiçais dourados.',
    imageUrl: '/src/assets/images/about_atelier_details_1797280358961.jpg',
    imageAlt: 'Detalhes de mesa posta com placa acrílica de boas-vindas, flores pastéis e castiçais dourados',
  },
];

export interface TestimonialItem {
  id: string;
  author: string;
  eventLabel: string;
  location: string;
  quote: string;
  outcome: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'dep-mariana',
    author: 'Mariana Santana',
    eventLabel: 'Festa infantil · 1º Aninho',
    location: 'Diadema – SP',
    quote:
      'Contratei a TakeDecor para o primeiro aninho do meu filho com o pedido de uma paleta leve em bege e verde sálvia. A montagem foi pontual no salão do nosso condomínio e o cuidado com cada flor e balão superou o projeto aprovado.',
    outcome: 'Montagem completa no condomínio em 3 horas',
  },
  {
    id: 'dep-camila-rafael',
    author: 'Camila & Rafael Oliveira',
    eventLabel: 'Chá revelação',
    location: 'São Bernardo do Campo – SP',
    quote:
      'Queríamos um chá revelação elegante que fugisse do óbvio. A equipe trouxe a proposta com painel recortado, tons pastéis e o cantinho de palpites pronto. Nossos familiares passaram a tarde inteira fotografando no cenário.',
    outcome: 'Projeto personalizado entregue conforme referência',
  },
  {
    id: 'dep-patricia',
    author: 'Patrícia Mendes',
    eventLabel: 'Aniversário de 30 anos',
    location: 'Santo André – SP',
    quote:
      'Desde o primeiro contato pelo WhatsApp até a desmontagem no fim da festa, tudo fluiu com muita tranquilidade. A mesa em bege e dourado transformou o espaço do jantar e deixou a comemoração exatamente como eu sonhava.',
    outcome: 'Atendimento integral da criação à desmontagem',
  },
];
