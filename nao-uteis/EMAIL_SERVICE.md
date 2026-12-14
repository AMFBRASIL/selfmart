# 📧 Serviço de Email - Mailgun

## 📋 Visão Geral

Este serviço gerencia o envio de emails através da API do Mailgun para todos os formulários do site Selfmart.

## 🚀 Configuração

### 1. Criar conta no Mailgun

1. Acesse [https://app.mailgun.com/](https://app.mailgun.com/)
2. Crie uma conta (há plano gratuito disponível)
3. Verifique seu domínio ou use o domínio sandbox do Mailgun
4. Obtenha sua API Key

### 2. Configurar Variáveis de Ambiente

Copie o arquivo `.env.example` para `.env` e preencha com suas credenciais:

```bash
cp .env.example .env
```

Edite o arquivo `.env`:

```env
VITE_MAILGUN_API_KEY=your-mailgun-api-key-here
VITE_MAILGUN_DOMAIN=mg.selfmart.com.br
VITE_MAILGUN_FROM_EMAIL=noreply@selfmart.com.br
VITE_MAILGUN_FROM_NAME=Selfmart
VITE_MAILGUN_TO_EMAIL=contato@selfmart.com.br
```

### 3. Verificar Domínio no Mailgun

- Acesse o painel do Mailgun
- Vá em "Sending" > "Domains"
- Adicione e verifique seu domínio
- Configure os registros DNS conforme instruções

## 📝 Uso do Serviço

### Importar o serviço

```typescript
import { emailService } from "@/services/emailService";
```

### Enviar email de contato

```typescript
const result = await emailService.sendContactEmail({
  name: "João Silva",
  email: "joao@email.com",
  phone: "(11) 99999-9999",
  subject: "Interesse em implementar no condomínio",
  message: "Gostaria de saber mais sobre a Selfmart...",
  source: "Formulário Comercial"
});

if (result.success) {
  console.log("Email enviado com sucesso!");
} else {
  console.error("Erro:", result.error);
}
```

### Enviar email de confirmação

```typescript
await emailService.sendConfirmationEmail({
  to: "cliente@email.com",
  name: "João Silva",
  subject: "Recebemos seu contato",
  message: "Sua mensagem foi recebida e responderemos em breve!"
});
```

### Enviar email de orçamento

```typescript
await emailService.sendQuoteRequestEmail({
  name: "Maria Santos",
  email: "maria@email.com",
  phone: "(11) 88888-8888",
  company: "Condomínio Jardins",
  type: "condominio",
  message: "Gostaria de um orçamento para implementação..."
});
```

### Enviar email personalizado

```typescript
await emailService.sendEmail({
  to: "destinatario@email.com",
  subject: "Assunto do Email",
  html: "<h1>Conteúdo HTML</h1>",
  text: "Conteúdo em texto",
  replyTo: "resposta@email.com"
});
```

## 🎯 Funções Disponíveis

### `sendContactEmail(data)`
Envia email de contato/comercial para a equipe.

**Parâmetros:**
- `name`: Nome do contato
- `email`: Email do contato
- `phone`: Telefone (opcional)
- `subject`: Assunto
- `message`: Mensagem
- `source`: Origem do contato (opcional)

### `sendConfirmationEmail(data)`
Envia email de confirmação para o cliente.

**Parâmetros:**
- `to`: Email do destinatário
- `name`: Nome do destinatário
- `subject`: Assunto (opcional)
- `message`: Mensagem personalizada (opcional)

### `sendQuoteRequestEmail(data)`
Envia email de solicitação de orçamento.

**Parâmetros:**
- `name`: Nome
- `email`: Email
- `phone`: Telefone
- `company`: Empresa (opcional)
- `type`: Tipo ("condominio" | "construtora" | "investidor")
- `message`: Mensagem adicional (opcional)

### `sendNewsletterEmail(data)`
Envia email de confirmação de newsletter.

**Parâmetros:**
- `email`: Email do inscrito
- `name`: Nome (opcional)

### `sendEmail(data)`
Função genérica para enviar qualquer email.

**Parâmetros:**
- `to`: Destinatário(s)
- `subject`: Assunto
- `html`: Conteúdo HTML
- `text`: Conteúdo texto (opcional)
- `from`: Remetente (opcional)
- `replyTo`: Email para resposta (opcional)
- `cc`: Cópia (opcional)
- `bcc`: Cópia oculta (opcional)
- `attachments`: Anexos (opcional)

## 🔒 Segurança

- ⚠️ **NUNCA** commite o arquivo `.env` no Git
- ✅ O arquivo `.env` já está no `.gitignore`
- ✅ Use variáveis de ambiente para todas as credenciais
- ✅ Valide sempre os dados antes de enviar

## 🧪 Testando

### Modo de Desenvolvimento

O serviço mostrará um aviso se as credenciais não estiverem configuradas, mas não quebrará a aplicação.

### Teste com Mailgun Sandbox

Para testes, você pode usar o domínio sandbox do Mailgun:
- Domínio: `sandbox1234567890.mailgun.org`
- Apenas emails autorizados receberão mensagens

### Verificar Logs

Acesse o painel do Mailgun para ver:
- Emails enviados
- Status de entrega
- Logs de erros

## 📊 Limites do Plano Gratuito

- **5.000 emails/mês** gratuitos
- **100 emails/dia** para domínios não verificados
- Domínio sandbox disponível para testes

## 🐛 Troubleshooting

### Erro: "Mailgun não configurado"
- Verifique se o arquivo `.env` existe
- Confirme que as variáveis começam com `VITE_`
- Reinicie o servidor de desenvolvimento após alterar `.env`

### Erro: "Unauthorized"
- Verifique se a API Key está correta
- Confirme que o domínio está verificado no Mailgun

### Emails não chegam
- Verifique a pasta de spam
- Confirme que o domínio está verificado
- Verifique os logs no painel do Mailgun

## 📚 Recursos

- [Documentação Mailgun](https://documentation.mailgun.com/)
- [API Reference](https://documentation.mailgun.com/en/latest/api_reference.html)
- [Dashboard Mailgun](https://app.mailgun.com/)
