import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ShoppingCart, FileText } from "lucide-react";

const sections = [
  {
    title: "1. Aceitação dos Termos",
    content: `Ao acessar e utilizar o aplicativo Selfmart e os serviços relacionados, você concorda em cumprir e estar vinculado a estes Termos de Uso. Se você não concordar com qualquer parte destes termos, não deve utilizar nossos serviços.

O uso continuado do aplicativo após a publicação de alterações constitui sua aceitação de tais alterações.`
  },
  {
    title: "2. Descrição do Serviço",
    content: `O Selfmart é uma plataforma que permite aos usuários realizar compras em minimercados autônomos localizados em condomínios residenciais. O serviço inclui:

• Acesso às lojas físicas através do aplicativo
• Escaneamento e pagamento de produtos
• Histórico de compras e recibos digitais
• Suporte ao cliente`
  },
  {
    title: "3. Cadastro e Conta",
    content: `Para utilizar o Selfmart, você deve criar uma conta fornecendo informações precisas e completas. Você é responsável por:

• Manter a confidencialidade de sua senha
• Todas as atividades realizadas em sua conta
• Notificar imediatamente sobre uso não autorizado
• Atualizar suas informações cadastrais quando necessário

O Selfmart reserva-se o direito de suspender ou encerrar contas que violem estes termos.`
  },
  {
    title: "4. Uso do Serviço",
    content: `Ao utilizar o Selfmart, você concorda em:

• Utilizar o serviço apenas para fins legais
• Não fraudar ou tentar fraudar o sistema de pagamentos
• Não danificar ou tentar danificar equipamentos das lojas
• Respeitar outros usuários e funcionários
• Seguir as regras de acesso estabelecidas pelo condomínio

Condutas inadequadas podem resultar em banimento permanente da plataforma.`
  },
  {
    title: "5. Pagamentos e Reembolsos",
    content: `Os pagamentos são processados de forma segura através de parceiros homologados. Em relação aos pagamentos:

• Todos os preços são exibidos em Reais (BRL)
• Aceitamos cartões de crédito, débito e Pix
• Reembolsos podem ser solicitados em até 7 dias para produtos com defeito
• Disputas de pagamento serão analisadas caso a caso

Os recibos digitais são enviados automaticamente após cada compra.`
  },
  {
    title: "6. Propriedade Intelectual",
    content: `Todo o conteúdo do aplicativo Selfmart, incluindo mas não limitado a:

• Logotipos e marcas registradas
• Design e interface do usuário
• Códigos e software
• Textos e imagens

São propriedade exclusiva do Selfmart ou de seus licenciadores e são protegidos por leis de propriedade intelectual.`
  },
  {
    title: "7. Limitação de Responsabilidade",
    content: `O Selfmart não se responsabiliza por:

• Indisponibilidade temporária do serviço
• Produtos consumidos após a data de validade
• Danos causados por mau uso do serviço
• Problemas de conectividade do usuário
• Ações de terceiros não autorizados

O serviço é fornecido "como está" sem garantias de qualquer tipo.`
  },
  {
    title: "8. Modificações dos Termos",
    content: `O Selfmart pode modificar estes Termos de Uso a qualquer momento. As alterações entram em vigor imediatamente após a publicação no aplicativo.

Recomendamos que você revise periodicamente estes termos para estar ciente de quaisquer alterações.`
  },
  {
    title: "9. Lei Aplicável",
    content: `Estes Termos de Uso são regidos pelas leis da República Federativa do Brasil. Qualquer disputa será submetida ao foro da Comarca de São Paulo, SP.`
  },
  {
    title: "10. Contato",
    content: `Para dúvidas sobre estes Termos de Uso, entre em contato:

Email: juridico@selfmart.com.br
Endereço: Av. Paulista, 1000 - São Paulo, SP
CEP: 01310-100`
  }
];

const Termos = () => {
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
              <FileText className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold">Termos de Uso</h1>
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
                <div className="text-muted-foreground whitespace-pre-line leading-relaxed">
                  {section.content}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 text-center text-muted-foreground text-sm">
            <p>
              Dúvidas? Consulte também nossa{" "}
              <button 
                onClick={() => navigate("/privacidade")}
                className="text-primary hover:underline"
              >
                Política de Privacidade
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

export default Termos;
