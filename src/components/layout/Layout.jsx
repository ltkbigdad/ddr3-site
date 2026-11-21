import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import styled from 'styled-components';
import Header from './Header';
import Footer from './Footer';
import FloatingWhatsApp from './FloatingWhatsApp';

const Skip = styled.a`
  position: absolute; left: 12px; top: -100px; z-index: 100;
  background: ${({ theme }) => theme.colors.yellow}; color: ${({ theme }) => theme.colors.black};
  padding: 10px 16px; border-radius: ${({ theme }) => theme.radius.sm}; font-weight: 600;
  &:focus { top: 12px; }
`;

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

export default function Layout() {
  return (
    <>
      <ScrollToTop />
      <Skip href="#conteudo">Ir para o conteúdo</Skip>
      <Header />
      <main id="conteudo"><Outlet /></main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
