import styled from 'styled-components';
import { media } from '../../styles/theme';
import Section from '../common/Section';
import Button from '../common/Button';
import Icon from '../common/Icon';

const Grid = styled.div`display: grid; gap: 24px; ${media.md} { grid-template-columns: 1fr 1fr; }`;
const Card = styled.article`
  display: flex; flex-direction: column; align-items: flex-start; gap: 12px; padding: clamp(24px, 4vw, 40px);
  border-radius: ${({ theme }) => theme.radius.lg};
  background: ${({ theme, $dark }) => ($dark ? theme.colors.black : theme.colors.white)};
  color: ${({ theme, $dark }) => ($dark ? theme.colors.white : theme.colors.black)};
  border: 2px solid ${({ theme, $dark }) => ($dark ? theme.colors.black : theme.colors.yellow)};
  .ico { display: grid; place-items: center; width: 56px; height: 56px; border-radius: ${({ theme }) => theme.radius.md};
    background: ${({ theme }) => theme.colors.yellow}; color: ${({ theme }) => theme.colors.black}; }
  h3 { font-size: 1.8rem; margin: 0; }
  p { margin: 0 0 8px; }
`;

export default function ServiceCards() {
  return (
    <Section tone="gray" aria-labelledby="servicos-title">
      <h2 id="servicos-title">Duas áreas, uma só empresa</h2>
      <Grid>
        <Card $dark>
          <span className="ico"><Icon name="Code2" size={30} /></span>
          <h3>Soluções Digitais</h3>
          <p>Transformamos ideias em soluções digitais. Desenvolvemos sites, sistemas e aplicações para ajudar pessoas e negócios a crescerem no ambiente digital.</p>
          <Button to="/solucoes-digitais">Conheça nossos serviços</Button>
        </Card>
        <Card>
          <span className="ico"><Icon name="Wrench" size={30} /></span>
          <h3>Assistência Técnica</h3>
          <p>Seu computador merece cuidado especializado. Realizamos manutenção, limpeza, montagem e melhorias em computadores e notebooks.</p>
          <Button to="/assistencia-tecnica" variant="dark">Conheça nossos serviços</Button>
        </Card>
      </Grid>
    </Section>
  );
}
