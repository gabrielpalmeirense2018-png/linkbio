const WHATSAPP_NUMBER = '5581993123503';

const WHATSAPP_MESSAGE =
  'Olá, vim do Google! Gostaria de comprar maquiagens no atacado. Poderia me enviar mais informações?';

export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
