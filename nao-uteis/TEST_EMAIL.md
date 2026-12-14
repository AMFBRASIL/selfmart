# 🧪 Guia de Teste - Serviço de Email Mailgun

## 📋 Como Testar o Envio de Emails

### Método 1: Página de Teste (Recomendado)

1. **Acesse a página de teste:**
   ```
   http://localhost:8080/test-email
   ```

2. **Preencha os dados:**
   - Email destinatário (use um email real seu)
   - Nome, telefone, assunto, mensagem (opcional)

3. **Clique nos botões de teste:**
   - Email Genérico
   - Email Contato
   - Email Confirmação
   - Email Orçamento
   - Email Newsletter

4. **Verifique os resultados:**
   - Histórico de testes aparece abaixo
   - Verifique sua caixa de entrada
   - Verifique a pasta de spam

---

### Método 2: Teste via Console do Navegador

1. **Abra o Console do Navegador** (F12)

2. **Execute o código:**
```javascript
// Importar o serviço (se estiver disponível globalmente)
// Ou use a página de teste

// Teste direto via fetch
const testEmail = async () => {
  const formData = new FormData();
  formData.append('from', 'Selfmart <noreply@selfmart.com.br>');
  formData.append('to', 'seu@email.com');
  formData.append('subject', 'Teste de Email');
  formData.append('text', 'Este é um email de teste');
  formData.append('html', '<h1>Teste</h1><p>Este é um email de teste</p>');

  const response = await fetch('https://api.mailgun.net/v3/SEU_DOMINIO/messages', {
    method: 'POST',
    headers: {
      'Authorization': 'Basic ' + btoa('api:SUA_API_KEY')
    },
    body: formData
  });

  const result = await response.json();
  console.log('Resultado:', result);
};

testEmail();
```

---

### Método 3: Teste via Formulário Real

1. **Use um formulário real do site:**
   - Acesse `/comercial`
   - Preencha o formulário
   - Envie
   - Verifique se redireciona para `/obrigado`
   - Verifique se recebeu o email

---

## ✅ Checklist de Configuração

Antes de testar, verifique:

- [ ] Arquivo `.env` criado na raiz do projeto
- [ ] Variável `VITE_MAILGUN_API_KEY` configurada
- [ ] Variável `VITE_MAILGUN_DOMAIN` configurada
- [ ] Variável `VITE_MAILGUN_FROM_EMAIL` configurada
- [ ] Servidor de desenvolvimento reiniciado após criar `.env`
- [ ] Domínio verificado no Mailgun (ou usando sandbox)
- [ ] Email de teste adicionado aos destinatários autorizados (se usar sandbox)

---

## 🔍 Verificar Configuração

### No Código

Acesse a página de teste e clique em "Verificar Configuração do Mailgun"

### Manualmente

Abra o Console do Navegador (F12) e execute:

```javascript
console.log('API Key:', import.meta.env.VITE_MAILGUN_API_KEY ? '✅ Configurado' : '❌ Não configurado');
console.log('Domain:', import.meta.env.VITE_MAILGUN_DOMAIN ? '✅ Configurado' : '❌ Não configurado');
console.log('From Email:', import.meta.env.VITE_MAILGUN_FROM_EMAIL || 'não configurado');
```

---

## 🐛 Troubleshooting

### Erro: "Mailgun não configurado"

**Solução:**
1. Verifique se o arquivo `.env` existe na raiz do projeto
2. Confirme que as variáveis começam com `VITE_`
3. Reinicie o servidor de desenvolvimento
4. Limpe o cache do navegador

### Erro: "Unauthorized" ou "401"

**Solução:**
1. Verifique se a API Key está correta
2. Confirme que está usando a API Key, não a Private Key
3. Verifique se não há espaços extras na API Key

### Erro: "Domain not found" ou "404"

**Solução:**
1. Verifique se o domínio está correto
2. Confirme que o domínio está verificado no Mailgun
3. Se usar sandbox, use o formato: `sandbox1234567890.mailgun.org`

### Emails não chegam

**Solução:**
1. Verifique a pasta de spam
2. Se usar sandbox, adicione seu email aos destinatários autorizados
3. Verifique os logs no painel do Mailgun
4. Confirme que o domínio está verificado

### Emails chegam mas estão em spam

**Solução:**
1. Configure SPF no DNS do domínio
2. Configure DKIM no Mailgun
3. Configure DMARC
4. Use um domínio verificado (não sandbox)

---

## 📊 Verificar Logs no Mailgun

1. Acesse: https://app.mailgun.com
2. Vá em **Sending** > **Logs**
3. Veja todos os emails enviados
4. Verifique status de entrega
5. Veja detalhes de erros (se houver)

---

## 🧪 Teste Rápido

### Teste Mínimo

1. Crie arquivo `.env`:
```env
VITE_MAILGUN_API_KEY=your-mailgun-api-key-here
VITE_MAILGUN_DOMAIN=sandbox123.mailgun.org
VITE_MAILGUN_FROM_EMAIL=noreply@selfmart.com.br
```

2. Reinicie o servidor:
```bash
npm run dev
```

3. Acesse: `http://localhost:8080/test-email`

4. Preencha seu email e clique em "Email Genérico"

5. Verifique sua caixa de entrada

---

## 📝 Exemplo de Arquivo .env Completo

```env
# Mailgun Configuration
VITE_MAILGUN_API_KEY=your-mailgun-api-key-here
VITE_MAILGUN_DOMAIN=mg.selfmart.com.br
VITE_MAILGUN_FROM_EMAIL=noreply@selfmart.com.br
VITE_MAILGUN_FROM_NAME=Selfmart
VITE_MAILGUN_TO_EMAIL=contato@selfmart.com.br
```

---

## 🎯 Testes Recomendados

Execute na seguinte ordem:

1. ✅ **Verificar Configuração** - Confirma que as variáveis estão carregadas
2. ✅ **Email Genérico** - Teste básico de envio
3. ✅ **Email de Contato** - Teste do formulário de contato
4. ✅ **Email de Confirmação** - Teste de confirmação para cliente
5. ✅ **Email de Orçamento** - Teste de solicitação de orçamento
6. ✅ **Email de Newsletter** - Teste de newsletter

---

## 📧 Verificar Recebimento

### Onde verificar:

1. **Caixa de Entrada** - Email principal
2. **Pasta de Spam** - Pode ir para spam inicialmente
3. **Painel Mailgun** - Logs de envio
4. **Console do Navegador** - Erros JavaScript

### O que verificar:

- ✅ Email chegou na caixa de entrada
- ✅ Assunto correto
- ✅ Conteúdo HTML renderizado
- ✅ Links funcionando
- ✅ Imagens carregando (se houver)

---

## 🚀 Próximos Passos Após Teste Bem-Sucedido

1. Configurar domínio próprio (não sandbox)
2. Configurar SPF, DKIM e DMARC
3. Adicionar tracking de abertura/cliques (opcional)
4. Configurar templates personalizados
5. Implementar rate limiting (se necessário)

---

## 📚 Recursos Úteis

- [Mailgun Dashboard](https://app.mailgun.com)
- [Mailgun API Docs](https://documentation.mailgun.com/)
- [Mailgun Sandbox Guide](https://documentation.mailgun.com/en/latest/quickstart-sending.html)
