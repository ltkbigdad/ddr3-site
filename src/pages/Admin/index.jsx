import Section from '../../components/common/Section';
import { Helmet } from 'react-helmet-async';
import Seo from '../../components/common/Seo';

export default function Admin() {
  return (
    <Section tone="dark">
      <Seo title="Painel administrativo" path="/admin" />
      <Helmet><meta name="robots" content="noindex, nofollow" /></Helmet>
      <h1>Painel administrativo</h1>
      <p>Área em desenvolvimento. O login e o gerenciamento de conteúdo serão implementados na Etapa 4.</p>
    </Section>
  );
}
