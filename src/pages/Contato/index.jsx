import styled from 'styled-components';
import { Instagram, Mail, MapPin, MessageCircle } from 'lucide-react';
import { media } from '../../styles/theme';
import Seo from '../../components/common/Seo';
import Section from '../../components/common/Section';
import WhatsAppButton from '../../components/common/WhatsAppButton';
import { siteConfig } from '../../config/site';

const Grid = styled.div`display: grid; gap: 20px; ${media.md} { grid-template-columns: repeat(2, 1fr); }`;
const Box = styled.div`
  padding: 24px; border: 1px solid ${({ theme }) => theme.colors.gray300}; border-radius: ${({ theme }) => theme.radius.md};
  h2 { font-size: 1.3rem; display: flex; align-items: center; gap: 10px; }
  svg { color: ${({ theme }) => theme.colors.yellowDark}; }
  a.plain { font-weight: 600; word-break: break-word; }
  li + li { margin-top: 4px; }
`;

export default function Contato() {
  return (
    <>
      <Seo title="Contato" path="/contato" description="Fale com a DDR3 Soluctions pelo WhatsApp, e-mail ou Instagram. Atendimento presencial em Barra do Piraí, Valença, Volta Redonda, Barra Mansa, Pinheiral e Piraí." />
      <Section tone="dark">
        <h1>Contato</h1>
        <p>O WhatsApp é o nosso canal principal. Conte o que você precisa e respondemos por lá.</p>
        <WhatsAppButton>Chamar no WhatsApp</WhatsAppButton>
      </Section>
      <Section>
        <Grid>
          <Box>
            <h2><MessageCircle aria-hidden="true" />WhatsApp</h2>
            <p>Escolha o assunto:</p>
            <div style={{ display: 'grid', gap: 12 }}>
              <WhatsAppButton variant="dark" message="digital">Orçamento de projeto digital</WhatsAppButton>
              <WhatsAppButton variant="dark" message="tecnica">Atendimento para meu computador</WhatsAppButton>
            </div>
          </Box>
          <Box>
            <h2><Mail aria-hidden="true" />E-mail</h2>
            <a className="plain" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          </Box>
          <Box>
            <h2><Instagram aria-hidden="true" />Instagram</h2>
            <a className="plain" href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer">@ddr3soluctions</a>
          </Box>
          <Box>
            <h2><MapPin aria-hidden="true" />Cidades de atendimento</h2>
            <p>Atendimento presencial da assistência técnica:</p>
            <ul>{siteConfig.serviceAreas.map((c) => <li key={c}>{c}</li>)}</ul>
            <p style={{ marginTop: 12 }}>Serviços digitais podem ser contratados remotamente.</p>
          </Box>
        </Grid>
      </Section>
    </>
  );
}
