import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import Home from '../pages/Home';
import SolucoesDigitais from '../pages/SolucoesDigitais';
import AssistenciaTecnica from '../pages/AssistenciaTecnica';
import Portfolio from '../pages/Portfolio';
import Sobre from '../pages/Sobre';
import Contato from '../pages/Contato';
import StateMessage from '../components/common/StateMessage';
import NotFound from '../pages/NotFound';

// O painel é carregado sob demanda: não pesa no site público.
const Admin = lazy(() => import('../pages/Admin'));

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="solucoes-digitais" element={<SolucoesDigitais />} />
        <Route path="assistencia-tecnica" element={<AssistenciaTecnica />} />
        <Route path="portfolio" element={<Portfolio />} />
        <Route path="sobre" element={<Sobre />} />
        <Route path="contato" element={<Contato />} />
        <Route path="*" element={<NotFound />} />
      </Route>
      <Route
        path="admin/*"
        element={<Suspense fallback={<div style={{ padding: 24 }}><StateMessage type="loading">Carregando painel…</StateMessage></div>}><Admin /></Suspense>}
      />
    </Routes>
  );
}
