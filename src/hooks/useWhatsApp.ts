import { whatsappConfig } from "@/config/whatsapp";

/**
 * Hook para abrir WhatsApp programaticamente
 */
export const useWhatsApp = () => {
  const openWhatsApp = (
    phoneNumber: string = whatsappConfig.phoneNumber, 
    message: string = whatsappConfig.messages.default
  ) => {
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, "_blank");
  };

  return { openWhatsApp };
};
