import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { 
  ShoppingCart,
  MapPin,
  Briefcase,
  ArrowRight,
  Heart,
  Rocket,
  Users,
  Coffee,
  GraduationCap,
  Plane
} from "lucide-react";

const benefits = [
  { icon: Heart, title: "Plano de Saúde", description: "Cobertura completa para você e dependentes" },
  { icon: Coffee, title: "Vale Refeição", description: "Alimentação garantida todos os dias" },
  { icon: GraduationCap, title: "Educação", description: "Bolsa de estudos e cursos de capacitação" },
  { icon: Plane, title: "Férias Flexíveis", description: "Organize suas férias como preferir" },
  { icon: Rocket, title: "Stock Options", description: "Seja sócio da empresa que você ajuda a construir" },
  { icon: Users, title: "Cultura Incrível", description: "Time diverso, colaborativo e inovador" }
];

const jobs = [
  {
    title: "Desenvolvedor(a) Full Stack Senior",
    department: "Engenharia",
    location: "São Paulo, SP (Híbrido)",
    type: "CLT",
    description: "Buscamos um(a) dev experiente para liderar projetos de alto impacto."
  },
  {
    title: "Product Designer",
    department: "Produto",
    location: "São Paulo, SP (Híbrido)",
    type: "CLT",
    description: "Crie experiências incríveis para milhares de usuários."
  },
  {
    title: "Analista de Operações",
    department: "Operações",
    location: "São Paulo, SP (Presencial)",
    type: "CLT",
    description: "Garanta a excelência operacional das nossas lojas."
  },
  {
    title: "Gerente Comercial",
    department: "Comercial",
    location: "Rio de Janeiro, RJ (Presencial)",
    type: "CLT",
    description: "Lidere a expansão do Selfmart na região sudeste."
  },
  {
    title: "Customer Success",
    department: "Sucesso do Cliente",
    location: "Remoto",
    type: "CLT",
    description: "Encante nossos clientes e parceiros diariamente."
  },
  {
    title: "Estágio em Marketing",
    department: "Marketing",
    location: "São Paulo, SP (Híbrido)",
    type: "Estágio",
    description: "Aprenda e cresça em um ambiente dinâmico e inovador."
  }
];

const Carreiras = () => {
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
            <Rocket className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Faça parte do futuro</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6"
          >
            Construa o futuro{" "}
            <span className="bg-gradient-to-r from-primary to-emerald-500 bg-clip-text text-transparent">
              com a gente
            </span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8"
          >
            Junte-se a um time apaixonado por inovação e tecnologia. 
            Aqui você cresce, aprende e faz a diferença.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Button 
              size="lg" 
              className="h-14 px-8 bg-gradient-to-r from-primary to-emerald-500"
              onClick={() => document.getElementById("vagas")?.scrollIntoView({ behavior: "smooth" })}
            >
              Ver vagas abertas
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Por que trabalhar aqui?</h2>
            <p className="text-muted-foreground text-lg">Benefícios que fazem a diferença</p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, i) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card border border-border/50 rounded-2xl p-6 hover:border-primary/30 transition-all"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-emerald-500/20 rounded-xl flex items-center justify-center mb-4">
                  <benefit.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-bold mb-2">{benefit.title}</h3>
                <p className="text-muted-foreground text-sm">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Jobs */}
      <section id="vagas" className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Vagas Abertas</h2>
            <p className="text-muted-foreground text-lg">Encontre sua próxima oportunidade</p>
          </motion.div>

          <div className="space-y-4">
            {jobs.map((job, i) => (
              <motion.div
                key={job.title}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card border border-border/50 rounded-2xl p-6 hover:border-primary/30 transition-all group cursor-pointer"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <h3 className="text-lg font-bold group-hover:text-primary transition-colors">
                        {job.title}
                      </h3>
                      <Badge variant="secondary">{job.type}</Badge>
                    </div>
                    <p className="text-muted-foreground text-sm mb-3">{job.description}</p>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Briefcase className="w-4 h-4" />
                        {job.department}
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {job.location}
                      </div>
                    </div>
                  </div>
                  <Button className="shrink-0">
                    Candidatar-se
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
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
            className="bg-gradient-to-br from-primary/10 to-emerald-500/10 border border-primary/30 rounded-3xl p-12 text-center"
          >
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">
              Não encontrou sua vaga?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              Envie seu currículo e entraremos em contato quando surgir uma oportunidade 
              que combine com seu perfil
            </p>
            <Button size="lg" variant="outline">
              Enviar currículo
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

export default Carreiras;
