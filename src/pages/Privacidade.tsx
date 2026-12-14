import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ShoppingCart, Shield } from "lucide-react";

const sections = [
  {
    title: "1. Introdução",
    content: `A Selfmart Tecnologia Ltda. ("Selfmart", "nós" ou "nosso") está comprometida em proteger sua privacidade. Esta Política de Privacidade explica como coletamos, usamos, divulgamos e protegemos suas informações pessoais quando você utiliza nosso aplicativo e serviços.

Esta política está em conformidade com a Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018) e outras legislações aplicáveis.`
  },
  {
    title: "2. Dados que Coletamos",
    content: `Coletamos as seguintes categorias de dados pessoais:

**Dados de Cadastro:**
• Nome completo
• CPF
• Data de nascimento
• Endereço de e-mail
• Número de telefone
• Endereço residencial

**Dados de Uso:**
• Histórico de compras
• Preferências de produtos
• Interações com o aplicativo
• Dados de geolocalização (quando autorizado)

**Dados de Pagamento:**
• Informações de cartão de crédito/débito (tokenizadas)
• Histórico de transações`
  },
  {
    title: "3. Como Usamos seus Dados",
    content: `Utilizamos seus dados pessoais para:

• Processar suas compras e pagamentos
• Fornecer acesso às lojas Selfmart
• Enviar recibos e notificações de compras
• Personalizar sua experiência de compra
• Melhorar nossos produtos e serviços
• Cumprir obrigações legais
• Prevenir fraudes e garantir segurança
• Enviar comunicações de marketing (com seu consentimento)`
  },
  {
    title: "4. Compartilhamento de Dados",
    content: `Podemos compartilhar seus dados com:

**Parceiros de Pagamento:**
Processadores de pagamento para conclusão das transações.

**Condomínios Parceiros:**
Informações necessárias para validar seu acesso às lojas.

**Prestadores de Serviço:**
Empresas que nos auxiliam na operação (hospedagem, análise, etc.).

**Autoridades:**
Quando exigido por lei ou ordem judicial.

Não vendemos seus dados pessoais a terceiros.`
  },
  {
    title: "5. Segurança dos Dados",
    content: `Implementamos medidas de segurança técnicas e organizacionais para proteger seus dados:

• Criptografia de dados em trânsito e em repouso
• Tokenização de dados de pagamento
• Controles de acesso rigorosos
• Monitoramento contínuo de segurança
• Backups regulares
• Treinamento de colaboradores

Apesar de nossos esforços, nenhum sistema é 100% seguro. Em caso de incidente, notificaremos você e as autoridades conforme exigido por lei.`
  },
  {
    title: "6. Seus Direitos (LGPD)",
    content: `Você tem os seguintes direitos sobre seus dados pessoais:

• **Acesso:** Solicitar quais dados temos sobre você
• **Correção:** Corrigir dados incompletos ou incorretos
• **Exclusão:** Solicitar a exclusão de seus dados
• **Portabilidade:** Receber seus dados em formato estruturado
• **Revogação:** Retirar seu consentimento a qualquer momento
• **Oposição:** Se opor a determinados tratamentos
• **Informação:** Saber com quem compartilhamos seus dados

Para exercer seus direitos, entre em contato pelo email: privacidade@selfmart.com.br`
  },
  {
    title: "7. Retenção de Dados",
    content: `Mantemos seus dados pelo tempo necessário para:

• Fornecer nossos serviços
• Cumprir obrigações legais
• Resolver disputas
• Fazer cumprir nossos acordos

Dados de conta são mantidos enquanto ela estiver ativa. Após exclusão da conta, mantemos dados por até 5 anos para fins legais e regulatórios.`
  },
  {
    title: "8. Cookies e Tecnologias Similares",
    content: `Utilizamos cookies e tecnologias similares para melhorar sua experiência. Para mais informações, consulte nossa Política de Cookies.`
  },
  {
    title: "9. Transferência Internacional",
    content: `Alguns de nossos prestadores de serviço podem estar localizados fora do Brasil. Nesses casos, garantimos que a transferência ocorra em conformidade com a LGPD, através de cláusulas contratuais adequadas ou outros mecanismos legais.`
  },
  {
    title: "10. Alterações nesta Política",
    content: `Podemos atualizar esta Política de Privacidade periodicamente. Notificaremos você sobre alterações significativas através do aplicativo ou por e-mail.

A data da última atualização está indicada no topo desta página.`
  },
  {
    title: "11. Contato do DPO",
    content: `Se você tiver dúvidas sobre esta política ou sobre o tratamento de seus dados, entre em contato com nosso Encarregado de Proteção de Dados (DPO):

Email: dpo@selfmart.com.br
Endereço: Av. Paulista, 1000 - São Paulo, SP
CEP: 01310-100`
  }
];

const Privacidade = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-2 cursor-pointer"
              onClick={() => navigate("/website")}
            >
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-emerald-500 rounded-xl flex items-center justify-center">
                <ShoppingCart className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-primary to-emerald-500 bg-clip-text text-transparent">
                Selfmart
              </span>
            </motion.div>
            <Button onClick={() => navigate("/website")} variant="ghost">
              Voltar ao início
            </Button>
          </div>
        </div>
      </nav>

      {/* Header */}
      <section className="pt-32 pb-12 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-4 mb-6"
          >
            <div className="w-14 h-14 bg-gradient-to-br from-primary to-emerald-500 rounded-xl flex items-center justify-center">
              <Shield className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold">Política de Privacidade</h1>
              <p className="text-muted-foreground">Última atualização: Janeiro de 2024</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="pb-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-card border border-border/50 rounded-3xl p-8 sm:p-12 space-y-8">
            {sections.map((section, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <h2 className="text-xl font-bold mb-4">{section.title}</h2>
                <div className="text-muted-foreground whitespace-pre-line leading-relaxed prose prose-sm max-w-none">
                  {section.content}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 text-center text-muted-foreground text-sm">
            <p>
              Consulte também nossos{" "}
              <button 
                onClick={() => navigate("/termos")}
                className="text-primary hover:underline"
              >
                Termos de Uso
              </button>{" "}
              e{" "}
              <button 
                onClick={() => navigate("/cookies")}
                className="text-primary hover:underline"
              >
                Política de Cookies
              </button>
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-border/50">
        <div className="max-w-7xl mx-auto text-center text-muted-foreground text-sm">
          © 2024 Selfmart. Todos os direitos reservados.
        </div>
      </footer>
    </div>
  );
};

export default Privacidade;
