import Seo from '../../components/common/Seo';
import Section from '../../components/common/Section';
import WhatsAppButton from '../../components/common/WhatsAppButton';
import ServiceCategory from '../../components/services/ServiceCategory';
import CategoryNav from '../../components/services/CategoryNav';
import { serviceListJsonLd } from '../../utils/seo';
import { digitalCategories } from '../../config/content';


export default function SolucoesDigitais() {
  return (
    <>
      <Seo title="Soluções Digitais" jsonLd={serviceListJsonLd('Soluções Digitais', digitalCategories)} path="/solucoes-digitais"
        description="Criação de sites, WordPress, sistemas web, infraestrutura e presença digital sob medida. Solicite um orçamento pelo WhatsApp." />
      <Section tone="dark">
        <h1>Soluções Digitais</h1>
        <p>Transformamos ideias em soluções digitais. Cada projeto é feito sob medida e comercializado por orçamento.</p>
        <WhatsAppButton message="digital">Solicitar orçamento</WhatsAppButton>
        <CategoryNav categories={digitalCategories} />
      </Section>
      {digitalCategories.map((c, i) => (
        <Section key={c.id} tone={i % 2 ? 'gray' : 'light'}>
          <ServiceCategory category={c} kind="digital" />
        </Section>
      ))}
    </>
  );
}
