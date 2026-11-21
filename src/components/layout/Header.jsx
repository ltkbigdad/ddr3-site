import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import styled from 'styled-components';
import { siteConfig } from '../../config/site';
import { media } from '../../styles/theme';
import Container from '../common/Container';
import WhatsAppButton from '../common/WhatsAppButton';
import Logo from './Logo';

const Bar = styled.header`
  position: sticky; top: 0; z-index: 50;
  background: ${({ theme }) => theme.colors.black};
  color: ${({ theme }) => theme.colors.white};
  border-bottom: 1px solid ${({ theme }) => theme.colors.gray700};
`;
const Inner = styled(Container)`
  display: flex; align-items: center; justify-content: space-between; gap: 16px;
  min-height: ${({ theme }) => theme.headerHeight};
`;
const Nav = styled.nav`
  display: none;
  ${media.lg} { display: flex; align-items: center; gap: 4px; }
`;
const Item = styled(NavLink)`
  padding: 10px 12px; border-radius: ${({ theme }) => theme.radius.sm};
  text-decoration: none; font-weight: 500; font-size: .95rem;
  color: ${({ theme }) => theme.colors.gray300};
  &:hover { color: ${({ theme }) => theme.colors.white}; }
  &.active { color: ${({ theme }) => theme.colors.yellow}; box-shadow: inset 0 -2px 0 ${({ theme }) => theme.colors.yellow}; border-radius: 0; }
`;
const Actions = styled.div`display: flex; align-items: center; gap: 12px;`;
const DesktopCta = styled.div`display: none; ${media.sm} { display: block; }`;
const Toggle = styled.button`
  display: grid; place-items: center; width: 48px; height: 48px;
  background: transparent; color: inherit; border: 1px solid ${({ theme }) => theme.colors.gray700};
  border-radius: ${({ theme }) => theme.radius.sm};
  ${media.lg} { display: none; }
`;
const Mobile = styled.nav`
  background: ${({ theme }) => theme.colors.blackSoft};
  border-top: 1px solid ${({ theme }) => theme.colors.gray700};
  padding: 12px 20px 24px;
  display: grid; gap: 4px;
  ${media.lg} { display: none; }
  a.link { padding: 14px 8px; text-decoration: none; font-weight: 500; border-bottom: 1px solid ${({ theme }) => theme.colors.gray700}; }
  a.link.active { color: ${({ theme }) => theme.colors.yellow}; }
  .cta { margin-top: 16px; }
`;

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <Bar>
      <Inner>
        <Logo />
        <Nav aria-label="Navegação principal">
          {siteConfig.nav.map((i) => <Item key={i.to} to={i.to} end={i.to === '/'}>{i.label}</Item>)}
        </Nav>
        <Actions>
          <DesktopCta><WhatsAppButton /></DesktopCta>
          <Toggle type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="menu-mobile" aria-label={open ? 'Fechar menu' : 'Abrir menu'}>
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Toggle>
        </Actions>
      </Inner>
      {open && (
        <Mobile id="menu-mobile" aria-label="Menu mobile">
          {siteConfig.nav.map((i) => (
            <NavLink key={i.to} to={i.to} end={i.to === '/'} className={({ isActive }) => `link${isActive ? ' active' : ''}`}>{i.label}</NavLink>
          ))}
          <div className="cta"><WhatsAppButton style={{ width: '100%' }} /></div>
        </Mobile>
      )}
    </Bar>
  );
}
