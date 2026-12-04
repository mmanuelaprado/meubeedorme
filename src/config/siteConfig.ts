/**
 * Configuração centralizada do site Meu Bebê Dorme.
 * Para ativar o atendimento direto pelo WhatsApp, preencha WHATSAPP_NUMBER
 * apenas com dígitos no formato internacional (DDI + DDD + número), por exemplo: "5511999999999".
 * Deixe vazio ("") enquanto não houver um número oficial configurado.
 */
export const SITE_CONFIG = {
  brandName: 'Meu Bebê Dorme',
  brandSubtitle: 'Consultoria do Sono Infantil',
  // Configure aqui o número oficial do WhatsApp em um único local do projeto:
  whatsappNumber: '',
  whatsappDefaultMessage:
    'Olá! Gostaria de saber mais sobre a consultoria educativa do sono infantil da Meu Bebê Dorme.',
  contactEmail: '',
} as const;

export function getWhatsAppUrl(customMessage?: string): string | null {
  const digits = SITE_CONFIG.whatsappNumber.replace(/\D/g, '');
  if (!digits) {
    return null;
  }
  const text = encodeURIComponent(customMessage || SITE_CONFIG.whatsappDefaultMessage);
  return `https://wa.me/${digits}?text=${text}`;
}
