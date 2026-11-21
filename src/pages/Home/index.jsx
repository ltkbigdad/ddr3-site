import Seo from '../../components/common/Seo';
import { siteConfig } from '../../config/site';
import Hero from '../../components/home/Hero';
import ServiceCards from '../../components/home/ServiceCards';
import Differentials from '../../components/home/Differentials';
import PortfolioPreview from '../../components/home/PortfolioPreview';
import ServiceAreas from '../../components/home/ServiceAreas';
import Reviews from '../../components/home/Reviews';
import FinalCta from '../../components/home/FinalCta';

// Dados estruturados: sem endereço e sem filiais; apenas áreas atendidas.
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: siteConfig.name,
  url: siteConfig.url,
  email: siteConfig.email,
  sameAs: [siteConfig.social.instagram],
  description: 'Soluções digitais e assistência técnica de computadores e notebooks.',
  areaServed: siteConfig.serviceAreas.map((c) => ({ '@type': 'City', name: c.replace('/RJ', '') })),
};

export default function Home() {
  return (
    <>
      <Seo
        description="Soluções digitais e assistência técnica de computadores e notebooks, com atendimento em Barra do Piraí, Valença, Volta Redonda, Barra Mansa, Pinheiral e Piraí."
        path="/"
        jsonLd={jsonLd}
      />
      <Hero />
      <ServiceCards />
      <Differentials />
      <PortfolioPreview />
      <ServiceAreas />
      <Reviews />
      <FinalCta />
    </>
  );
}
