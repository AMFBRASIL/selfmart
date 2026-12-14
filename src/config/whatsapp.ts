/**
 * Configurações do WhatsApp
 * 
 * Formato do número: código do país + DDD + número (sem espaços, parênteses ou hífens)
 * Exemplo: 5511999999999 (Brasil + 11 + 999999999)
 */
export const whatsappConfig = {
  // Número do WhatsApp comercial
  // Formato: código do país + DDD + número (sem espaços, parênteses ou hífens)
  // Exemplo: 5511999999999 (Brasil + 11 + 999999999)
  phoneNumber: "5511984401158", // Altere aqui o número
  
  // Mensagens padrão
  messages: {
    default: "Olá! Gostaria de saber mais sobre a Selfmart.",
    comercial: "Olá! Gostaria de saber mais sobre a Selfmart e como implementar no meu condomínio.",
    suporte: "Olá! Preciso de suporte sobre a Selfmart.",
    orcamento: "Olá! Gostaria de solicitar um orçamento para implementação da Selfmart."
  }
};
