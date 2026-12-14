# ⚡ Teste Rápido - Serviço de Email

## 🚀 Passo a Passo Rápido

### 1. Configurar Variáveis de Ambiente

Crie o arquivo `.env` na raiz do projeto:

```env
VITE_MAILGUN_API_KEY=sua-api-key-aqui
VITE_MAILGUN_DOMAIN=seu-dominio.mailgun.org
VITE_MAILGUN_FROM_EMAIL=noreply@selfmart.com.br
VITE_MAILGUN_FROM_NAME=Selfmart
VITE_MAILGUN_TO_EMAIL=contato@selfmart.com.br
```

### 2. Reiniciar o Servidor

```bash
# Pare o servidor (Ctrl+C) e inicie novamente
npm run dev
```

### 3. Acessar Página de Teste

Abra no navegador:
```
http://localhost:8080/test-email
```

### 4. Testar Envio

1. Preencha seu email real no campo "Email Destinatário"
2. Clique em "Verificar Configuração do Mailgun" (verifica se está configurado)
3. Clique em "Email Genérico" (teste mais simples)
4. Verifique sua caixa de entrada

---

## ✅ O que verificar:

- ✅ Página de teste carrega sem erros
- ✅ Botão "Verificar Configuração" mostra variáveis configuradas
- ✅ Ao clicar em "Email Genérico", aparece "Enviando..."
- ✅ Após alguns segundos, aparece mensagem de sucesso
- ✅ Email chega na sua caixa de entrada
- ✅ Histórico de testes mostra resultado

---

## 🐛 Se não funcionar:

1. **Verifique o Console do Navegador (F12)** - Procure por erros
2. **Verifique se o `.env` está na raiz** - Não dentro de `src/`
3. **Reinicie o servidor** - Variáveis `.env` só carregam no início
4. **Verifique API Key** - Deve começar com `key-`
5. **Verifique domínio** - Se usar sandbox, adicione seu email aos autorizados

---

## 📧 Teste com Sandbox do Mailgun

Se ainda não tem domínio verificado, use o sandbox:

1. No Mailgun, vá em **Sending** > **Domains**
2. Use o domínio sandbox (ex: `sandbox1234567890.mailgun.org`)
3. Vá em **Sending** > **Authorized Recipients**
4. Adicione seu email
5. Confirme o email que receber
6. Agora pode testar!

---

## 🎯 Teste Completo

Execute todos os testes na página `/test-email`:

1. ✅ Email Genérico
2. ✅ Email Contato  
3. ✅ Email Confirmação
4. ✅ Email Orçamento
5. ✅ Email Newsletter

Todos devem aparecer no histórico como "sucesso" ✅
