import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { toast } from "sonner";
import { useEmail } from "@/hooks/useEmail";
import { 
  ShoppingCart,
  Building2,
  Users,
  Mail,
  Phone,
  MessageSquare,
  Send,
  CheckCircle2,
  TrendingUp,
  Clock,
  Shield,
  Zap,
  BarChart3,
  Headphones,
  Award,
  MapPin,
  Briefcase,
  Globe,
  ArrowRight
} from "lucide-react";

const stats = [
  { value: "50+", label: "Lojas instaladas", icon: Building2 },
  { value: "100k+", label: "Usuários ativos", icon: Users },
  { value: "R$ 2M+", label: "Em vendas/mês", icon: TrendingUp },
  { value: "98%", label: "Satisfação", icon: Award }
];

const benefits = [
  {
    icon: Clock,
    title: "Funcionamento 24/7",
    description: "Sua loja opera todos os dias, sem interrupções"
  },
  {
    icon: Users,
    title: "Zero Funcionários",
    description: "Operação 100% autônoma, sem custos com pessoal"
  },
  {
    icon: TrendingUp,
    title: "Receita Recorrente",
    description: "Modelo de negócio com receita previsível"
  },
  {
    icon: Shield,
    title: "Segurança Total",
    description: "Monitoramento 24h e controle de acesso digital"
  },
  {
    icon: BarChart3,
    title: "Dashboard Completo",
    description: "Acompanhe métricas em tempo real"
  },
  {
    icon: Headphones,
    title: "Suporte Dedicado",
    description: "Equipe especializada à sua disposição"
  }
];

const segments = [
  { icon: Building2, title: "Condomínios Residenciais", desc: "Apartamentos e casas em condomínio" },
  { icon: Briefcase, title: "Escritórios e Coworkings", desc: "Espaços corporativos e empresariais" },
  { icon: Globe, title: "Universidades e Escolas", desc: "Instituições de ensino" },
  { icon: Users, title: "Hospitais e Clínicas", desc: "Ambientes de saúde" }
];

