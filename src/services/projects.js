// Camada de dados do portfólio. Etapa 4: trocar por consulta ao Supabase
// (tabela projects, status = 'published'). Enquanto não há projetos cadastrados,
// retorna lista vazia: nada é inventado.

const projects = [
  
  {
    id: 'site da escola Team K-Ki',          // único para cada projeto
    category: 'digital',             // 'digital' ou 'tecnica'
    title: 'Escola Team K-Ki',
    description: 'Site institucional da escola de jiu-jitsu Team k-Ki.',
    date: '2026-12-28',              // ano-mês-dia
    cover: '/assets/imagens/projetos/cover-team-kki.png',
    images: [
      { url: '/assets/imagens/projetos/cover-team-kki.png', alt: 'Tela inicial do cardápio' },
    ],
    details: 'Desafio, solução e tecnologias usadas.',
    link: 'https://site-team-kki.vercel.app/',
  },
  
];

export async function listPublishedProjects() {
  return projects;
}

