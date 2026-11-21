// Conteúdo padrão (fallback). Na Etapa 4 passa a ser editável pelo painel (Supabase).
// Somente serviços confirmados no briefing. Sem preços.
const s = (icon, name, description, benefits) => ({ icon, name, description, benefits });

export const digitalCategories = [
  { id: 'sites', title: 'Criação de Sites', icon: 'Globe', services: [
    s('Building2', 'Sites institucionais', 'Apresente sua empresa com um site profissional e fácil de navegar.', ['Mais credibilidade', 'Informações sempre acessíveis']),
    s('Rocket', 'Landing pages', 'Páginas objetivas para divulgar um produto, serviço ou campanha.', ['Foco em um único objetivo', 'Contato direto pelo WhatsApp']),
    s('Palette', 'Sites personalizados', 'Projetos desenvolvidos conforme a sua necessidade e identidade.', ['Solução sob medida', 'Identidade visual preservada']),
    s('Smartphone', 'Sites responsivos', 'Visual e funcionamento adaptados a celulares, tablets e computadores.', ['Boa experiência em qualquer tela', 'Melhor leitura e navegação']),
  ]},
  { id: 'wordpress', title: 'WordPress', icon: 'Blocks', services: [
    s('Blocks', 'Desenvolvimento de sites WordPress', 'Sites em WordPress que você mesmo consegue atualizar.', ['Edição de conteúdo simples', 'Estrutura flexível']),
    s('Paintbrush', 'Personalização', 'Ajustes de layout, recursos e aparência em sites já existentes.', ['Visual alinhado à sua marca', 'Recursos conforme sua necessidade']),
    s('ArrowRightLeft', 'Migração de sites', 'Mudança do seu site para outra hospedagem ou domínio.', ['Processo organizado', 'Cuidado com o conteúdo existente']),
    s('Wrench', 'Manutenção', 'Acompanhamento e atualizações para manter o site funcionando bem.', ['Site mais estável', 'Suporte quando precisar']),
    s('Gauge', 'Otimização de desempenho', 'Melhorias para o site carregar de forma mais rápida.', ['Navegação mais ágil', 'Melhor experiência do visitante']),
  ]},
  { id: 'sistemas', title: 'Sistemas e Aplicações', icon: 'AppWindow', services: [
    s('AppWindow', 'Sistemas web personalizados', 'Sistemas criados para a rotina do seu negócio.', ['Menos tarefas manuais', 'Acesso pelo navegador']),
    s('LayoutDashboard', 'Painéis administrativos', 'Áreas restritas para você gerenciar o conteúdo e as informações.', ['Controle em um só lugar', 'Acesso protegido']),
    s('ClipboardList', 'Aplicações para gerenciamento', 'Ferramentas para organizar controles, cadastros e processos.', ['Informações organizadas', 'Mais clareza na gestão']),
    s('Puzzle', 'Desenvolvimento de funcionalidades específicas', 'Recursos novos para um sistema ou site que você já tem.', ['Evolua o que já existe', 'Foco no que você precisa']),
  ]},
  { id: 'infra', title: 'Infraestrutura e Tecnologia', icon: 'Server', services: [
    s('Server', 'Configuração de servidores', 'Preparação do ambiente onde seu site ou sistema vai funcionar.', ['Ambiente configurado corretamente', 'Base para crescer']),
    s('Cloud', 'Hospedagem', 'Orientação e configuração da hospedagem do seu projeto.', ['Site no ar com segurança', 'Escolha adequada ao seu caso']),
    s('ArrowRightLeft', 'Migração de hospedagem', 'Troca de hospedagem com planejamento.', ['Menos riscos na mudança', 'Processo acompanhado']),
    s('Database', 'Banco de dados', 'Estruturação e organização das informações do seu sistema.', ['Dados organizados', 'Consultas mais confiáveis']),
    s('Plug', 'APIs', 'Criação e uso de APIs para conectar serviços.', ['Dados trocados automaticamente', 'Mais praticidade']),
    s('Network', 'Integrações entre sistemas', 'Conexão entre ferramentas que a sua empresa já usa.', ['Menos retrabalho', 'Informação integrada']),
  ]},
  { id: 'presenca', title: 'Presença Digital', icon: 'TrendingUp', services: [
    s('Search', 'SEO', 'Estrutura do site pensada para ser encontrado em buscas.', ['Melhor organização do conteúdo', 'Base para ser encontrado']),
    s('SearchCheck', 'Otimização para mecanismos de busca', 'Ajustes técnicos e de conteúdo para os buscadores.', ['Páginas bem estruturadas', 'Boas práticas aplicadas']),
    s('MapPinned', 'Configuração do Perfil da Empresa no Google', 'Seu negócio com informações corretas no Google e no Maps.', ['Mais visibilidade local', 'Dados de contato atualizados']),
    s('Sparkles', 'Melhorias na presença digital', 'Revisão do que sua empresa mostra na internet.', ['Imagem mais profissional', 'Comunicação mais clara']),
  ]},
];

