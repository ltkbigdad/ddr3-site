import { useMemo, useState } from 'react';
import styled from 'styled-components';
import { media } from '../../styles/theme';
import Seo from '../../components/common/Seo';
import Section from '../../components/common/Section';
import WhatsAppButton from '../../components/common/WhatsAppButton';
import StateMessage from '../../components/common/StateMessage';
import ProjectCard from '../../components/portfolio/ProjectCard';
import ProjectDialog from '../../components/portfolio/ProjectDialog';
import useProjects from '../../hooks/useProjects';

const FILTERS = [
  { id: 'all', label: 'Todos' },
  { id: 'digital', label: 'Soluções Digitais' },
  { id: 'tecnica', label: 'Assistência Técnica' },
];
const Tabs = styled.div`
  display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 28px;
  button { min-height: 44px; padding: 8px 20px; border-radius: ${({ theme }) => theme.radius.pill};
    border: 2px solid ${({ theme }) => theme.colors.black}; background: transparent; color: inherit; font-weight: 600; }
  button[aria-pressed='true'] { background: ${({ theme }) => theme.colors.yellow}; border-color: ${({ theme }) => theme.colors.yellow}; }
`;
const Grid = styled.div`display: grid; gap: 20px; ${media.sm} { grid-template-columns: repeat(2, 1fr); } ${media.lg} { grid-template-columns: repeat(3, 1fr); }`;

export default function Portfolio() {
  const { status, projects } = useProjects();
  const [filter, setFilter] = useState('all');
  const [open, setOpen] = useState(null);
  const shown = useMemo(() => (filter === 'all' ? projects : projects.filter((p) => p.category === filter)), [projects, filter]);

  return (
    <>
      <Seo title="Portfólio" path="/portfolio" description="Projetos de soluções digitais e trabalhos de assistência técnica realizados pela DDR3 Soluctions." />
      <Section tone="dark">
        <h1>Portfólio</h1>
        <p>Projetos de desenvolvimento e serviços técnicos realizados pela DDR3 Soluctions.</p>
      </Section>
      <Section>
        <Tabs role="group" aria-label="Filtrar por categoria">
          {FILTERS.map((f) => (
            <button key={f.id} type="button" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>{f.label}</button>
          ))}
        </Tabs>
        {status === 'loading' && <StateMessage type="loading">Carregando projetos…</StateMessage>}
        {status === 'error' && <StateMessage type="error">Não foi possível carregar os projetos. Atualize a página para tentar de novo.</StateMessage>}
        {status === 'ready' && shown.length === 0 && (
          <>
            <StateMessage>{projects.length === 0 ? 'Estamos preparando a seleção dos nossos projetos.' : 'Nenhum projeto nesta categoria por enquanto.'} Conte para a gente o que você precisa.</StateMessage>
            <div style={{ marginTop: 20 }}><WhatsAppButton variant="dark">Falar pelo WhatsApp</WhatsAppButton></div>
          </>
        )}
        <Grid>{shown.map((p) => <ProjectCard key={p.id} project={p} onOpen={setOpen} />)}</Grid>
      </Section>
      {open && <ProjectDialog project={open} onClose={() => setOpen(null)} />}
    </>
  );
}
