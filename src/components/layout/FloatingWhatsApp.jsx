import { MessageCircle } from 'lucide-react';
import styled from 'styled-components';
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from '../../config/whatsapp';

const Fab = styled.a`
  position: fixed; right: 16px; bottom: 16px; z-index: 60;
  display: grid; place-items: center; width: 56px; height: 56px; border-radius: 50%;
  background: ${({ theme }) => theme.colors.yellow}; color: ${({ theme }) => theme.colors.black};
  box-shadow: 0 6px 20px rgba(0,0,0,.35); transition: transform .2s;
  &:hover { transform: scale(1.06); }
`;

export default function FloatingWhatsApp() {
  const url = buildWhatsAppUrl(WHATSAPP_MESSAGES.geral);
  if (!url) return null;
  return (
    <Fab href={url} target="_blank" rel="noopener noreferrer" aria-label="Falar com a DDR3 pelo WhatsApp (abre em nova aba)">
      <MessageCircle size={28} aria-hidden="true" />
    </Fab>
  );
}
