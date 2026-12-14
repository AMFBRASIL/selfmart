import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useEmail } from "@/hooks/useEmail";
import { toast } from "sonner";
import { CheckCircle2, XCircle, Loader2, Mail, Send, AlertCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

const TestEmail = () => {
  const { 
    sendEmail, 
    sendContactEmail, 
    sendConfirmationEmail, 
    sendQuoteRequestEmail,
    sendNewsletterEmail,
    isLoading, 
    error, 
    success 
  } = useEmail();

  const [testResults, setTestResults] = useState<Array<{
    type: string;
    success: boolean;
    message: string;
    timestamp: string;
  }>>([]);

  const [formData, setFormData] = useState({
    to: "",
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });

  const addTestResult = (type: string, success: boolean, message: string) => {
    setTestResults(prev => [{
      type,
      success,
      message,
      timestamp: new Date().toLocaleTimeString('pt-BR')
    }, ...prev]);
  };

  // Teste 1: Email genérico
  const testGenericEmail = async () => {
    const result = await sendEmail({
      to: formData.to || "teste@example.com",
      subject: "Teste de Email - Selfmart",
      html: `
        <h1>Teste de Email</h1>
        <p>Este é um email de teste do serviço Selfmart.</p>
        <p>Se você recebeu este email, o serviço está funcionando corretamente!</p>
        <p><strong>Data/Hora:</strong> ${new Date().toLocaleString('pt-BR')}</p>
      `,
      text: "Este é um email de teste do serviço Selfmart. Se você recebeu este email, o serviço está funcionando corretamente!"
    });

    if (result?.success) {
      addTestResult("Email Genérico", true, "Email enviado com sucesso!");
      toast.success("Email genérico enviado!");
    } else {
      addTestResult("Email Genérico", false, result?.error || "Erro desconhecido");
      toast.error("Erro ao enviar email genérico");
    }
  };

  // Teste 2: Email de contato
  const testContactEmail = async () => {
    const result = await sendContactEmail({
      name: formData.name || "Teste Usuário",
      email: formData.email || "teste@example.com",
      phone: formData.phone || "(11) 99999-9999",
      subject: formData.subject || "Teste de Contato",
      message: formData.message || "Esta é uma mensagem de teste do formulário de contato.",
      source: "Página de Teste"
    });

    if (result?.success) {
      addTestResult("Email de Contato", true, "Email de contato enviado com sucesso!");
      toast.success("Email de contato enviado!");
    } else {
      addTestResult("Email de Contato", false, result?.error || "Erro desconhecido");
      toast.error("Erro ao enviar email de contato");
    }
  };

  // Teste 3: Email de confirmação
  const testConfirmationEmail = async () => {
    const result = await sendConfirmationEmail({
      to: formData.email || formData.to || "teste@example.com",
      name: formData.name || "Teste Usuário",
      subject: "Teste de Confirmação - Selfmart",
      message: "Este é um email de teste de confirmação."
    });

    if (result?.success) {
      addTestResult("Email de Confirmação", true, "Email de confirmação enviado com sucesso!");
      toast.success("Email de confirmação enviado!");
    } else {
      addTestResult("Email de Confirmação", false, result?.error || "Erro desconhecido");
      toast.error("Erro ao enviar email de confirmação");
    }
  };

  // Teste 4: Email de orçamento
  const testQuoteRequestEmail = async () => {
    const result = await sendQuoteRequestEmail({
      name: formData.name || "Teste Usuário",
      email: formData.email || "teste@example.com",
      phone: formData.phone || "(11) 99999-9999",
      company: "Empresa Teste",
      type: "condominio",
      message: "Esta é uma solicitação de teste de orçamento."
    });

    if (result?.success) {
      addTestResult("Email de Orçamento", true, "Email de orçamento enviado com sucesso!");
      toast.success("Email de orçamento enviado!");
    } else {
      addTestResult("Email de Orçamento", false, result?.error || "Erro desconhecido");
      toast.error("Erro ao enviar email de orçamento");
    }
  };

  // Teste 5: Email de newsletter
  const testNewsletterEmail = async () => {
    const result = await sendNewsletterEmail({
      email: formData.email || formData.to || "teste@example.com",
      name: formData.name || "Teste Usuário"
    });

    if (result?.success) {
      addTestResult("Email de Newsletter", true, "Email de newsletter enviado com sucesso!");
      toast.success("Email de newsletter enviado!");
    } else {
      addTestResult("Email de Newsletter", false, result?.error || "Erro desconhecido");
      toast.error("Erro ao enviar email de newsletter");
    }
  };

  // Verificar configuração
  const checkConfiguration = () => {
    const apiKey = import.meta.env.VITE_MAILGUN_API_KEY;
    const domain = import.meta.env.VITE_MAILGUN_DOMAIN;
    const fromEmail = import.meta.env.VITE_MAILGUN_FROM_EMAIL;

    const config = {
      apiKey: apiKey ? "✅ Configurado" : "❌ Não configurado",
      domain: domain ? "✅ Configurado" : "❌ Não configurado",
      fromEmail: fromEmail ? "✅ Configurado" : "❌ Não configurado"
    };

    toast.info("Verificando configuração...", {
      description: `API Key: ${config.apiKey}\nDomain: ${config.domain}\nFrom Email: ${config.fromEmail}`
    });

    return config;
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-6xl mx-auto">
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Mail className="w-6 h-6" />
              Teste de Serviço de Email - Mailgun
            </CardTitle>
            <CardDescription>
              Use esta página para testar o envio de emails através do serviço Mailgun
            </CardDescription>
          </CardHeader>
          <CardContent>
            {/* Verificar Configuração */}
            <div className="mb-6">
              <Button onClick={checkConfiguration} variant="outline" className="w-full">
                <AlertCircle className="w-4 h-4 mr-2" />
                Verificar Configuração do Mailgun
              </Button>
            </div>

            {/* Status da Configuração */}
            <Alert className="mb-6">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                <strong>Variáveis de Ambiente:</strong>
                <ul className="mt-2 space-y-1 text-sm">
                  <li>VITE_MAILGUN_API_KEY: {import.meta.env.VITE_MAILGUN_API_KEY ? "✅ Configurado" : "❌ Não configurado"}</li>
                  <li>VITE_MAILGUN_DOMAIN: {import.meta.env.VITE_MAILGUN_DOMAIN ? "✅ Configurado" : "❌ Não configurado"}</li>
                  <li>VITE_MAILGUN_FROM_EMAIL: {import.meta.env.VITE_MAILGUN_FROM_EMAIL || "noreply@selfmart.com.br"}</li>
                </ul>
              </AlertDescription>
            </Alert>

            {/* Formulário de Teste */}
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="to">Email Destinatário</Label>
                  <Input
                    id="to"
                    type="email"
                    placeholder="seu@email.com"
                    value={formData.to}
                    onChange={(e) => setFormData({ ...formData, to: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="name">Nome</Label>
                  <Input
                    id="name"
                    placeholder="Seu Nome"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="email@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="phone">Telefone</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="(11) 99999-9999"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="subject">Assunto</Label>
                  <Input
                    id="subject"
                    placeholder="Assunto do email"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="message">Mensagem</Label>
                  <Textarea
                    id="message"
                    placeholder="Mensagem de teste"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={3}
                  />
                </div>
              </div>
            </div>

            {/* Botões de Teste */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
              <Button 
                onClick={testGenericEmail} 
                disabled={isLoading}
                variant="outline"
                className="w-full"
              >
                {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4 mr-2" />}
                Email Genérico
              </Button>
              <Button 
                onClick={testContactEmail} 
                disabled={isLoading}
                variant="outline"
                className="w-full"
              >
                {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Mail className="w-4 h-4 mr-2" />}
                Email Contato
              </Button>
              <Button 
                onClick={testConfirmationEmail} 
                disabled={isLoading}
                variant="outline"
                className="w-full"
              >
                {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle2 className="w-4 h-4 mr-2" />}
                Email Confirmação
              </Button>
              <Button 
                onClick={testQuoteRequestEmail} 
                disabled={isLoading}
                variant="outline"
                className="w-full"
              >
                {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Mail className="w-4 h-4 mr-2" />}
                Email Orçamento
              </Button>
              <Button 
                onClick={testNewsletterEmail} 
                disabled={isLoading}
                variant="outline"
                className="w-full"
              >
                {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Mail className="w-4 h-4 mr-2" />}
                Email Newsletter
              </Button>
            </div>

            {/* Status */}
            {error && (
              <Alert variant="destructive" className="mb-6">
                <XCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            {success && (
              <Alert className="mb-6 border-green-500 bg-green-50">
                <CheckCircle2 className="h-4 w-4 text-green-500" />
                <AlertDescription className="text-green-800">
                  Email enviado com sucesso!
                </AlertDescription>
              </Alert>
            )}

            {/* Resultados dos Testes */}
            {testResults.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Histórico de Testes</CardTitle>
                  <CardDescription>
                    Resultados dos testes realizados
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 max-h-96 overflow-y-auto">
                    {testResults.map((result, index) => (
                      <div
                        key={index}
                        className={`p-3 rounded-lg border ${
                          result.success
                            ? "bg-green-50 border-green-200"
                            : "bg-red-50 border-red-200"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            {result.success ? (
                              <CheckCircle2 className="w-4 h-4 text-green-500" />
                            ) : (
                              <XCircle className="w-4 h-4 text-red-500" />
                            )}
                            <span className="font-medium">{result.type}</span>
                          </div>
                          <span className="text-xs text-muted-foreground">{result.timestamp}</span>
                        </div>
                        <p className="text-sm mt-1 text-muted-foreground">{result.message}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </CardContent>
        </Card>

        {/* Instruções */}
        <Card>
          <CardHeader>
            <CardTitle>Como Testar</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold mb-2">1. Configure as variáveis de ambiente</h3>
              <p className="text-sm text-muted-foreground mb-2">
                Crie um arquivo <code className="bg-muted px-2 py-1 rounded">.env</code> na raiz do projeto:
              </p>
              <pre className="bg-muted p-4 rounded-lg text-sm overflow-x-auto">
{`VITE_MAILGUN_API_KEY=your-mailgun-api-key-here
VITE_MAILGUN_DOMAIN=mg.selfmart.com.br
VITE_MAILGUN_FROM_EMAIL=noreply@selfmart.com.br
VITE_MAILGUN_FROM_NAME=Selfmart
VITE_MAILGUN_TO_EMAIL=contato@selfmart.com.br`}
              </pre>
            </div>

            <div>
              <h3 className="font-semibold mb-2">2. Reinicie o servidor de desenvolvimento</h3>
              <p className="text-sm text-muted-foreground">
                Após criar/alterar o arquivo <code className="bg-muted px-2 py-1 rounded">.env</code>, 
                reinicie o servidor com <code className="bg-muted px-2 py-1 rounded">npm run dev</code>
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-2">3. Preencha os dados de teste</h3>
              <p className="text-sm text-muted-foreground">
                Use um email real seu para receber os emails de teste. 
                Se estiver usando o domínio sandbox do Mailgun, 
                adicione seu email na lista de destinatários autorizados.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-2">4. Clique nos botões de teste</h3>
              <p className="text-sm text-muted-foreground">
                Cada botão testa um tipo diferente de email. 
                Verifique sua caixa de entrada (e spam) após cada teste.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-2">5. Verifique os logs no Mailgun</h3>
              <p className="text-sm text-muted-foreground">
                Acesse o painel do Mailgun em{" "}
                <a href="https://app.mailgun.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                  https://app.mailgun.com
                </a>{" "}
                para ver os logs de envio e status de entrega.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default TestEmail;
