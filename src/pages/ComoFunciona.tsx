import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { 
  Smartphone, 
  Scan, 
  CreditCard, 
  ShoppingBag,
  ArrowRight,
  CheckCircle2,
  Building2,
  QrCode,
  Fingerprint,
  ShoppingCart
} from "lucide-react";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  animate: { transition: { staggerChildren: 0.1 } }
};

const steps = [
  {
    number: "01",
    icon: QrCode,
    title: "Acesse a loja",
    description: "Use o app para escanear o QR Code na entrada da loja. A porta se abre automaticamente para você.",
    color: "from-blue-500 to-cyan-500"
  },
  {
    number: "02",
    icon: Scan,
    title: "Escaneie os produtos",
    description: "Aponte a câmera para o código de barras de cada produto. Eles são adicionados ao seu carrinho virtual instantaneamente.",
    color: "from-primary to-emerald-500"
  },
  {
    number: "03",
    icon: CreditCard,
    title: "Finalize o pagamento",
    description: "Pague pelo app com cartão, Pix ou saldo digital. Rápido, seguro e sem filas.",
    color: "from-purple-500 to-pink-500"
  },
  {
    number: "04",
    icon: ShoppingBag,
    title: "Retire seus produtos",
    description: "Pegue sua sacola e saia. A porta libera automaticamente após a confirmação do pagamento.",
    color: "from-orange-500 to-red-500"
  }
];

const benefits = [
  "Sem filas de espera",
  "Disponível 24 horas",
  "Pagamento 100% digital",
  "Sem necessidade de funcionários",
  "Recibo digital instantâneo",
  "Produtos sempre frescos"
];

const ComoFunciona = () => {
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
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-6"
          >
            <Smartphone className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Experiência 100% digital</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6"
          >
            Como o{" "}
            <span className="bg-gradient-to-r from-primary to-emerald-500 bg-clip-text text-transparent">
              Selfmart
            </span>{" "}
            funciona?
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-muted-foreground max-w-3xl mx-auto"
          >
            Uma experiência de compra revolucionária em apenas 4 passos simples. 
            Sem filas, sem funcionários, sem complicações.
          </motion.p>
        </div>
      </section>

      {/* Steps Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 gap-8"
          >
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                variants={fadeInUp}
                className="relative group"
              >
                <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 rounded-3xl transition-opacity duration-500" 
                  style={{ backgroundImage: `linear-gradient(to bottom right, var(--tw-gradient-stops))` }} 
                />
                <div className="relative bg-card border border-border/50 rounded-3xl p-8 hover:border-primary/30 transition-all duration-300">
                  <div className="flex items-start gap-6">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center shrink-0 shadow-lg`}>
                      <step.icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <span className={`text-sm font-bold bg-gradient-to-r ${step.color} bg-clip-text text-transparent`}>
                          PASSO {step.number}
                        </span>
                      </div>
                      <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                  
                  {index < steps.length - 1 && (
                    <div className="hidden md:block absolute -bottom-4 left-1/2 transform -translate-x-1/2">
                      <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                        <ArrowRight className="w-4 h-4 text-primary rotate-90" />
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Visual Journey */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Jornada Visual</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Veja como é simples fazer suas compras no Selfmart
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Building2, title: "Entre na Loja", desc: "QR Code + App = Porta aberta" },
              { icon: Fingerprint, title: "Escolha & Escaneie", desc: "Adicione produtos ao carrinho digital" },
              { icon: CreditCard, title: "Pague & Saia", desc: "Pagamento automático, liberação instantânea" }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="text-center"
              >
                <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-primary/20 to-emerald-500/20 rounded-full flex items-center justify-center">
                  <item.icon className="w-16 h-16 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Por que escolher o Selfmart?</h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {benefits.map((benefit, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-3 p-4 bg-card rounded-xl border border-border/50"
              >
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                <span className="font-medium">{benefit}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-primary to-emerald-600 rounded-3xl p-12 text-center text-white"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Pronto para revolucionar seu condomínio?
            </h2>
            <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
              Leve a experiência do futuro para os moradores do seu condomínio
            </p>
            <Button 
              size="lg" 
              variant="secondary"
              onClick={() => navigate("/condominios")}
              className="h-14 px-8 text-lg"
            >
              Solicitar proposta
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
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

export default ComoFunciona;
