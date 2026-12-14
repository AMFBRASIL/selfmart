/**
 * EXEMPLO DE USO DO SERVIÇO DE EMAIL
 * 
 * Este é um exemplo de como usar o serviço de email em um formulário.
 * Copie e adapte conforme necessário.
 */

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useEmail } from "@/hooks/useEmail";
import { toast } from "sonner";

export const EmailFormExample = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });

  const { sendContactEmail, sendConfirmationEmail, isLoading, error, success } = useEmail();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Enviar email para a equipe com redirecionamento automático
    const result = await sendContactEmail({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      subject: formData.subject,
      message: formData.message,
      source: "Formulário de Contato"
    }, {
      redirectOnSuccess: "/obrigado",
      redirectDelay: 1500 // Aguarda 1.5s antes de redirecionar
    });

    if (result?.success) {
      // Enviar email de confirmação para o cliente
      await sendConfirmationEmail({
        to: formData.email,
        name: formData.name,
        subject: "Recebemos seu contato - Selfmart",
        message: "Sua mensagem foi recebida com sucesso! Nossa equipe entrará em contato em breve."
      });

      toast.success("Email enviado com sucesso! Redirecionando...");
    } else {
      toast.error(error || "Erro ao enviar email");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="name">Nome *</Label>
        <Input
          id="name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
        />
      </div>

      <div>
        <Label htmlFor="email">Email *</Label>
        <Input
          id="email"
          type="email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          required
        />
      </div>

      <div>
        <Label htmlFor="phone">Telefone</Label>
        <Input
          id="phone"
          type="tel"
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
        />
      </div>

      <div>
        <Label htmlFor="subject">Assunto *</Label>
        <Input
          id="subject"
          value={formData.subject}
          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
          required
        />
      </div>

      <div>
        <Label htmlFor="message">Mensagem *</Label>
        <Textarea
          id="message"
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          required
          rows={5}
        />
      </div>

      <Button type="submit" disabled={isLoading} className="w-full">
        {isLoading ? "Enviando..." : "Enviar Mensagem"}
      </Button>

      {error && (
        <p className="text-sm text-red-500">{error}</p>
      )}

      {success && (
        <p className="text-sm text-green-500">Email enviado com sucesso!</p>
      )}
    </form>
  );
};
