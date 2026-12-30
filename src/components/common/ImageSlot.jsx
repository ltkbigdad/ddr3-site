import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';
import styled from 'styled-components';

const Box = styled.div`
  position: relative;
  aspect-ratio: ${({ $ratio }) => $ratio};
  border-radius: ${({ theme }) => theme.radius.md};
  overflow: hidden;
  background: ${({ theme }) => theme.colors.gray700};
  img { width: 100%; height: 100%; /*object-fit: cover;*/ }
`;

const Placeholder = styled.div`
  position: absolute; inset: 0;
  display: grid; place-content: center; justify-items: center; gap: 8px;
  color: ${({ theme }) => theme.colors.textMutedOnDark};
  font-size: .85rem; text-align: center; padding: 16px;
  background: repeating-linear-gradient(45deg, #1B1B1B, #1B1B1B 14px, #222 14px, #222 28px);
  svg { color: ${({ theme }) => theme.colors.yellow}; }
`;

// Coloque a foto real em public/assets/images/ e passe src="/assets/images/arquivo.jpg".
export default function ImageSlot({ src, alt = '', ratio = '16 / 9', label = 'Foto de demonstração' }) {
  const [failed, setFailed] = useState(false);
  return (
    <Box $ratio={ratio}>
      {src && !failed
        ? <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} />
        : (<Placeholder role="img" aria-label={alt || label}><ImageIcon size={32} aria-hidden="true" /><span>{label}</span></Placeholder>)}
    </Box>
  );
}
