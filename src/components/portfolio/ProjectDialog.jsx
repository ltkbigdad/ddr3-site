import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import styled from 'styled-components';
import Button from '../common/Button';

const Backdrop = styled.div`
  position: fixed; inset: 0; z-index: 80; background: rgba(0,0,0,.85); display: grid; place-items: center; padding: 16px; overflow-y: auto;
`;
const Box = styled.div`
  position: relative; width: min(900px, 100%); background: ${({ theme }) => theme.colors.white}; border-radius: ${({ theme }) => theme.radius.md};
  padding: 24px; max-height: 100%; overflow-y: auto;
  .gal { display: grid; gap: 12px; margin: 16px 0; }
  .gal img { width: 100%; border-radius: ${({ theme }) => theme.radius.sm}; }
  .close { position: absolute; top: 12px; right: 12px; display: grid; place-items: center; width: 44px; height: 44px;
    border: 0; border-radius: 50%; background: ${({ theme }) => theme.colors.black}; color: ${({ theme }) => theme.colors.white}; }
`;

export default function ProjectDialog({ project, onClose }) {
  const closeRef = useRef(null);
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    closeRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
  }, [onClose]);

  return (
    <Backdrop onClick={onClose}>
      <Box role="dialog" aria-modal="true" aria-label={project.title} onClick={(e) => e.stopPropagation()}>
        <button ref={closeRef} type="button" className="close" onClick={onClose} aria-label="Fechar"><X aria-hidden="true" /></button>
        <h2>{project.title}</h2>
        <p>{project.description}</p>
        <div className="gal">
          {(project.images || []).map((img) => <img key={img.url} src={img.url} alt={img.alt || project.title} loading="lazy" />)}
        </div>
        {project.details && <p>{project.details}</p>}
        {project.link && <Button href={project.link}>Visitar site</Button>}
      </Box>
    </Backdrop>
  );
}
