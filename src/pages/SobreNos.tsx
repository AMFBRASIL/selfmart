import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { 
  Target,
  Eye,
  Heart,
  Users,
  Lightbulb,
  Rocket,
  ShoppingCart,
  ArrowRight,
  MapPin,
  Calendar
} from "lucide-react";

const values = [
  {
    icon: Lightbulb,
    title: "Inovação",
    description: "Buscamos constantemente novas formas de melhorar a experiência de compra.",
    color: "from-yellow-500 to-orange-500"
  },
  {
    icon: Users,
    title: "Pessoas em Primeiro",
    description: "Cada decisão é tomada pensando no impacto positivo para nossos clientes.",
    color: "from-blue-500 to-cyan-500"
  },
  {
    icon: Heart,
    title: "Compromisso",
    description: "Entregamos mais do que prometemos, sempre com qualidade e dedicação.",
    color: "from-red-500 to-pink-500"
  },
  {
    icon: Rocket,
    title: "Agilidade",
    description: "Movemos rápido, aprendemos rápido e evoluímos constantemente.",
    color: "from-purple-500 to-violet-500"
  }
];

const timeline = [
  { year: "2022", title: "Fundação", description: "Nascemos com a missão de revolucionar o varejo em condomínios" },
  { year: "2023", title: "Primeira Loja", description: "Inauguramos nossa primeira loja autônoma em São Paulo" },
  { year: "2024", title: "Expansão", description: "Alcançamos 50+ lojas em 5 estados brasileiros" },
  { year: "2025", title: "Futuro", description: "Meta de 500 lojas e expansão para América Latina" }
];

const SobreNos = () => {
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
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6"
          >
            Sobre o{" "}
            <span className="bg-gradient-to-r from-primary to-emerald-500 bg-clip-text text-transparent">
              Selfmart
            </span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-muted-foreground max-w-3xl mx-auto"
          >
            Somos uma startup brasileira que está transformando a forma como as pessoas 
            fazem compras do dia a dia em seus condomínios
          </motion.p>
        </div>
      </section>

      {/* Mission, Vision */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-card border border-border/50 rounded-3xl p-8"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-primary to-emerald-500 rounded-xl flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-white" />
              </div>
              <h2 className="text-2xl font-bold mb-4">Nossa Missão</h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Democratizar o acesso a compras rápidas, convenientes e disponíveis 24 horas, 
                levando tecnologia de ponta para dentro dos lares brasileiros através de 
                minimercados autônomos em condomínios.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-card border border-border/50 rounded-3xl p-8"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center mb-6">
                <Eye className="w-7 h-7 text-white" />
              </div>
              <h2 className="text-2xl font-bold mb-4">Nossa Visão</h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Ser a maior rede de minimercados autônomos da América Latina até 2028, 
                presente em milhares de condomínios e reconhecida pela excelência em 
                tecnologia e experiência do cliente.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Nossos Valores</h2>
            <p className="text-muted-foreground text-lg">O que nos guia todos os dias</p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card border border-border/50 rounded-2xl p-6 text-center hover:border-primary/30 transition-all"
              >
                <div className={`w-14 h-14 mx-auto rounded-xl bg-gradient-to-br ${value.color} flex items-center justify-center mb-4`}>
                  <value.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-lg font-bold mb-2">{value.title}</h3>
                <p className="text-muted-foreground text-sm">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Nossa Jornada</h2>
          </motion.div>

          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-emerald-500 to-primary/20" />
            
            <div className="space-y-8">
              {timeline.map((item, i) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="relative flex gap-6 items-start"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-emerald-500 rounded-full flex items-center justify-center shrink-0 z-10">
                    <Calendar className="w-6 h-6 text-white" />
                  </div>
                  <div className="bg-card border border-border/50 rounded-2xl p-6 flex-1">
                    <span className="text-sm font-bold text-primary">{item.year}</span>
                    <h3 className="text-xl font-bold mt-1 mb-2">{item.title}</h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Numbers */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { value: "50+", label: "Lojas ativas" },
              { value: "100k+", label: "Clientes ativos" },
              { value: "5", label: "Estados brasileiros" },
              { value: "1M+", label: "Transações realizadas" }
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-primary to-emerald-500 bg-clip-text text-transparent mb-2">
                  {stat.value}
                </div>
                <div className="text-muted-foreground">{stat.label}</div>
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
              Quer fazer parte dessa história?
            </h2>
            <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
              Estamos sempre em busca de talentos e parceiros que compartilham nossa visão
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                variant="secondary"
                onClick={() => navigate("/carreiras")}
                className="h-12"
              >
                Ver vagas abertas
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                onClick={() => navigate("/precos")}
                className="h-12 bg-transparent border-white/30 text-white hover:bg-white/10"
              >
                Seja um parceiro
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

export default SobreNos;
