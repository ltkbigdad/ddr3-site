import styled from 'styled-components';
import { media } from '../../styles/theme';
import Seo from '../../components/common/Seo';
import Section from '../../components/common/Section';
import WhatsAppButton from '../../components/common/WhatsAppButton';
import Differentials from '../../components/home/Differentials';
import { about } from '../../config/content';

const Two = styled.div`display: grid; gap: 32px; ${media.md} { grid-template-columns: 1fr 1fr; }`;
const Values = styled.ul`display: flex; flex-wrap: wrap; gap: 8px;
  li { padding: 8px 16px; border-radius: ${({ theme }) => theme.radius.pill}; background: ${({ theme }) => theme.colors.yellow}; color: ${({ theme }) => theme.colors.black}; font-weight: 600; }`;

export default function Sobre() {
  return (
    <>
      <Seo title="Sobre a DDR3" path="/sobre" description="Conheça a DDR3 Soluctions: empresa de tecnologia com soluções digitais e assistência técnica, unindo conhecimento técnico e atendimento personalizado." />
      <Section tone="dark">
        <h1>Sobre a DDR3</h1>
        {about.intro.map((t) => <p key={t}>{t}</p>)}
      </Section>
      <Section aria-labelledby="mvv">
        <h2 id="mvv" className="sr-only">Missão, visão e valores</h2>
        <Two>
          <div><h2>Nossa missão</h2><p>{about.mission}</p></div>
          <div><h2>Nossa visão</h2><p>{about.vision}</p></div>
        </Two>
        <h2 style={{ marginTop: 40 }}>Nossos valores</h2>
        <Values>{about.values.map((v) => <li key={v}>{v}</li>)}</Values>
      </Section>
      <Differentials />
      <Section tone="dark">
        <h2>Vamos conversar?</h2>
        <WhatsAppButton>Fale Conosco</WhatsAppButton>
      </Section>
    </>
  );
}
