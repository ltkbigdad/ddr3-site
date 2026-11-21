import { MessageCircle } from 'lucide-react';
import Button from './Button';
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from '../../config/whatsapp';

// message: texto já pronto OU chave de WHATSAPP_MESSAGES ('geral' | 'digital' | 'tecnica').
// Se o número não estiver configurado, o botão leva para /contato (nunca fica quebrado).
export default function WhatsAppButton({ message = 'geral', variant = 'primary', children = 'Fale Conosco', ...rest }) {
  const text = WHATSAPP_MESSAGES[message] || message;
  const url = buildWhatsAppUrl(text);
  const content = (<><MessageCircle size={20} aria-hidden="true" />{children}</>);
  return url
    ? <Button href={url} variant={variant} {...rest}>{content}</Button>
    : <Button to="/contato" variant={variant} {...rest}>{content}</Button>;
}
