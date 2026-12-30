import styled, { keyframes } from 'styled-components';
import { media } from '../../styles/theme';
import Container from '../common/Container';
import Button from '../common/Button';
import WhatsAppButton from '../common/WhatsAppButton';
import ImageSlot from '../common/ImageSlot';
import { siteConfig } from '../../config/site';
import Carousel from '../common/Carousel';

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

const slides = [
  {
    src: '/assets/imagens/hero.jpeg',
    alt: 'Imagem de tecnologia e desenvolvimento',
    title: 'Soluções digitais e Assistência técinica',
    subtitle: 'Unimos soluções digitais e suporte técnico para impulsionar negócios e facilitar seu dia a dia.',
  },
   {
    src: '/assets/imagens/site.jpeg',
    alt: 'Imagem de Criação de Sites',
    title: 'Criação de Sites',
    subtitle: 'Sites modernos, responsivos e personalizados para destacar sua marca e atrair novos clientes.',
  },
  {
    src: '/assets/imagens/upgrade.jpeg',
    alt: 'Imagem de Upgrades e Melhorias',
    title: 'Upgrades e Melhorias',
    subtitle: 'Atualize seu equipamento com componentes que proporcionam mais velocidade, desempenho e eficiência.',
  },
   {
    src: '/assets/imagens/sistemas.jpeg',
    alt: 'Imagem de Sistemas e Aplicações',
    title: 'Sistemas e Aplicações',
    subtitle: 'Soluções digitais sob medida para automatizar processos e simplificar o seu negócio.',
  },
  {
    src: '/assets/imagens/montagem.jpeg',
    alt: 'Imagem de Montagem de Computadores',
    title: 'Montagem de Computadores',
    subtitle: 'Montagem personalizada de computadores de acordo com suas necessidades e objetivos.',
  },
   {
    src: '/assets/imagens/infraestrutura.jpeg',
    alt: 'Imagem de Infraestrutura e Tecnologia',
    title: 'Infraestrutura e Tecnologia',
    subtitle: 'Configuração, integração e suporte tecnológico para manter sua estrutura funcionando com eficiência.',
  },
  {
    src: '/assets/imagens/limpeza.jpeg',
    alt: 'Imagem de Limpeza e Manutenção',
    title: 'Limpeza e Manutenção',
    subtitle: 'Cuidados preventivos e corretivos para prolongar a vida útil dos seus equipamentos e evitar problemas.',
  },
   {
    src: '/assets/imagens/presenca.jpeg',
    alt: 'Imagem de Presença Digital',
    title: 'Presença Digital',
    subtitle: 'Fortaleça sua marca na internet com estratégias para aumentar sua visibilidade e alcançar mais pessoas.',
  },
   {
    src: '/assets/imagens/formatacao.jpeg',
    alt: 'Imagem de Formatação e Software',
    title: 'Formatação e Software',
    subtitle: 'Instalação, configuração e otimização de sistemas e programas para garantir o melhor desempenho do seu computador.',
  },
];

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
        <Carousel slides={slides} />
              </Grid>
    </Wrap>
  );
}
