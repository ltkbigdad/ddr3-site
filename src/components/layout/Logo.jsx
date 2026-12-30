import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { siteConfig } from '../../config/site';

const Brand = styled(Link)`
  display: block;
  min-width: 0;
  img {
    display: block;
    height: ${({ $h }) => $h}px;
    width: auto;
    max-width: 100%;
    object-fit: contain;
  }
`;

export default function Logo({ height = 48 }) {
  return (
    <Brand to="/" $h={height} aria-label={`${siteConfig.name} - página inicial`}>
      <img src={siteConfig.logoHorizontal} alt={siteConfig.name} />
    </Brand>
  );
}