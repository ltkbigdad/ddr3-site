import styled from 'styled-components';
import ImageSlot from '../common/ImageSlot';
import Button from '../common/Button';

const Card = styled.article`
  border: 1px solid ${({ theme }) => theme.colors.gray300}; border-radius: ${({ theme }) => theme.radius.md};
  overflow: hidden; background: ${({ theme }) => theme.colors.white}; color: ${({ theme }) => theme.colors.black};
  .body { padding: 20px; }
  h3 { margin: 0 0 4px; }
  .meta { font-size: .85rem; color: ${({ theme }) => theme.colors.textMuted}; margin-bottom: 8px; }
  p { margin: 0 0 12px; }
  button.cover { display: block; width: 100%; padding: 0; border: 0; background: none; }
`;
const labels = { digital: 'Soluções Digitais', tecnica: 'Assistência Técnica' };

export default function ProjectCard({ project, onOpen }) {
  const date = project.date ? new Date(project.date).toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' }) : '';
  return (
    <Card>
      <button type="button" className="cover" onClick={() => onOpen(project)} aria-label={`Ver detalhes de ${project.title}`}>
        <ImageSlot src={project.cover} alt={project.title} ratio="4 / 3" label="Sem imagem" />
      </button>
      <div className="body">
        <h3>{project.title}</h3>
        <div className="meta">{labels[project.category]}{date && ` · ${date}`}</div>
        <p>{project.description}</p>
        {project.link && (
          <Button href={project.link} variant="dark" aria-label={`Visitar o site ${project.title} (abre em nova aba)`}>
            Visitar site
          </Button>
        )}
      </div>
    </Card>
  );
}