const Comercial = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    nome: "",
    empresa: "",
    cargo: "",
    email: "",
    telefone: "",
    segmento: "",
    unidades: "",
    cidade: "",
    estado: "",
    mensagem: "",
    comoConheceu: ""
  });
  const { sendQuoteRequestEmail, sendConfirmationEmail, isLoading } = useEmail();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Determinar tipo de cliente baseado no segmento
    let clientType: "condominio" | "construtora" | "investidor" = "condominio";
    if (formData.segmento === "construtora") clientType = "construtora";
    if (formData.segmento === "investidor") clientType = "investidor";
    
    // Enviar email de solicitação de orçamento
    const result = await sendQuoteRequestEmail({
      name: formData.nome,
      email: formData.email,
      phone: formData.telefone,
      company: formData.empresa,
      type: clientType,
      message: formData.mensagem || `Cargo: ${formData.cargo}\nUnidades: ${formData.unidades}\nCidade: ${formData.cidade}, ${formData.estado}\nComo conheceu: ${formData.comoConheceu}`
    }, {
      redirectOnSuccess: "/obrigado",
      redirectDelay: 1500
    });
    
    if (result?.success) {
      // Enviar email de confirmação para o cliente
      await sendConfirmationEmail({
        to: formData.email,
        name: formData.nome,
        subject: "Recebemos sua solicitação - Selfmart",
        message: "Sua solicitação foi recebida com sucesso! Nossa equipe comercial entrará em contato em até 24 horas úteis."
      });
      
      toast.success("Solicitação enviada com sucesso!", {
        description: "Redirecionando..."
      });
      
      // Limpar formulário
      setFormData({
        nome: "",
        empresa: "",
        cargo: "",
        email: "",
        telefone: "",
        segmento: "",
        unidades: "",
        cidade: "",
        estado: "",
        mensagem: "",
        comoConheceu: ""
      });
    } else {
      toast.error("Erro ao enviar solicitação. Tente novamente.");
    }
  };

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
            <div className="flex items-center gap-3">
              <Button onClick={() => navigate("/website")} variant="ghost">
                Voltar ao site
              </Button>
              <Button 
                onClick={() => document.getElementById("form-comercial")?.scrollIntoView({ behavior: "smooth" })}
                className="bg-gradient-to-r from-primary to-emerald-500"
              >
                Falar com vendas
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-emerald-500/5" />
        <div className="absolute top-20 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl" />
        
        <div className="max-w-7xl mx-auto relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-6">
                <Zap className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-primary">Área Comercial</span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Leve o{" "}
                <span className="bg-gradient-to-r from-primary to-emerald-500 bg-clip-text text-transparent">
                  Selfmart
                </span>{" "}
                para seu espaço
              </h1>
              
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Transforme áreas ociosas em minimercados autônomos de alta performance. 
                Sem investimento inicial, sem funcionários, sem complicações.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg"
                  onClick={() => document.getElementById("form-comercial")?.scrollIntoView({ behavior: "smooth" })}
                  className="h-14 px-8 bg-gradient-to-r from-primary to-emerald-500 text-lg"
                >
                  Solicitar proposta
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button 
                  size="lg"
                  variant="outline"
                  onClick={() => navigate("/como-funciona")}
                  className="h-14 px-8 text-lg"
                >
                  Ver como funciona
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="grid grid-cols-2 gap-4"
            >
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="bg-card border border-border/50 rounded-2xl p-6 text-center hover:border-primary/30 transition-all"
                >
                  <div className="w-12 h-12 mx-auto bg-gradient-to-br from-primary/20 to-emerald-500/20 rounded-xl flex items-center justify-center mb-3">
                    <stat.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="text-3xl font-bold bg-gradient-to-r from-primary to-emerald-500 bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Por que escolher o Selfmart?
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Oferecemos a solução mais completa do mercado para minimercados autônomos
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, i) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card border border-border/50 rounded-2xl p-6 hover:border-primary/30 transition-all group"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-primary to-emerald-500 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <benefit.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                <p className="text-muted-foreground">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Segments Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Para quem é o Selfmart?
            </h2>
            <p className="text-muted-foreground text-lg">
              Atendemos diversos segmentos com soluções personalizadas
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {segments.map((segment, i) => (
              <motion.div
                key={segment.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-gradient-to-br from-primary/5 to-emerald-500/5 border border-primary/20 rounded-2xl p-6 text-center hover:border-primary/40 transition-all"
              >
                <div className="w-16 h-16 mx-auto bg-gradient-to-br from-primary to-emerald-500 rounded-2xl flex items-center justify-center mb-4">
                  <segment.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-bold mb-1">{segment.title}</h3>
                <p className="text-sm text-muted-foreground">{segment.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section id="form-comercial" className="py-20 px-4 bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-4">
              <MessageSquare className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Fale com nossa equipe</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Solicite sua proposta comercial</h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Preencha o formulário abaixo e nossa equipe entrará em contato em até 24 horas úteis
            </p>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            onSubmit={handleSubmit}
            className="bg-card border border-border/50 rounded-3xl p-8 sm:p-10 space-y-6"
          >
            {/* Personal Info */}
            <div className="space-y-4">
              <h3 className="font-semibold text-lg flex items-center gap-2">
                <Users className="w-5 h-5 text-primary" />
                Dados de Contato
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Nome completo *</label>
                  <Input
                    required
                    value={formData.nome}
                    onChange={(e) => setFormData(prev => ({ ...prev, nome: e.target.value }))}
                    placeholder="Seu nome"
                    className="h-12"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Empresa / Condomínio *</label>
                  <Input
                    required
                    value={formData.empresa}
                    onChange={(e) => setFormData(prev => ({ ...prev, empresa: e.target.value }))}
                    placeholder="Nome da empresa ou condomínio"
                    className="h-12"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Cargo / Função</label>
                  <Input
                    value={formData.cargo}
                    onChange={(e) => setFormData(prev => ({ ...prev, cargo: e.target.value }))}
                    placeholder="Ex: Síndico, Gerente, Diretor"
                    className="h-12"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium flex items-center gap-2">
                    <Mail className="w-4 h-4 text-primary" />
                    E-mail corporativo *
                  </label>
                  <Input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                    placeholder="seu@email.com"
                    className="h-12"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium flex items-center gap-2">
                    <Phone className="w-4 h-4 text-primary" />
                    Telefone / WhatsApp *
                  </label>
                  <Input
                    type="tel"
                    required
                    value={formData.telefone}
                    onChange={(e) => setFormData(prev => ({ ...prev, telefone: e.target.value }))}
                    placeholder="(11) 99999-9999"
                    className="h-12"
                  />
                </div>
              </div>
            </div>

            {/* Project Info */}
            <div className="space-y-4 pt-4 border-t border-border/50">
              <h3 className="font-semibold text-lg flex items-center gap-2">
                <Building2 className="w-5 h-5 text-primary" />
                Informações do Projeto
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Segmento *</label>
                  <Select
                    value={formData.segmento}
                    onValueChange={(value) => setFormData(prev => ({ ...prev, segmento: value }))}
                  >
                    <SelectTrigger className="h-12">
                      <SelectValue placeholder="Selecione o segmento" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="condominio-residencial">Condomínio Residencial</SelectItem>
                      <SelectItem value="condominio-comercial">Condomínio Comercial</SelectItem>
                      <SelectItem value="escritorio">Escritório / Coworking</SelectItem>
                      <SelectItem value="universidade">Universidade / Escola</SelectItem>
                      <SelectItem value="hospital">Hospital / Clínica</SelectItem>
                      <SelectItem value="industria">Indústria / Fábrica</SelectItem>
                      <SelectItem value="hotel">Hotel / Pousada</SelectItem>
                      <SelectItem value="outro">Outro</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Número de unidades / pessoas</label>
                  <Select
                    value={formData.unidades}
                    onValueChange={(value) => setFormData(prev => ({ ...prev, unidades: value }))}
                  >
                    <SelectTrigger className="h-12">
                      <SelectValue placeholder="Selecione" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ate-50">Até 50</SelectItem>
                      <SelectItem value="51-100">51 a 100</SelectItem>
                      <SelectItem value="101-200">101 a 200</SelectItem>
                      <SelectItem value="201-500">201 a 500</SelectItem>
                      <SelectItem value="501-1000">501 a 1.000</SelectItem>
                      <SelectItem value="1000+">Mais de 1.000</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-primary" />
                    Cidade *
                  </label>
                  <Input
                    required
                    value={formData.cidade}
                    onChange={(e) => setFormData(prev => ({ ...prev, cidade: e.target.value }))}
                    placeholder="Sua cidade"
                    className="h-12"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Estado *</label>
                  <Select
                    value={formData.estado}
                    onValueChange={(value) => setFormData(prev => ({ ...prev, estado: value }))}
                  >
                    <SelectTrigger className="h-12">
                      <SelectValue placeholder="Selecione" />
                    </SelectTrigger>
                    <SelectContent>
                      {["AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO", "MA", "MT", "MS", "MG", "PA", "PB", "PR", "PE", "PI", "RJ", "RN", "RS", "RO", "RR", "SC", "SP", "SE", "TO"].map(uf => (
                        <SelectItem key={uf} value={uf}>{uf}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Additional Info */}
            <div className="space-y-4 pt-4 border-t border-border/50">
              <div className="space-y-2">
                <label className="text-sm font-medium">Como conheceu o Selfmart?</label>
                <Select
                  value={formData.comoConheceu}
                  onValueChange={(value) => setFormData(prev => ({ ...prev, comoConheceu: value }))}
                >
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder="Selecione" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="google">Google / Pesquisa</SelectItem>
                    <SelectItem value="redes-sociais">Redes Sociais</SelectItem>
                    <SelectItem value="indicacao">Indicação</SelectItem>
                    <SelectItem value="evento">Evento / Feira</SelectItem>
                    <SelectItem value="imprensa">Imprensa / Notícia</SelectItem>
                    <SelectItem value="outro">Outro</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-primary" />
                  Mensagem (opcional)
                </label>
                <Textarea
                  value={formData.mensagem}
                  onChange={(e) => setFormData(prev => ({ ...prev, mensagem: e.target.value }))}
                  placeholder="Conte-nos mais sobre seu projeto, necessidades específicas ou dúvidas..."
                  rows={4}
                />
              </div>
            </div>

            <div className="pt-4">
              <Button 
                type="submit" 
                size="lg" 
                disabled={isLoading}
                className="w-full h-14 bg-gradient-to-r from-primary to-emerald-500 text-lg"
              >
                {isLoading ? (
                  "Enviando..."
                ) : (
                  <>
                    Enviar solicitação comercial
                    <Send className="w-5 h-5 ml-2" />
                  </>
                )}
              </Button>
              <p className="text-center text-sm text-muted-foreground mt-4">
                Ao enviar, você concorda com nossa{" "}
                <button 
                  type="button"
                  onClick={() => navigate("/privacidade")}
                  className="text-primary hover:underline"
                >
                  Política de Privacidade
                </button>
              </p>
            </div>
          </motion.form>
        </div>
      </section>

      {/* Quick Contact */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-primary to-emerald-600 rounded-3xl p-8 sm:p-12"
          >
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="text-white">
                <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                  Prefere falar diretamente?
                </h2>
                <p className="opacity-90 mb-6">
                  Nossa equipe comercial está disponível para atendê-lo de segunda a sexta, das 9h às 18h.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm opacity-75">Telefone</p>
                      <p className="font-semibold">(11) 4000-1234</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm opacity-75">E-mail</p>
                      <p className="font-semibold">comercial@selfmart.com.br</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-4">
                <Button 
                  size="lg" 
                  variant="secondary"
                  className="h-14 text-lg"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  Ligar agora
                </Button>
                <Button 
                  size="lg" 
                  variant="outline"
                  className="h-14 text-lg bg-transparent border-white/30 text-white hover:bg-white/10"
                >
                  <MessageSquare className="w-5 h-5 mr-2" />
                  WhatsApp Business
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-12 px-4 border-t border-border/50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap items-center justify-center gap-8 text-muted-foreground">
            {[
              { icon: Shield, text: "Dados seguros" },
              { icon: CheckCircle2, text: "Empresa verificada" },
              { icon: Award, text: "Líder de mercado" },
              { icon: Headphones, text: "Suporte dedicado" }
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2">
                <item.icon className="w-5 h-5 text-primary" />
                <span className="text-sm">{item.text}</span>
              </div>
            ))}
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

export default Comercial;
