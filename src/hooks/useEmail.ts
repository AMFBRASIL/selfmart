import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { emailService } from "@/services/emailService";

interface UseEmailOptions {
  redirectOnSuccess?: string; // Rota para redirecionar após sucesso
  redirectDelay?: number; // Delay em ms antes de redirecionar (padrão: 1000ms)
}

interface UseEmailReturn {
  sendEmail: (data: Parameters<typeof emailService.sendEmail>[0], options?: UseEmailOptions) => Promise<ReturnType<typeof emailService.sendEmail> | null>;
  sendContactEmail: (data: Parameters<typeof emailService.sendContactEmail>[0], options?: UseEmailOptions) => Promise<ReturnType<typeof emailService.sendContactEmail> | null>;
  sendConfirmationEmail: (data: Parameters<typeof emailService.sendConfirmationEmail>[0], options?: UseEmailOptions) => Promise<ReturnType<typeof emailService.sendConfirmationEmail> | null>;
  sendQuoteRequestEmail: (data: Parameters<typeof emailService.sendQuoteRequestEmail>[0], options?: UseEmailOptions) => Promise<ReturnType<typeof emailService.sendQuoteRequestEmail> | null>;
  sendNewsletterEmail: (data: Parameters<typeof emailService.sendNewsletterEmail>[0], options?: UseEmailOptions) => Promise<ReturnType<typeof emailService.sendNewsletterEmail> | null>;
  isLoading: boolean;
  error: string | null;
  success: boolean;
}

/**
 * Hook para facilitar o uso do serviço de email
 * Gerencia estados de loading, erro e sucesso
 * Suporta redirecionamento automático após sucesso
 */
export const useEmail = (): UseEmailReturn => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleRequest = async <T,>(
    emailFunction: () => Promise<{ success: boolean; message?: string; error?: string }>,
    options?: UseEmailOptions
  ): Promise<T | null> => {
    setIsLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const result = await emailFunction();
      
      if (result.success) {
        setSuccess(true);
        
        // Redirecionar após sucesso se configurado
        if (options?.redirectOnSuccess) {
          const delay = options.redirectDelay || 1000;
          setTimeout(() => {
            navigate(options.redirectOnSuccess!);
          }, delay);
        }
        
        return result as T;
      } else {
        setError(result.error || "Erro ao enviar email");
        return null;
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Erro desconhecido";
      setError(errorMessage);
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    sendEmail: async (data, options) => {
      return handleRequest(() => emailService.sendEmail(data), options);
    },
    sendContactEmail: async (data, options) => {
      return handleRequest(() => emailService.sendContactEmail(data), options);
    },
    sendConfirmationEmail: async (data, options) => {
      return handleRequest(() => emailService.sendConfirmationEmail(data), options);
    },
    sendQuoteRequestEmail: async (data, options) => {
      return handleRequest(() => emailService.sendQuoteRequestEmail(data), options);
    },
    sendNewsletterEmail: async (data, options) => {
      return handleRequest(() => emailService.sendNewsletterEmail(data), options);
    },
    isLoading,
    error,
    success
  };
};
