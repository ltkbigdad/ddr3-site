import styled, { keyframes } from 'styled-components';
import { media } from '../../styles/theme';
import Container from '../common/Container';
import Button from '../common/Button';
import WhatsAppButton from '../common/WhatsAppButton';
import ImageSlot from '../common/ImageSlot';
import { siteConfig } from '../../config/site';

// Único momento animado da página: as linhas se desenham e o texto sobe.
// Estado final = visível; sem animação (prefers-reduced-motion) nada fica escondido.
const draw = keyframes`from { stroke-dashoffset: 1; }`;
const rise = keyframes`from { opacity: 0; transform: translateY(16px); }`;
const pop = keyframes`from { opacity: 0; }`;

const Wrap = styled.section`
  position: relative; overflow: hidden;
  display: flex; align-items: center;
  min-height: ${({ theme }) => theme.sectionMinHeight};
  min-height: ${({ theme }) => theme.sectionMinHeightSvh};
  background: ${({ theme }) => theme.colors.black}; color: ${({ theme }) => theme.colors.white};
  padding-block: clamp(48px, 9vw, 112px);
`;
const Traces = styled.svg`
  position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none;
  stroke: ${({ theme }) => theme.colors.yellow}; opacity: .16; fill: none; stroke-width: 2;
  stroke-linecap: round; stroke-linejoin: round;
  path { stroke-dasharray: 1; stroke-dashoffset: 0; animation: ${draw} 1.6s ease-out backwards; }
  circle { fill: ${({ theme }) => theme.colors.black}; animation: ${pop} .4s ease-out 1.4s backwards; }
`;
const Grid = styled(Container)`
  position: relative; display: grid; gap: 40px; align-items: center;
  ${media.lg} { grid-template-columns: 1.15fr 1fr; }
  h1 { max-width: 14ch; }
  .copy { animation: ${rise} .7s ease-out backwards; }
  p.lead { font-size: 1.15rem; color: ${({ theme }) => theme.colors.gray300}; }
  .actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 8px; }
`;

export default function Hero() {
  return (
    <Wrap>
      <Traces viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <path pathLength="1" d="M0 140H260L330 70H620" /><circle cx="630" cy="70" r="7" />
        <path pathLength="1" d="M0 470H180L260 540H520" /><circle cx="530" cy="540" r="7" />
        <path pathLength="1" d="M1200 90H980L920 150H760" /><circle cx="750" cy="150" r="7" />
        <path pathLength="1" d="M1200 520H1010L950 460H830" /><circle cx="820" cy="460" r="7" />
      </Traces>
      <Grid>
        <div className="copy">
          <h1>{siteConfig.slogan}</h1>
          <p className="lead">Desenvolvimento de soluções digitais e assistência técnica especializada, com atendimento personalizado e soluções para suas necessidades.</p>
          <div className="actions">
            <Button to="/solucoes-digitais">Conheça nossas soluções digitais</Button>
            <WhatsAppButton variant="outline" message="tecnica">Solicite assistência técnica</WhatsAppButton>
          </div>
        </div>
        <ImageSlot
          ratio="16 / 9"
          src="/assets/imagens/hero.jpeg"
          alt="Imagem de tecnologia e desenvolvimento"
          label="Foto de demonstração: substitua por foto real"
        />
              </Grid>
    </Wrap>
  );
}
