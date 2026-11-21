import { useEffect, useState } from 'react';
import StateMessage from '../common/StateMessage';
import Section from '../common/Section';
import { getGoogleReviews } from '../../integrations/googleReviews';

export default function Reviews() {
  const [data, setData] = useState({ status: 'loading', reviews: [] });
  useEffect(() => {
    let alive = true;
    getGoogleReviews().then((d) => alive && setData(d)).catch(() => alive && setData({ status: 'error', reviews: [] }));
    return () => { alive = false; };
  }, []);

  return (
    <Section aria-labelledby="rev-title">
      <h2 id="rev-title">O que dizem nossos clientes</h2>
      {data.status === 'loading' && <StateMessage type="loading">Carregando avaliações…</StateMessage>}
      {data.status === 'error' && <StateMessage type="error">Não foi possível carregar as avaliações agora.</StateMessage>}
      {data.status === 'unconfigured' && <StateMessage>As avaliações dos clientes aparecerão aqui assim que forem conectadas ao Perfil da Empresa no Google.</StateMessage>}
      {data.status === 'ready' && data.reviews.map((r) => (
        <blockquote key={r.id}><p>{r.text}</p><footer>{r.author}</footer></blockquote>
      ))}
    </Section>
  );
}
