import styled from 'styled-components';
import { media } from '../../styles/theme';
import Seo from '../../components/common/Seo';
import Section from '../../components/common/Section';
import Icon from '../../components/common/Icon';
import WhatsAppButton from '../../components/common/WhatsAppButton';
import ServiceCategory from '../../components/services/ServiceCategory';
import CategoryNav from '../../components/services/CategoryNav';
import { serviceListJsonLd } from '../../utils/seo';
import { tecnicaCategories, tecnicaAtendimento } from '../../config/content';
import { siteConfig } from '../../config/site';

const Perks = styled.ul`
  display: grid; gap: 12px; margin: 24px 0;
  ${media.sm} { grid-template-columns: repeat(2, 1fr); }
  ${media.lg} { grid-template-columns: repeat(5, 1fr); }
  li { display: flex; flex-direction: column; gap: 8px; padding: 20px; border-radius: ${({ theme }) => theme.radius.md};
    background: ${({ theme }) => theme.colors.blackSoft}; border: 1px solid ${({ theme }) => theme.colors.gray700}; font-weight: 600; }
  svg { color: ${({ theme }) => theme.colors.yellow}; }
`;

export default function AssistenciaTecnica() {
  return (
    <>
      <Seo title="Assistência Técnica" jsonLd={serviceListJsonLd('Assistência Técnica', tecnicaCategories)} path="/assistencia-tecnica"
        description="Assistência técnica de computadores e notebooks: formatação, limpeza, montagem e upgrades, com atendimento em domicílio em Barra do Piraí, Valença, Volta Redonda, Barra Mansa, Pinheiral e Piraí." />
      <Section tone="dark">
        <h1>Assistência Técnica</h1>
        <p>Seu computador merece cuidado especializado. Fazemos uma avaliação técnica e passamos o orçamento antes de executar qualquer serviço.</p>
        <WhatsAppButton message="tecnica">Solicitar atendimento</WhatsAppButton>
        <CategoryNav categories={tecnicaCategories} />
      </Section>
      <Section tone="dark" aria-labelledby="atend-title">
        <h2 id="atend-title">Como funciona o atendimento</h2>
        <Perks>
          {tecnicaAtendimento.map((a) => <li key={a.title}><Icon name={a.icon} size={28} />{a.title}</li>)}
        </Perks>
        <p>Atendimento presencial em: {siteConfig.serviceAreas.join(', ')}. A solução de defeitos só pode ser confirmada após a avaliação técnica.</p>
      </Section>
      {tecnicaCategories.map((c, i) => (
        <Section key={c.id} tone={i % 2 ? 'gray' : 'light'}>
          <ServiceCategory category={c} kind="tecnica" />
        </Section>
      ))}
    </>
  );
}
