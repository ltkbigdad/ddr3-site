import styled from 'styled-components';
import { MapPin } from 'lucide-react';
import { media } from '../../styles/theme';
import { siteConfig } from '../../config/site';
import Section from '../common/Section';

const Grid = styled.ul`
  display: grid; gap: 12px; margin-top: 24px;
  grid-template-columns: repeat(2, 1fr);
  ${media.md} { grid-template-columns: repeat(3, 1fr); }
`;
const City = styled.li`
  a { display: flex; align-items: center; gap: 10px; padding: 16px; text-decoration: none; font-weight: 600;
    background: ${({ theme }) => theme.colors.blackSoft}; border: 1px solid ${({ theme }) => theme.colors.gray700};
    border-radius: ${({ theme }) => theme.radius.md}; transition: border-color .2s; }
  a:hover { border-color: ${({ theme }) => theme.colors.yellow}; }
  svg { color: ${({ theme }) => theme.colors.yellow}; flex: none; }
`;
const Note = styled.p`margin-top: 20px; color: ${({ theme }) => theme.colors.textMutedOnDark};`;

export default function ServiceAreas() {
  return (
    <Section tone="dark" aria-labelledby="areas-title">
      <h2 id="areas-title">Onde atendemos presencialmente</h2>
      <p>O atendimento presencial da assistência técnica está concentrado nestas cidades. Toque em uma cidade para vê-la no mapa.</p>
      <Grid>
        {siteConfig.serviceAreas.map((c) => (
          <City key={c}>
            <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c.replace('/', ', '))}`} target="_blank" rel="noopener noreferrer">
              <MapPin size={20} aria-hidden="true" />{c}
            </a>
          </City>
        ))}
      </Grid>
      <Note>Os serviços digitais podem ser contratados remotamente, por clientes de qualquer região.</Note>
    </Section>
  );
}
