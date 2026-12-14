import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { 
  Clock, 
  DollarSign, 
  Users, 
  TrendingUp,
  Shield,
  Smartphone,
  BarChart3,
  Zap,
  CheckCircle2,
  ArrowRight,
  ShoppingCart,
  Building2,
  Wallet,
  UserCheck
} from "lucide-react";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const benefitsMoradores = [
  {
    icon: Clock,
    title: "Disponível 24/7",
    description: "Compre a qualquer hora do dia ou da noite, inclusive feriados e finais de semana.",
    color: "from-blue-500 to-cyan-500"
  },
  {
    icon: Zap,
    title: "Compras Rápidas",
    description: "Sem filas e sem espera. Finalize sua compra em menos de 2 minutos.",
    color: "from-yellow-500 to-orange-500"
  },
  {
    icon: Smartphone,
    title: "100% Digital",
    description: "Controle total pelo app. Histórico de compras, favoritos e pagamento integrado.",
    color: "from-primary to-emerald-500"
  },
  {
    icon: Shield,
    title: "Segurança Total",
    description: "Ambiente monitorado, acesso controlado e pagamentos criptografados.",
    color: "from-purple-500 to-pink-500"
  }
];

const benefitsCondominios = [
  {
    icon: DollarSign,
    title: "Receita Extra",
    description: "Gere receita adicional para o condomínio sem nenhum investimento inicial.",
    color: "from-green-500 to-emerald-500"
  },
  {
    icon: Users,
    title: "Sem Funcionários",
    description: "Operação 100% autônoma. Sem custos com contratação ou gestão de pessoal.",
    color: "from-blue-500 to-indigo-500"
  },
  {
    icon: TrendingUp,
    title: "Valorização",
    description: "Imóveis com amenidades inteligentes são mais valorizados no mercado.",
    color: "from-orange-500 to-red-500"
  },
  {
    icon: BarChart3,
    title: "Dashboard Completo",
    description: "Acompanhe vendas, estoque e métricas em tempo real pelo painel administrativo.",
    color: "from-purple-500 to-violet-500"
  }
];

const stats = [
  { value: "24h", label: "Disponibilidade" },
  { value: "2min", label: "Tempo médio de compra" },
  { value: "0", label: "Funcionários necessários" },
  { value: "100%", label: "Digital e sustentável" }
];

const Beneficios = () => {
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
            <CheckCircle2 className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Vantagens para todos</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6"
          >
            Benefícios que{" "}
            <span className="bg-gradient-to-r from-primary to-emerald-500 bg-clip-text text-transparent">
              transformam
            </span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-muted-foreground max-w-3xl mx-auto"
          >
            Descubra como o Selfmart traz vantagens reais para moradores e condomínios
          </motion.p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 px-4 border-y border-border/50 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl font-bold bg-gradient-to-r from-primary to-emerald-500 bg-clip-text text-transparent mb-2">
                  {stat.value}
                </div>
                <div className="text-muted-foreground text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits for Residents */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 mb-12"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-primary to-emerald-500 rounded-xl flex items-center justify-center">
              <UserCheck className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-3xl font-bold">Para Moradores</h2>
              <p className="text-muted-foreground">Conveniência e praticidade no dia a dia</p>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {benefitsMoradores.map((benefit, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group bg-card border border-border/50 rounded-2xl p-6 hover:border-primary/30 transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${benefit.color} flex items-center justify-center shrink-0`}>
                    <benefit.icon className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                    <p className="text-muted-foreground">{benefit.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits for Condos */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 mb-12"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center">
              <Building2 className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-3xl font-bold">Para Condomínios</h2>
              <p className="text-muted-foreground">Receita extra e valorização do empreendimento</p>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {benefitsCondominios.map((benefit, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group bg-card border border-border/50 rounded-2xl p-6 hover:border-primary/30 transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${benefit.color} flex items-center justify-center shrink-0`}>
                    <benefit.icon className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                    <p className="text-muted-foreground">{benefit.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">Selfmart vs. Mercado Tradicional</h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-card border border-border/50 rounded-2xl p-8"
            >
              <h3 className="text-xl font-bold mb-6 text-muted-foreground">Mercado Tradicional</h3>
              <ul className="space-y-4">
                {[
                  "Horário comercial limitado",
                  "Filas no caixa",
                  "Custos com funcionários",
                  "Deslocamento necessário",
                  "Pagamento demorado"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-muted-foreground">
                    <div className="w-5 h-5 rounded-full bg-red-500/20 flex items-center justify-center">
                      <span className="text-red-500 text-xs">✕</span>
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-primary/10 to-emerald-500/10 border border-primary/30 rounded-2xl p-8"
            >
              <h3 className="text-xl font-bold mb-6 bg-gradient-to-r from-primary to-emerald-500 bg-clip-text text-transparent">Selfmart</h3>
              <ul className="space-y-4">
                {[
                  "Disponível 24 horas",
                  "Zero filas de espera",
                  "Operação 100% autônoma",
                  "No térreo do prédio",
                  "Pagamento instantâneo"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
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
              Quer esses benefícios no seu condomínio?
            </h2>
            <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
              Solicite uma proposta personalizada e descubra como o Selfmart pode transformar seu espaço
            </p>
            <Button 
              size="lg" 
              variant="secondary"
              onClick={() => navigate("/precos")}
              className="h-14 px-8 text-lg"
            >
              Ver planos e preços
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

export default Beneficios;
