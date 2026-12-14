/**
 * Serviço de Email usando Mailgun
 * 
 * Este serviço gerencia o envio de emails através da API do Mailgun
 * para todos os formulários do site.
 */

interface EmailData {
  to: string | string[];
  subject: string;
  text?: string;
  html?: string;
  from?: string;
  replyTo?: string;
  cc?: string | string[];
  bcc?: string | string[];
  attachments?: Array<{
    filename: string;
    data: string | Buffer;
    contentType?: string;
  }>;
}

interface EmailTemplate {
  name: string;
  subject: string;
  html: string;
  text?: string;
}

class EmailService {
  private apiKey: string;
  private domain: string;
  private fromEmail: string;
  private fromName: string;
  private baseUrl: string;

  constructor() {
    // Carregar variáveis de ambiente
    this.apiKey = import.meta.env.VITE_MAILGUN_API_KEY || "";
    this.domain = import.meta.env.VITE_MAILGUN_DOMAIN || "";
    this.fromEmail = import.meta.env.VITE_MAILGUN_FROM_EMAIL || "noreply@selfmart.com.br";
    this.fromName = import.meta.env.VITE_MAILGUN_FROM_NAME || "Selfmart";
    this.baseUrl = `https://api.mailgun.net/v3/${this.domain}`;

    // Validar configuração
    if (!this.apiKey || !this.domain) {
      console.warn("⚠️ Mailgun não configurado. Verifique as variáveis de ambiente.");
    }
  }

  /**
   * Envia um email usando a API do Mailgun
   */
  async sendEmail(data: EmailData): Promise<{ success: boolean; message?: string; error?: string }> {
    try {
      // Validar configuração
      if (!this.apiKey || !this.domain) {
        throw new Error("Mailgun não configurado. Verifique as variáveis de ambiente.");
      }

      // Preparar dados do email
      const formData = new FormData();
      
      // Destinatários
      if (Array.isArray(data.to)) {
        data.to.forEach(email => formData.append("to", email));
      } else {
        formData.append("to", data.to);
      }

      // Remetente
      const from = data.from || `${this.fromName} <${this.fromEmail}>`;
      formData.append("from", from);

      // Assunto e conteúdo
      formData.append("subject", data.subject);
      
      if (data.html) {
        formData.append("html", data.html);
      }
      
      if (data.text) {
        formData.append("text", data.text);
      } else if (data.html) {
        // Gerar texto a partir do HTML se não fornecido
        formData.append("text", this.htmlToText(data.html));
      }

      // Reply-To
      if (data.replyTo) {
        formData.append("h:Reply-To", data.replyTo);
      }

      // CC
      if (data.cc) {
        if (Array.isArray(data.cc)) {
          data.cc.forEach(email => formData.append("cc", email));
        } else {
          formData.append("cc", data.cc);
        }
      }

      // BCC
      if (data.bcc) {
        if (Array.isArray(data.bcc)) {
          data.bcc.forEach(email => formData.append("bcc", email));
        } else {
          formData.append("bcc", data.bcc);
        }
      }

      // Anexos
      if (data.attachments) {
        data.attachments.forEach((attachment, index) => {
          const blob = new Blob([attachment.data], { type: attachment.contentType || "application/octet-stream" });
          formData.append("attachment", blob, attachment.filename);
        });
      }

      // Enviar email via API do Mailgun
      const response = await fetch(`${this.baseUrl}/messages`, {
        method: "POST",
        headers: {
          Authorization: `Basic ${btoa(`api:${this.apiKey}`)}`
        },
        body: formData
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `Erro ao enviar email: ${response.statusText}`);
      }

      const result = await response.json();
      
      return {
        success: true,
        message: result.message || "Email enviado com sucesso!"
      };

    } catch (error) {
      console.error("Erro ao enviar email:", error);
      return {
        success: false,
        error: error instanceof Error ? error.message : "Erro desconhecido ao enviar email"
      };
    }
  }

