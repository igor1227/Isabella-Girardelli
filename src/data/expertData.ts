export interface GalleryItem {
  id: string;
  url: string;
  alt: string;
  caption: string;
}

export interface TrustPoint {
  id: string;
  title: string;
  description: string;
  icon: 'graduation' | 'sparkles' | 'shield' | 'heart' | 'compass';
}

export interface ConsultationStep {
  number: string;
  title: string;
  description: string;
}

export const EXPERT_PROFILE = {
  name: 'Isabella Girardelli',
  title: 'Dentista formada pela USP',
  specialty: 'Odontologia Restauradora e Estética · Facetas em resina natural',
  cro: 'CROSP 124010',
  city: 'Campinas/SP',
  whatsappBaseUrl: 'https://wa.me/5519991200967',
  whatsappMessage:
    'Olá, Dra. Isabella! Vim pela sua página e gostaria de agendar minha primeira consulta gratuita.',
  instagramUrl: 'https://www.instagram.com/draisagirardelli/',
  instagramHandle: '@draisagirardelli',
} as const;

export const getWhatsAppLink = (customMessage?: string): string => {
  const message = customMessage ?? EXPERT_PROFILE.whatsappMessage;
  return `${EXPERT_PROFILE.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
};

export const EXPERT_IMAGES = {
  hero: 'https://i.imgur.com/YQAyFzj.png',
  authority: 'https://i.imgur.com/izI0xC8.png',
};

/**
 * Galeria principal de resultados reais (antes e depois / casos clínicos).
 * Para adicionar novas imagens no futuro, basta inserir um novo objeto neste array.
 */
export const RESULTS_GALLERY: GalleryItem[] = [
  {
    id: 'res-1',
    url: 'https://i.imgur.com/xSAAwmq.png',
    alt: 'Transformação estética com facetas em resina natural pela Dra. Isabella Girardelli',
    caption: 'Harmonia, textura e brilho natural em resina composta',
  },
  {
    id: 'res-2',
    url: 'https://i.imgur.com/aSCsPur.png',
    alt: 'Antes e depois de reabilitação estética com facetas em resina em Campinas',
    caption: 'Reequilíbrio das proporções dentais sem aspecto artificial',
  },
  {
    id: 'res-3',
    url: 'https://i.imgur.com/XsK4HZX.png',
    alt: 'Resultado de facetas em resina natural preservando anatomia dental',
    caption: 'Translucidez incisal e acabamento anatômico individualizado',
  },
  {
    id: 'res-4',
    url: 'https://i.imgur.com/JkxXBEi.png',
    alt: 'Sorriso restaurado com resina natural pela Dra. Isabella Girardelli',
    caption: 'Correção de forma e cor mantendo a leveza do sorriso',
  },
  {
    id: 'res-5',
    url: 'https://i.imgur.com/v7pIZyv.png',
    alt: 'Caso clínico de odontologia estética com resina composta natural',
    caption: 'Alinhamento visual e fechamento de pequenos espaços em resina',
  },
  {
    id: 'res-6',
    url: 'https://i.imgur.com/fYDJMwO.png',
    alt: 'Detalhe de facetas em resina natural com textura realista',
    caption: 'Estratificação artesanal respeitando a cor natural dos dentes',
  },
  {
    id: 'res-7',
    url: 'https://i.imgur.com/0Isr43V.png',
    alt: 'Antes e depois de restauração estética conservadora em resina pela Dra. Isabella Girardelli',
    caption: 'Restauração estética com mínimo desgaste e integração natural ao sorriso',
  },
  {
    id: 'res-8',
    url: 'https://i.imgur.com/WpZmv20.png',
    alt: 'Acabamento estético em resina composta realizado pela Dra. Isabella Girardelli',
    caption: 'Polimento de alto brilho e transição imperceptível junto à gengiva',
  },
];

export const ABOUT_BULLETS: string[] = [
  'Graduada em Odontologia pela USP, com foco em Odontologia Restauradora e Estética.',
  'Facetas em resina esculpidas diretamente por mim, camada por camada, para parecerem dentes reais.',
  'Atendimento 100% pessoal em Campinas/SP — você conversa e trata comigo do primeiro contato ao polimento final.',
  'Planejamento conservador que respeita a estrutura saudável do seu dente, sem desgastes desnecessários.',
];

export const TRUST_POINTS: TrustPoint[] = [
  {
    id: 'usp',
    title: 'Formação sólida pela USP',
    description:
      'Base científica rigorosa aplicada a cada diagnóstico, unindo saúde bucal e estética de longa duração.',
    icon: 'graduation',
  },
  {
    id: 'natural',
    title: 'Estética que não parece artificial',
    description:
      'Trabalho cor, textura e translucidez de forma artesanal para que ninguém diga que você colocou facetas.',
    icon: 'sparkles',
  },
  {
    id: 'conservador',
    title: 'Preservação dos seus dentes',
    description:
      'Priorizo a odontologia minimamente invasiva, mantendo a estrutura natural sempre que possível.',
    icon: 'shield',
  },
  {
    id: 'direto',
    title: 'Atendimento direto comigo',
    description:
      'Nada de passar por vários profissionais diferentes. Eu avalio, planejo e executo o seu sorriso.',
    icon: 'heart',
  },
  {
    id: 'clareza',
    title: 'Transparência desde o início',
    description:
      'Na consulta gratuita você entende o que é indicado para o seu caso, sem pressa ou pressão.',
    icon: 'compass',
  },
];

export const CONSULTATION_STEPS: ConsultationStep[] = [
  {
    number: '01',
    title: 'Você me chama no WhatsApp',
    description:
      'Clique no botão abaixo e me conte brevemente o que mais incomoda hoje no seu sorriso.',
  },
  {
    number: '02',
    title: 'Escolhemos seu melhor horário',
    description:
      'Combinamos um horário tranquilo para você vir ao consultório em Campinas/SP, sem fila de espera.',
  },
  {
    number: '03',
    title: 'Avaliação gratuita e plano real',
    description:
      'Examino seus dentes pessoalmente, tiro todas as suas dúvidas e mostro o que faz sentido para você — sem compromisso.',
  },
];
