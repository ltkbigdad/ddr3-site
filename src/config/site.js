// Fonte única de informações institucionais.
// Na Etapa 4, valores editáveis passam a vir do banco (site_settings);
// este arquivo continua como valor padrão (fallback).
export const siteConfig = {
  name: 'DDR3 Soluctions',
  slogan: 'Tecnologia que conecta pessoas, negócios e soluções.',
  url: import.meta.env.VITE_SITE_URL || 'https://ddr3soluctions.com.br',
  logo: '/assets/logo-ddr3.svg',
  logoHorizontal: '/assets/logo-ddr3-horizontal.svg',
  email: 'ddr3soluctions@gmail.com',
  whatsapp: {
    // formato: 55 + DDD + número, somente dígitos
    number: import.meta.env.VITE_WHATSAPP_NUMBER || '5524974035564',
  },
  social: {
    instagram: 'https://www.instagram.com/ddr3soluctions/',
  },
  // Place ID do Google (formato "ChIJ..."). Pendente: ver docs/PENDENCIAS.md
  googlePlaceId: import.meta.env.VITE_GOOGLE_PLACE_ID || '',
  serviceAreas: [
    'Barra do Piraí/RJ',
    'Valença/RJ',
    'Volta Redonda/RJ',
    'Barra Mansa/RJ',
    'Pinheiral/RJ',
    'Piraí/RJ',
  ],
  nav: [
    { to: '/', label: 'Início' },
    { to: '/solucoes-digitais', label: 'Soluções Digitais' },
    { to: '/assistencia-tecnica', label: 'Assistência Técnica' },
    { to: '/portfolio', label: 'Portfólio' },
    { to: '/sobre', label: 'Sobre Nós' },
    { to: '/contato', label: 'Contato' },
  ],
};
