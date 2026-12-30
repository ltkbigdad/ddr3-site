import { Link } from 'react-router-dom';
import { Instagram, Mail } from 'lucide-react';
import styled from 'styled-components';
import { siteConfig } from '../../config/site';
import { media } from '../../styles/theme';
import Container from '../common/Container';
import Logo from './Logo';

const Wrap = styled.footer`
  background: ${({ theme }) => theme.colors.black};
  color: ${({ theme }) => theme.colors.textMutedOnDark};
  padding-block: 56px 24px;
  font-size: .95rem;
`;
const Grid = styled.div`
  display: grid; gap: 32px;
  ${media.md} { grid-template-columns: 1.4fr 1fr 1fr 1fr; }
  h2 { font-size: 1.05rem; color: ${({ theme }) => theme.colors.white}; margin-bottom: .75em; }
  li + li { margin-top: 8px; }
  a { text-decoration: none; }
  a:hover { color: ${({ theme }) => theme.colors.yellow}; }
  .row { display: inline-flex; align-items: center; gap: 8px; }
`;
const Bottom = styled.div`
  margin-top: 40px; padding-top: 20px; border-top: 1px solid ${({ theme }) => theme.colors.gray700};
  font-size: .85rem;
`;

export default function Footer() {
  return (
    <Wrap>
      <Container>
        <Grid>
          <div>
            <Logo height={56} />
            <p style={{ marginTop: 16 }}>{siteConfig.slogan}</p>
          </div>
          <nav aria-label="Rodapé">
            <h2>Navegação</h2>
            <ul>{siteConfig.nav.map((i) => <li key={i.to}><Link to={i.to}>{i.label}</Link></li>)}</ul>
          </nav>
          <div>
            <h2>Atendimento presencial</h2>
            <ul>{siteConfig.serviceAreas.map((c) => <li key={c}>{c}</li>)}</ul>
          </div>
          <div>
            <h2>Contato</h2>
            <ul>
              <li><a className="row" href={`mailto:${siteConfig.email}`}><Mail size={18} aria-hidden="true" />{siteConfig.email}</a></li>
              <li><a className="row" href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer"><Instagram size={18} aria-hidden="true" />Instagram</a></li>
            </ul>
          </div>
        </Grid>
        <Bottom>© {new Date().getFullYear()} {siteConfig.name}. Todos os direitos reservados.</Bottom>
      </Container>
    </Wrap>
  );
}
