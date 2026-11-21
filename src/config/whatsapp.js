import { siteConfig } from './site';

export const WHATSAPP_MESSAGES = {
  geral: 'Olá! Conheci a DDR3 Soluctions pelo site e gostaria de falar com vocês.',
  digital:
    'Olá! Conheci a DDR3 Soluctions pelo site e gostaria de solicitar um orçamento para um projeto digital.',
  tecnica:
    'Olá! Conheci a DDR3 Soluctions pelo site e gostaria de solicitar atendimento para meu computador.',
};

// Mensagem personalizada para um serviço específico.
export const serviceMessage = (kind, serviceName) =>
  kind === 'tecnica'
    ? `Olá! Conheci a DDR3 Soluctions pelo site e gostaria de solicitar atendimento: ${serviceName}.`
    : `Olá! Conheci a DDR3 Soluctions pelo site e gostaria de solicitar um orçamento: ${serviceName}.`;

// Retorna o link do WhatsApp ou null se o número ainda não estiver configurado.
export function buildWhatsAppUrl(message) {
  const number = (siteConfig.whatsapp.number || '').replace(/\D/g, '');
  if (!number) return null;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
