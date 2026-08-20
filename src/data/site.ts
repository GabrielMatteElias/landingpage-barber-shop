export const site = {
  name: 'FERRO',
  descriptor: 'BARBER CLUB',
  tagline: 'CORTE. PRESENCA. IDENTIDADE.',
  phone: '5551998765432',
  whatsappMessage: 'Ola! Gostaria de agendar um horario no Ferro Barber Club.',
  instagram: 'https://instagram.com/ferrobarberclub',
  tiktok: 'https://tiktok.com/@ferrobarberclub',
  address: 'Rua Padre Chagas, 000, Moinhos de Vento, Porto Alegre - RS',
  maps: 'https://www.google.com/maps/search/?api=1&query=Rua+Padre+Chagas+Porto+Alegre',
  hours: [
    ['Seg - Sex', '09:00 - 20:00'],
    ['Sabado', '09:00 - 18:00'],
    ['Domingo', 'Fechado'],
  ],
  seo: {
    title: 'Ferro Barber Club | Barbearia premium em Porto Alegre',
    description: 'Cortes masculinos, barba e uma experiencia de cuidado no coracao de Moinhos de Vento, Porto Alegre.',
  },
};

export const services = [
  { id: 'corte', number: '01', name: 'Corte tradicional', short: 'Precisao, tesoura e acabamento sob medida.', duration: '45 min', price: 'R$ 70' },
  { id: 'combo', number: '02', name: 'Corte + barba', short: 'O ritual completo para sair alinhado do inicio ao fim.', duration: '60 min', price: 'R$ 110' },
  { id: 'barba', number: '03', name: 'Barba', short: 'Toalha quente, desenho e acabamento impecavel.', duration: '30 min', price: 'R$ 50' },
  { id: 'fade', number: '04', name: 'Degrade', short: 'Transicoes limpas e textura com personalidade.', duration: '50 min', price: 'R$ 80' },
  { id: 'executivo', number: '05', name: 'Corte executivo', short: 'Classico contemporaneo para uma presenca forte.', duration: '45 min', price: 'R$ 85' },
  { id: 'camuflagem', number: '06', name: 'Camuflagem capilar', short: 'Discreta, natural e pensada para o seu tom.', duration: '45 min', price: 'R$ 90' },
];

export const barbers = [
  { name: 'Lucas Martins', role: 'Master barber', specialty: 'Fades, classicos e acabamento personalizado.', image: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=700&q=85' },
  { name: 'Rafael Costa', role: 'Barbeiro', specialty: 'Barba, navalha e desenho de precisao.', image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=700&q=85' },
  { name: 'Theo Araujo', role: 'Barbeiro', specialty: 'Texturas, tesoura e visuais autorais.', image: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=700&q=85' },
];

export const gallery = [
  ['Navalha em acabamento de barba', 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=1200&q=85'],
  ['Corte masculino com textura', 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=900&q=85'],
  ['Detalhe do ritual de cuidado', 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=900&q=85'],
  ['Interior do Ferro Barber Club', 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=1200&q=85'],
  ['Ferramentas de precisao', 'https://images.unsplash.com/photo-1620331311520-246422fd82f9?auto=format&fit=crop&w=900&q=85'],
  ['Fade com acabamento limpo', 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=900&q=85'],
  ['Cadeira e luz quente', 'https://images.unsplash.com/photo-1599351431613-18ef1fdd27e1?auto=format&fit=crop&w=900&q=85'],
  ['Barba masculina', 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=900&q=85'],
];

export const testimonials = [
  ['Andre V.', 'O corte ficou exatamente como eu queria. Atendimento atento e ambiente impecavel.'],
  ['Marcelo R.', 'A melhor experiencia de barbearia que ja tive em Porto Alegre. Virei cliente.'],
  ['Gabriel N.', 'Precisao em cada detalhe, do cafe ao acabamento. O Ferro entendeu meu estilo.'],
  ['Henrique S.', 'Ambiente excelente, profissionais que dominam o oficio e um resultado consistente.'],
];
