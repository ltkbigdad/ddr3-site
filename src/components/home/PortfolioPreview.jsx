import styled from 'styled-components';
import { media } from '../../styles/theme';
import useProjects from '../../hooks/useProjects';
import Section from '../common/Section';
import Button from '../common/Button';
import StateMessage from '../common/StateMessage';
import ProjectCard from '../portfolio/ProjectCard';
import { useState } from 'react';
import ProjectDialog from '../portfolio/ProjectDialog';

const Grid = styled.div`display: grid; gap: 20px; margin: 24px 0; ${media.md} { grid-template-columns: repeat(3, 1fr); }`;

export default function PortfolioPreview() {
  const { status, projects } = useProjects();
  const recent = projects.slice(0, 3);
  const [open, setOpen] = useState(null);
  return (
    <Section tone="gray" aria-labelledby="port-title">
      <h2 id="port-title">Trabalhos recentes</h2>
      {status === 'loading' && <StateMessage type="loading">Carregando projetos…</StateMessage>}
      {status === 'error' && <StateMessage type="error">Não foi possível carregar os projetos agora. Tente novamente em instantes.</StateMessage>}
      {status === 'ready' && recent.length === 0 && (
        <StateMessage>Estamos preparando a seleção dos nossos projetos. Enquanto isso, fale com a gente e conte o que você precisa.</StateMessage>
      )}
      {recent.length > 0 && (
        <Grid>{recent.map((p) => <ProjectCard key={p.id} project={p} onOpen={setOpen} />)}</Grid>
      )}
      <div style={{ marginTop: 24 }}><Button to="/portfolio" variant="dark">Ver portfólio completo</Button></div>
      {open && <ProjectDialog project={open} onClose={() => setOpen(null)} />}
    </Section>
  );
}
