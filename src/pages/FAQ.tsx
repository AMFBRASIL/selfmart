import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { 
  HelpCircle,
  ArrowRight,
  ShoppingCart,
  MessageCircle
} from "lucide-react";

const faqCategories = [
  {
    title: "Sobre o Selfmart",
    questions: [
      {
        q: "O que é o Selfmart?",
        a: "O Selfmart é um minimercado autônomo instalado dentro de condomínios. Os moradores podem fazer compras a qualquer hora do dia ou da noite, sem filas e sem funcionários, usando apenas o smartphone."
      },
      {
        q: "Como funciona o acesso à loja?",
        a: "O acesso é feito através do app Selfmart. Basta escanear o QR Code na entrada da loja e a porta se abre automaticamente. Apenas moradores cadastrados têm acesso."
      },
      {
        q: "Preciso baixar algum aplicativo?",
        a: "Sim, você precisa baixar o app Selfmart (disponível para iOS e Android) e criar sua conta. O processo é rápido e leva menos de 2 minutos."
      },
      {
        q: "A loja funciona 24 horas?",
        a: "Sim! O Selfmart está disponível 24 horas por dia, 7 dias por semana, incluindo feriados. Você pode fazer suas compras a qualquer momento."
      }
    ]
  },
  {
    title: "Compras e Pagamentos",
    questions: [
      {
        q: "Como faço para comprar?",
        a: "Após entrar na loja, escaneie o código de barras de cada produto com o app. Os itens são adicionados ao carrinho virtual. Ao finalizar, faça o pagamento pelo app e a porta será liberada."
      },
      {
        q: "Quais formas de pagamento são aceitas?",
        a: "Aceitamos cartão de crédito, débito e Pix. Você também pode adicionar saldo digital na sua conta Selfmart para pagamentos mais rápidos."
      },
      {
        q: "Posso pagar com dinheiro?",
        a: "Não, o Selfmart é 100% digital. Todas as transações são feitas pelo app, garantindo mais segurança e praticidade."
      },
      {
        q: "Como recebo o comprovante da compra?",
        a: "O recibo digital é enviado automaticamente para seu email e também fica disponível no histórico de compras do app."
      }
    ]
  },
  {
    title: "Para Condomínios",
    questions: [
      {
        q: "Quanto custa para instalar o Selfmart?",
        a: "O investimento inicial é zero para o condomínio. Cuidamos de toda a instalação, equipamentos e abastecimento. O condomínio recebe uma porcentagem das vendas."
      },
      {
        q: "Qual o espaço necessário?",
        a: "O espaço mínimo recomendado é de 15m², mas podemos adaptar o projeto para espaços a partir de 10m². Avaliamos cada caso individualmente."
      },
      {
        q: "Quem cuida do abastecimento e limpeza?",
        a: "Nossa equipe é responsável por todo o abastecimento, organização e limpeza da loja. O condomínio não tem nenhuma responsabilidade operacional."
      },
      {
        q: "Como é feito o monitoramento?",
        a: "A loja possui câmeras de segurança 24h, controle de acesso digital e sistema antifurto. Tudo é monitorado remotamente pela nossa central."
      }
    ]
  },
  {
    title: "Segurança",
    questions: [
      {
        q: "O que acontece se alguém tentar roubar?",
        a: "A loja possui múltiplas camadas de segurança: controle de acesso individual, câmeras, sistema antifurto e porta com trava magnética. Qualquer irregularidade é detectada imediatamente."
      },
      {
        q: "Meus dados estão seguros?",
        a: "Sim, utilizamos criptografia de ponta a ponta e seguimos todas as normas da LGPD. Seus dados pessoais e de pagamento estão protegidos."
      },
      {
        q: "E se houver problemas técnicos?",
        a: "Temos suporte técnico 24h. Em caso de qualquer problema, nossa equipe é acionada imediatamente para resolver a situação."
      }
    ]
  }
];

const FAQ = () => {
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

      {/* Hero */}
      <section className="pt-32 pb-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-6"
          >
            <HelpCircle className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Central de Ajuda</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6"
          >
            Perguntas{" "}
            <span className="bg-gradient-to-r from-primary to-emerald-500 bg-clip-text text-transparent">
              Frequentes
            </span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-muted-foreground max-w-3xl mx-auto"
          >
            Encontre respostas para as dúvidas mais comuns sobre o Selfmart
          </motion.p>
        </div>
      </section>

      {/* FAQ Categories */}
      <section className="py-12 px-4">
        <div className="max-w-4xl mx-auto space-y-12">
          {faqCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIndex * 0.1 }}
            >
              <h2 className="text-2xl font-bold mb-6 pb-2 border-b border-border/50">
                {category.title}
              </h2>
              
              <Accordion type="single" collapsible className="space-y-4">
                {category.questions.map((item, qIndex) => (
                  <AccordionItem 
                    key={qIndex} 
                    value={`${catIndex}-${qIndex}`}
                    className="bg-card border border-border/50 rounded-xl px-6 data-[state=open]:border-primary/30"
                  >
                    <AccordionTrigger className="text-left hover:no-underline py-5">
                      <span className="font-medium pr-4">{item.q}</span>
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground pb-5">
                      {item.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Still have questions */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-primary/10 to-emerald-500/10 border border-primary/30 rounded-3xl p-12 text-center"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-primary to-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <MessageCircle className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">
              Ainda tem dúvidas?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              Nossa equipe está pronta para ajudar. Entre em contato e responderemos o mais rápido possível.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                className="h-12 bg-gradient-to-r from-primary to-emerald-500"
              >
                Falar com suporte
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button 
                size="lg"
                variant="outline"
                onClick={() => navigate("/precos")}
              >
                Solicitar proposta
              </Button>
            </div>
          </motion.div>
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

export default FAQ;