export const tecnicaCategories = [
  { id: 'software', title: 'Formatação e Software', icon: 'HardDrive', services: [
    s('HardDrive', 'Formatação de computadores', 'Reinstalação do sistema para o equipamento voltar a funcionar bem.', ['Sistema limpo e organizado', 'Equipamento pronto para uso']),
    s('Monitor', 'Instalação do Windows', 'Instalação e configuração inicial do Windows.', ['Sistema configurado', 'Atualizações em dia']),
    s('Download', 'Instalação de drivers', 'Drivers corretos para cada componente do equipamento.', ['Hardware reconhecido', 'Melhor funcionamento']),
    s('Package', 'Instalação de programas', 'Instalação dos programas que você precisa no dia a dia.', ['Tudo pronto para usar', 'Configuração básica incluída']),
    s('Stethoscope', 'Diagnóstico de problemas', 'Avaliação técnica para identificar a causa do problema.', ['Orçamento antes da execução', 'Explicação clara do que foi encontrado']),
    s('ShieldCheck', 'Remoção de vírus e softwares indesejados', 'Limpeza de programas maliciosos e indesejados.', ['Equipamento mais seguro', 'Uso mais tranquilo']),
  ]},
  { id: 'limpeza', title: 'Limpeza e Manutenção', icon: 'Fan', services: [
    s('Fan', 'Limpeza interna de computadores', 'Remoção de poeira e verificação dos componentes.', ['Ajuda na ventilação', 'Cuidado com o equipamento']),
    s('Laptop', 'Limpeza interna de notebooks', 'Limpeza interna feita com cuidado e ferramentas adequadas.', ['Equipamento mais conservado', 'Verificação geral']),
    s('Thermometer', 'Troca de pasta térmica', 'Substituição da pasta térmica do processador.', ['Auxilia no controle de temperatura', 'Manutenção preventiva']),
    s('CalendarCheck', 'Manutenção preventiva', 'Revisão periódica para evitar problemas futuros.', ['Prevenção de falhas', 'Mais vida útil ao equipamento']),
  ]},
  { id: 'montagem', title: 'Montagem de Computadores', icon: 'Cpu', services: [
    s('Cpu', 'Montagem de computadores', 'Montagem completa a partir das peças escolhidas.', ['Montagem cuidadosa', 'Peças compatíveis entre si']),
    s('Cable', 'Organização de cabos', 'Cabos organizados para melhor aparência e circulação de ar.', ['Visual limpo', 'Manutenção mais fácil']),
    s('Boxes', 'Instalação de componentes', 'Instalação correta de cada peça do computador.', ['Encaixe e fixação corretos', 'Menos risco de danos']),
    s('Settings2', 'Configuração inicial', 'Sistema e ajustes básicos para começar a usar.', ['Pronto para uso', 'Ajustes essenciais feitos']),
    s('ClipboardCheck', 'Testes de funcionamento', 'Testes para confirmar que tudo está funcionando.', ['Verificação antes da entrega', 'Mais segurança ao usar']),
  ]},
  { id: 'upgrades', title: 'Upgrades e Melhorias', icon: 'Zap', services: [
    s('HardDrive', 'Instalação de SSD', 'Troca ou adição de SSD para um equipamento mais ágil.', ['Inicialização mais rápida', 'Abertura de programas mais ágil']),
    s('MemoryStick', 'Instalação de memória RAM', 'Aumento de memória conforme o seu equipamento permite.', ['Mais fôlego para multitarefa', 'Compatibilidade verificada']),
    s('MonitorCog', 'Instalação de placas de vídeo', 'Instalação e configuração de placa de vídeo.', ['Melhor desempenho gráfico', 'Drivers instalados']),
    s('PlugZap', 'Substituição de fontes', 'Troca de fonte de alimentação com potência adequada.', ['Alimentação adequada', 'Componentes protegidos']),
    s('Puzzle', 'Instalação de outros componentes compatíveis', 'Outros componentes, após verificar a compatibilidade.', ['Verificação antes da compra', 'Instalação cuidadosa']),
  ]},
];

export const tecnicaAtendimento = [
  { icon: 'Home', title: 'Atendimento em domicílio' },
  { icon: 'Truck', title: 'Retirada de equipamentos' },
  { icon: 'PackageCheck', title: 'Entrega após conclusão' },
  { icon: 'Stethoscope', title: 'Avaliação técnica' },
  { icon: 'FileText', title: 'Orçamento antes da execução' },
];

export const differentials = [
  { icon: 'HeartHandshake', title: 'Atendimento personalizado', text: 'Você fala direto com quem vai executar o serviço.' },
  { icon: 'Ruler', title: 'Soluções sob medida', text: 'Cada projeto parte da sua necessidade, não de um pacote fechado.' },
  { icon: 'Eye', title: 'Transparência nos serviços', text: 'Você sabe o que será feito antes da execução.' },
  { icon: 'Home', title: 'Atendimento em domicílio', text: 'Assistência técnica na sua casa ou empresa, nas cidades atendidas.' },
  { icon: 'Truck', title: 'Retirada e entrega de equipamentos', text: 'Buscamos e devolvemos o equipamento após o serviço.' },
  { icon: 'BadgeCheck', title: 'Compromisso com qualidade', text: 'Cuidado em cada etapa, do diagnóstico à entrega.' },
];

// Textos institucionais. Missão, visão e valores são uma proposta inicial: revise.
export const about = {
  intro: [
    'A DDR3 Soluctions é uma empresa de tecnologia dedicada a oferecer soluções digitais e serviços de assistência técnica, unindo conhecimento técnico, inovação e atendimento personalizado.',
    'Nosso propósito é simplificar o acesso à tecnologia, ajudando pessoas e negócios a encontrar soluções eficientes para suas necessidades.',
  ],
  mission: 'Simplificar o acesso à tecnologia, oferecendo soluções digitais e assistência técnica com clareza, cuidado e atendimento próximo.',
  vision: 'Ser reconhecida como uma empresa de tecnologia confiável, que conecta pessoas e negócios às soluções certas.',
  values: ['Transparência', 'Atendimento personalizado', 'Conhecimento técnico', 'Compromisso com qualidade', 'Respeito ao cliente'],
};