  /**
   * Converte HTML para texto simples
   */
  private htmlToText(html: string): string {
    return html
      .replace(/<[^>]*>/g, "")
      .replace(/&nbsp;/g, " ")
      .replace(/&amp;/g, "&")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .trim();
  }

  /**
   * Envia email de contato/comercial
   */
  async sendContactEmail(data: {
    name: string;
    email: string;
    phone?: string;
    subject: string;
    message: string;
    source?: string; // De onde veio o contato (ex: "formulário comercial", "formulário condomínios")
  }): Promise<{ success: boolean; message?: string; error?: string }> {
    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8">
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #10b981, #059669); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
            .content { background: #f9fafb; padding: 30px; border-radius: 0 0 10px 10px; }
            .field { margin-bottom: 20px; }
            .label { font-weight: bold; color: #059669; margin-bottom: 5px; display: block; }
            .value { color: #1f2937; }
            .message-box { background: white; padding: 15px; border-left: 4px solid #10b981; margin-top: 10px; }
            .footer { text-align: center; margin-top: 30px; color: #6b7280; font-size: 12px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>Novo Contato - Selfmart</h1>
            </div>
            <div class="content">
              <div class="field">
                <span class="label">Nome:</span>
                <span class="value">${data.name}</span>
              </div>
              <div class="field">
                <span class="label">Email:</span>
                <span class="value">${data.email}</span>
              </div>
              ${data.phone ? `
              <div class="field">
                <span class="label">Telefone:</span>
                <span class="value">${data.phone}</span>
              </div>
              ` : ""}
              <div class="field">
                <span class="label">Assunto:</span>
                <span class="value">${data.subject}</span>
              </div>
              ${data.source ? `
              <div class="field">
                <span class="label">Origem:</span>
                <span class="value">${data.source}</span>
              </div>
              ` : ""}
              <div class="field">
                <span class="label">Mensagem:</span>
                <div class="message-box">${data.message.replace(/\n/g, "<br>")}</div>
              </div>
            </div>
            <div class="footer">
              <p>Este email foi enviado através do formulário de contato do site Selfmart</p>
            </div>
          </div>
        </body>
      </html>
    `;

    const text = `
Novo Contato - Selfmart

Nome: ${data.name}
Email: ${data.email}
${data.phone ? `Telefone: ${data.phone}` : ""}
Assunto: ${data.subject}
${data.source ? `Origem: ${data.source}` : ""}

Mensagem:
${data.message}
    `;

    return this.sendEmail({
      to: import.meta.env.VITE_MAILGUN_TO_EMAIL || this.fromEmail,
      subject: `[Selfmart] Novo Contato: ${data.subject}`,
      html,
      text,
      replyTo: data.email
    });
  }

  /**
   * Envia email de confirmação para o cliente
   */
  async sendConfirmationEmail(data: {
    to: string;
    name: string;
    subject?: string;
    message?: string;
  }): Promise<{ success: boolean; message?: string; error?: string }> {
    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8">
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #10b981, #059669); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
            .content { background: #f9fafb; padding: 30px; border-radius: 0 0 10px 10px; }
            .message { background: white; padding: 20px; border-left: 4px solid #10b981; margin: 20px 0; }
            .footer { text-align: center; margin-top: 30px; color: #6b7280; font-size: 12px; }
            .button { display: inline-block; background: #10b981; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; margin-top: 20px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>Obrigado pelo seu contato!</h1>
            </div>
            <div class="content">
              <p>Olá <strong>${data.name}</strong>,</p>
              <div class="message">
                ${data.message || `
                <p>Recebemos sua mensagem e entraremos em contato em breve!</p>
                <p>Nossa equipe comercial responderá o mais rápido possível.</p>
                `}
              </div>
              <p>Enquanto isso, você pode:</p>
              <ul>
                <li>Acessar nosso site: <a href="https://selfmart.com.br">selfmart.com.br</a></li>
                <li>Falar conosco pelo WhatsApp</li>
                <li>Ligar para (11) 9.8440-1158</li>
              </ul>
              <p>Atenciosamente,<br><strong>Equipe Selfmart</strong></p>
            </div>
            <div class="footer">
              <p>Este é um email automático, por favor não responda.</p>
            </div>
          </div>
        </body>
      </html>
    `;

    return this.sendEmail({
      to: data.to,
      subject: data.subject || "Recebemos seu contato - Selfmart",
      html,
      text: `Olá ${data.name},\n\n${data.message || "Recebemos sua mensagem e entraremos em contato em breve!"}\n\nAtenciosamente,\nEquipe Selfmart`
    });
  }

  /**
   * Envia email de newsletter/inscrição
   */
  async sendNewsletterEmail(data: {
    email: string;
    name?: string;
  }): Promise<{ success: boolean; message?: string; error?: string }> {
    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8">
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #10b981, #059669); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
            .content { background: #f9fafb; padding: 30px; border-radius: 0 0 10px 10px; text-align: center; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>Bem-vindo à Newsletter Selfmart!</h1>
            </div>
            <div class="content">
              <p>Olá${data.name ? ` ${data.name}` : ""}!</p>
              <p>Obrigado por se inscrever em nossa newsletter.</p>
              <p>Você receberá as últimas novidades sobre minimercados autônomos, tecnologia e muito mais!</p>
            </div>
          </div>
        </body>
      </html>
    `;

    return this.sendEmail({
      to: data.email,
      subject: "Bem-vindo à Newsletter Selfmart!",
      html,
      text: `Olá${data.name ? ` ${data.name}` : ""}!\n\nObrigado por se inscrever em nossa newsletter.`
    });
  }

  /**
   * Envia email de orçamento/solicitação
   */
  async sendQuoteRequestEmail(data: {
    name: string;
    email: string;
    phone: string;
    company?: string;
    type: "condominio" | "construtora" | "investidor";
    message?: string;
  }): Promise<{ success: boolean; message?: string; error?: string }> {
    const typeLabels = {
      condominio: "Condomínio",
      construtora: "Construtora",
      investidor: "Investidor"
    };

    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8">
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #10b981, #059669); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
            .content { background: #f9fafb; padding: 30px; border-radius: 0 0 10px 10px; }
            .field { margin-bottom: 15px; }
            .label { font-weight: bold; color: #059669; }
            .highlight { background: #d1fae5; padding: 15px; border-radius: 5px; margin: 20px 0; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>Nova Solicitação de Orçamento</h1>
            </div>
            <div class="content">
              <div class="highlight">
                <strong>Tipo de Cliente:</strong> ${typeLabels[data.type]}
              </div>
              <div class="field">
                <span class="label">Nome:</span> ${data.name}
              </div>
              <div class="field">
                <span class="label">Email:</span> ${data.email}
              </div>
              <div class="field">
                <span class="label">Telefone:</span> ${data.phone}
              </div>
              ${data.company ? `
              <div class="field">
                <span class="label">Empresa:</span> ${data.company}
              </div>
              ` : ""}
              ${data.message ? `
              <div class="field">
                <span class="label">Mensagem:</span>
                <p>${data.message.replace(/\n/g, "<br>")}</p>
              </div>
              ` : ""}
            </div>
          </div>
        </body>
      </html>
    `;

    return this.sendEmail({
      to: import.meta.env.VITE_MAILGUN_TO_EMAIL || this.fromEmail,
      subject: `[Selfmart] Nova Solicitação de Orçamento - ${typeLabels[data.type]}`,
      html,
      text: `Nova Solicitação de Orçamento\n\nTipo: ${typeLabels[data.type]}\nNome: ${data.name}\nEmail: ${data.email}\nTelefone: ${data.phone}${data.company ? `\nEmpresa: ${data.company}` : ""}${data.message ? `\n\nMensagem:\n${data.message}` : ""}`,
      replyTo: data.email
    });
  }
}

// Exportar instância única do serviço
export const emailService = new EmailService();

// Exportar tipos
export type { EmailData, EmailTemplate };
