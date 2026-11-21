import Button from '../../components/common/Button';
import Section from '../../components/common/Section';
import Seo from '../../components/common/Seo';

export default function NotFound() {
  return (
    <Section tone="dark">
      <Seo title="Página não encontrada" path="/404" noindex />
      <h1>Página não encontrada</h1>
      <p>O endereço que você abriu não existe ou foi movido.</p>
      <Button to="/">Voltar ao início</Button>
    </Section>
  );
}
