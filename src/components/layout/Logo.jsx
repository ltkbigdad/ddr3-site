import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { siteConfig } from '../../config/site';

// O arquivo da logo é um quadrado 1080x1080; o conteúdo ocupa a faixa central.
// Recortamos essa faixa por CSS, sem alterar o arquivo original.
const Crop = styled(Link)`
  display: block;
  height: ${({ $h }) => $h}px;
  aspect-ratio: 1080 / 560;
  overflow: hidden;
  border-radius: ${({ theme }) => theme.radius.sm};
  img { width: 100%; height: 100%; object-fit: cover; object-position: center; }
`;

export default function Logo({ height = 56 }) {
  return (
    <Crop to="/" $h={height} aria-label={`${siteConfig.name} - página inicial`}>
      <img src={siteConfig.logoHorizontal} alt={siteConfig.name} width="1080" height="560" />
    </Crop>
  );
}
