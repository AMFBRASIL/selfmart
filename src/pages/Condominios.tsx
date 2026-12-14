import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { motion, useScroll, useTransform } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { 
  Building2, 
  ShoppingCart, 
  ArrowLeft,
  CheckCircle2,
  Scan,
  CreditCard,
  Clock,
  Users,
  Shield,
  TrendingUp,
  Smartphone,
  Zap,
  MapPin,
  Phone,
  Mail,
  Send,
  Home,
  Package,
  Receipt,
  QrCode,
  Sparkles,
  Star,
  HeartHandshake,
  BadgeCheck,
  Timer,
  Wallet
} from "lucide-react";
import { toast } from "sonner";
import { useEmail } from "@/hooks/useEmail";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const Condominios = () => {
  const navigate = useNavigate();
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    telefone: "",
    condominio: "",
    cargo: "",
    unidades: "",
    cidade: "",
    mensagem: ""
  });
  const { sendQuoteRequestEmail, sendConfirmationEmail, isLoading } = useEmail();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Enviar email de solicitação de orçamento
    const result = await sendQuoteRequestEmail({
      name: formData.nome,
      email: formData.email,
      phone: formData.telefone,
      company: formData.condominio,
      type: "condominio",
      message: formData.mensagem || `Cargo: ${formData.cargo}\nUnidades: ${formData.unidades}\nCidade: ${formData.cidade}`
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
        message: "Sua solicitação foi recebida com sucesso! Nossa equipe comercial entrará em contato em breve para apresentar a solução ideal para seu condomínio."
      });
      
      toast.success("Formulário enviado com sucesso!", {
        description: "Redirecionando..."
      });
      
      // Limpar formulário
      setFormData({
        nome: "",
        email: "",
        telefone: "",
        condominio: "",
        cargo: "",
        unidades: "",
        cidade: "",
        mensagem: ""
      });
    } else {
      toast.error("Erro ao enviar formulário. Tente novamente.");
    }
  };

  const steps = [
    {
      icon: Building2,
      title: "Identificação do Espaço",
      description: "Analisamos o melhor local no seu condomínio para instalar o minimercado autônomo",
      image: "🏢",
      details: ["Análise de fluxo de moradores", "Dimensionamento ideal", "Projeto personalizado"]
    },
    {
      icon: Package,
      title: "Instalação Completa",
      description: "Equipamos o espaço com prateleiras inteligentes, câmeras e sistema de segurança",
      image: "📦",
      details: ["Instalação em até 15 dias", "Sem obras complexas", "Tecnologia plug & play"]
    },
    {
      icon: QrCode,
      title: "QR Code Exclusivo",
      description: "Cada morador acessa a loja pelo app escaneando o QR code na entrada",
      image: "📱",
      details: ["Cadastro simples pelo app", "Identificação por apartamento", "Acesso 24 horas"]
    },
    {
      icon: Scan,
      title: "Compra Autônoma",
      description: "Moradores escaneiam produtos, adicionam ao carrinho e pagam pelo app",
      image: "🛒",
      details: ["Escaneamento por código de barras", "Carrinho digital em tempo real", "Sem filas, sem espera"]
    },
    {
      icon: CreditCard,
      title: "Pagamento Digital",
      description: "Finalização rápida com PIX ou cartão, tudo pelo smartphone",
      image: "💳",
      details: ["PIX instantâneo", "Cartões de crédito/débito", "Histórico de compras"]
    },
    {
      icon: Receipt,
      title: "Liberação Automática",
      description: "QR code de saída gerado automaticamente após pagamento confirmado",
      image: "✅",
      details: ["Comprovante digital", "Saída rápida e segura", "Registro automático"]
    }
  ];

  const benefits = [
    {
      icon: Clock,
      title: "Disponível 24/7",
      description: "Moradores podem fazer compras a qualquer hora, inclusive de madrugada ou finais de semana",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Users,
      title: "Sem Funcionários",
      description: "Zero custos com funcionários, encargos trabalhistas ou turnos. Operação 100% automatizada",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: Shield,
      title: "Segurança Total",
      description: "Câmeras de monitoramento, acesso controlado por app e registro de todas as transações",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: TrendingUp,
      title: "Receita Extra",
      description: "O condomínio pode ter participação nos lucros ou aluguel do espaço comercial",
      color: "from-orange-500 to-red-500"
    },
    {
      icon: HeartHandshake,
      title: "Conveniência",
      description: "Produtos do dia a dia sem precisar sair do condomínio. Praticidade para todos os moradores",
      color: "from-pink-500 to-rose-500"
    },
    {
      icon: BadgeCheck,
      title: "Valorização",
      description: "Condomínios com minimercado autônomo se destacam no mercado imobiliário",
      color: "from-indigo-500 to-violet-500"
    }
  ];

  const features = [
    { icon: Timer, label: "Compra em 2 min", value: "Rapidez" },
    { icon: Wallet, label: "Sem dinheiro físico", value: "Praticidade" },
    { icon: Smartphone, label: "Tudo pelo app", value: "Tecnologia" },
    { icon: Star, label: "Produtos frescos", value: "Qualidade" }
  ];

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 -right-40 w-[600px] h-[600px] bg-gradient-to-br from-primary/20 to-emerald-500/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-gradient-to-tr from-emerald-500/15 to-primary/15 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-br from-primary/5 to-emerald-500/5 rounded-full blur-[150px]" />
      </div>

      {/* Navigation */}
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-50 bg-background/60 backdrop-blur-xl border-b border-border/50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-2 cursor-pointer"
              onClick={() => navigate("/website")}
            >
              <div className="w-10 h-10 bg-gradient-to-br from-primary via-emerald-400 to-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/25">
                <ShoppingCart className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-primary via-emerald-400 to-primary bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient">
                Selfmart
              </span>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button 
                variant="ghost" 
                onClick={() => navigate("/website")}
                className="gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                Voltar
              </Button>
            </motion.div>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <motion.section 
        style={{ opacity: heroOpacity }}
        className="relative pt-32 sm:pt-40 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden"
      >
        <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border)/0.3)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)/0.3)_1px,transparent_1px)] bg-[size:60px_60px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        
        <div className="relative max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary/20 to-emerald-500/20 rounded-full border border-primary/30 backdrop-blur-sm mb-8"
          >
            <Building2 className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium bg-gradient-to-r from-primary to-emerald-500 bg-clip-text text-transparent">
              Solução exclusiva para condomínios
            </span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6"
          >
            Transforme seu condomínio com um{" "}
            <span className="bg-gradient-to-r from-primary via-emerald-400 to-primary bg-[length:200%_auto] bg-clip-text text-transparent animate-gradient">
              minimercado inteligente
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto mb-10"
          >
            Ofereça conveniência 24 horas para seus moradores, gere receita extra para o condomínio 
            e modernize seu espaço com tecnologia de ponta.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap justify-center gap-6"
          >
            {features.map((feature, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05, y: -5 }}
                className="flex items-center gap-3 px-5 py-3 bg-card/80 backdrop-blur-sm rounded-2xl border border-border/50 shadow-lg"
              >
                <div className="w-10 h-10 bg-gradient-to-br from-primary/20 to-emerald-500/20 rounded-xl flex items-center justify-center">
                  <feature.icon className="w-5 h-5 text-primary" />
                </div>
                <div className="text-left">
                  <p className="text-xs text-muted-foreground">{feature.value}</p>
                  <p className="font-semibold text-sm">{feature.label}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Illustration Section - How it looks */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.h2 
              variants={fadeInUp}
              className="text-3xl sm:text-4xl font-bold mb-4"
            >
              Como o Selfmart funciona no seu{" "}
              <span className="bg-gradient-to-r from-primary to-emerald-500 bg-clip-text text-transparent">
                condomínio
              </span>
            </motion.h2>
            <motion.p 
              variants={fadeInUp}
              className="text-muted-foreground max-w-2xl mx-auto"
            >
              Uma experiência completa e intuitiva para moradores e administração
            </motion.p>
          </motion.div>

          {/* Visual Illustration */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative mb-20"
          >
            <div className="bg-gradient-to-br from-card via-card/80 to-card rounded-3xl border border-border/50 p-8 lg:p-12 shadow-2xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-emerald-500/5" />
              
              <div className="relative grid lg:grid-cols-3 gap-8">
                {/* Building Illustration */}
                <div className="lg:col-span-1 flex flex-col items-center justify-center">
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="relative"
                  >
                    <div className="text-8xl mb-4">🏢</div>
                    <div className="absolute -top-2 -right-2">
                      <div className="w-12 h-12 bg-gradient-to-br from-primary to-emerald-500 rounded-full flex items-center justify-center shadow-lg animate-pulse">
                        <Sparkles className="w-6 h-6 text-white" />
                      </div>
                    </div>
                  </motion.div>
                  <h3 className="text-xl font-bold mt-4">Seu Condomínio</h3>
                  <p className="text-muted-foreground text-sm text-center mt-2">
                    Espaço dedicado no térreo ou área comum
                  </p>
                </div>

                {/* Store Illustration */}
                <div className="lg:col-span-1 flex flex-col items-center justify-center">
                  <motion.div
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    className="relative bg-gradient-to-br from-primary/10 to-emerald-500/10 rounded-3xl p-8 border border-primary/20"
                  >
                    <div className="grid grid-cols-3 gap-3 mb-4">
                      {["🥛", "🍞", "🧃", "🍎", "🥤", "🍪"].map((emoji, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, scale: 0 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.1 * i }}
                          className="w-12 h-12 bg-card rounded-xl flex items-center justify-center shadow-md text-2xl"
                        >
                          {emoji}
                        </motion.div>
                      ))}
                    </div>
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-8 h-8 bg-gradient-to-br from-primary to-emerald-500 rounded-lg flex items-center justify-center">
                        <ShoppingCart className="w-4 h-4 text-white" />
                      </div>
                      <span className="font-bold text-sm">Selfmart</span>
                    </div>
                  </motion.div>
                  <h3 className="text-xl font-bold mt-4">Minimercado Autônomo</h3>
                  <p className="text-muted-foreground text-sm text-center mt-2">
                    Prateleiras inteligentes e produtos variados
                  </p>
                </div>

                {/* App Illustration */}
                <div className="lg:col-span-1 flex flex-col items-center justify-center">
                  <motion.div
                    animate={{ rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                    className="relative"
                  >
                    <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-[2rem] p-2 shadow-2xl border border-gray-700">
                      <div className="bg-background rounded-[1.5rem] w-32 h-56 flex flex-col items-center justify-center p-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-primary to-emerald-500 rounded-xl flex items-center justify-center mb-3">
                          <Scan className="w-6 h-6 text-white" />
                        </div>
                        <div className="w-full h-2 bg-muted rounded mb-2" />
                        <div className="w-3/4 h-2 bg-muted rounded mb-4" />
                        <div className="w-full h-8 bg-gradient-to-r from-primary to-emerald-500 rounded-lg" />
                      </div>
                    </div>
                    <div className="absolute -bottom-2 -right-2">
                      <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center shadow-lg">
                        <CheckCircle2 className="w-5 h-5 text-white" />
                      </div>
                    </div>
                  </motion.div>
                  <h3 className="text-xl font-bold mt-4">App do Morador</h3>
                  <p className="text-muted-foreground text-sm text-center mt-2">
                    Escaneia, compra e paga pelo celular
                  </p>
                </div>
              </div>

              {/* Connection Lines */}
              <div className="hidden lg:block absolute top-1/2 left-1/3 w-1/3 h-0.5 bg-gradient-to-r from-primary/50 to-emerald-500/50" style={{ transform: 'translateY(-50%)' }} />
              <div className="hidden lg:block absolute top-1/2 right-1/3 w-1/3 h-0.5 bg-gradient-to-r from-emerald-500/50 to-primary/50" style={{ transform: 'translateY(-50%)' }} />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Step by Step Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-muted/30 to-background">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.h2 
              variants={fadeInUp}
              className="text-3xl sm:text-4xl font-bold mb-4"
            >
              Jornada completa:{" "}
              <span className="bg-gradient-to-r from-primary to-emerald-500 bg-clip-text text-transparent">
                do interesse à operação
              </span>
            </motion.h2>
            <motion.p 
              variants={fadeInUp}
              className="text-muted-foreground max-w-2xl mx-auto"
            >
              Entenda cada etapa do processo, desde a análise até a operação do minimercado
            </motion.p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * i }}
              >
                <Card className="h-full p-6 bg-card/80 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-all hover:shadow-xl hover:shadow-primary/10 group">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="relative">
                      <div className="w-14 h-14 bg-gradient-to-br from-primary/20 to-emerald-500/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                        <step.icon className="w-7 h-7 text-primary" />
                      </div>
                      <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-br from-primary to-emerald-500 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-lg">
                        {i + 1}
                      </div>
                    </div>
                    <div className="text-4xl">{step.image}</div>
                  </div>
                  <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    {step.description}
                  </p>
                  <ul className="space-y-2">
                    {step.details.map((detail, j) => (
                      <li key={j} className="flex items-center gap-2 text-sm">
                        <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                        <span className="text-muted-foreground">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.h2 
              variants={fadeInUp}
              className="text-3xl sm:text-4xl font-bold mb-4"
            >
              Benefícios para{" "}
              <span className="bg-gradient-to-r from-primary to-emerald-500 bg-clip-text text-transparent">
                todos
              </span>
            </motion.h2>
            <motion.p 
              variants={fadeInUp}
              className="text-muted-foreground max-w-2xl mx-auto"
            >
              Vantagens para moradores, síndicos e administradoras
            </motion.p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * i }}
                whileHover={{ y: -10 }}
              >
                <Card className="h-full p-6 bg-card/80 backdrop-blur-sm border-border/50 hover:border-primary/30 transition-all overflow-hidden relative group">
                  <div className={`absolute inset-0 bg-gradient-to-br ${benefit.color} opacity-0 group-hover:opacity-5 transition-opacity`} />
                  <div className={`w-14 h-14 bg-gradient-to-br ${benefit.color} rounded-2xl flex items-center justify-center mb-4 shadow-lg`}>
                    <benefit.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-lg font-bold mb-2">{benefit.title}</h3>
                  <p className="text-muted-foreground text-sm">{benefit.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="formulario" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background via-muted/30 to-background">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-12"
          >
            <motion.div
              variants={fadeInUp}
              className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary/20 to-emerald-500/20 rounded-full border border-primary/30 backdrop-blur-sm mb-6"
            >
              <Mail className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium bg-gradient-to-r from-primary to-emerald-500 bg-clip-text text-transparent">
                Fale conosco
              </span>
            </motion.div>
            <motion.h2 
              variants={fadeInUp}
              className="text-3xl sm:text-4xl font-bold mb-4"
            >
              Leve o Selfmart para{" "}
              <span className="bg-gradient-to-r from-primary to-emerald-500 bg-clip-text text-transparent">
                seu condomínio
              </span>
            </motion.h2>
            <motion.p 
              variants={fadeInUp}
              className="text-muted-foreground max-w-2xl mx-auto"
            >
              Preencha o formulário abaixo e nossa equipe entrará em contato para apresentar a solução ideal para seu condomínio
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="p-8 lg:p-12 bg-card/80 backdrop-blur-sm border-border/50 shadow-2xl">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="nome" className="text-sm font-medium">
                      Nome completo *
                    </Label>
                    <Input
                      id="nome"
                      name="nome"
                      value={formData.nome}
                      onChange={handleInputChange}
                      placeholder="Seu nome"
                      required
                      className="h-12 bg-background/50"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-sm font-medium">
                      E-mail *
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="seu@email.com"
                      required
                      className="h-12 bg-background/50"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="telefone" className="text-sm font-medium">
                      Telefone / WhatsApp *
                    </Label>
                    <Input
                      id="telefone"
                      name="telefone"
                      value={formData.telefone}
                      onChange={handleInputChange}
                      placeholder="(11) 99999-9999"
                      required
                      className="h-12 bg-background/50"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="cargo" className="text-sm font-medium">
                      Seu cargo
                    </Label>
                    <Input
                      id="cargo"
                      name="cargo"
                      value={formData.cargo}
                      onChange={handleInputChange}
                      placeholder="Síndico, Administrador, Morador..."
                      className="h-12 bg-background/50"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="condominio" className="text-sm font-medium">
                      Nome do condomínio *
                    </Label>
                    <Input
                      id="condominio"
                      name="condominio"
                      value={formData.condominio}
                      onChange={handleInputChange}
                      placeholder="Residencial exemplo"
                      required
                      className="h-12 bg-background/50"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="unidades" className="text-sm font-medium">
                      Número de unidades
                    </Label>
                    <Input
                      id="unidades"
                      name="unidades"
                      value={formData.unidades}
                      onChange={handleInputChange}
                      placeholder="Ex: 100 apartamentos"
                      className="h-12 bg-background/50"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="cidade" className="text-sm font-medium">
                    Cidade / Estado *
                  </Label>
                  <Input
                    id="cidade"
                    name="cidade"
                    value={formData.cidade}
                    onChange={handleInputChange}
                    placeholder="São Paulo - SP"
                    required
                    className="h-12 bg-background/50"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="mensagem" className="text-sm font-medium">
                    Mensagem (opcional)
                  </Label>
                  <Textarea
                    id="mensagem"
                    name="mensagem"
                    value={formData.mensagem}
                    onChange={handleInputChange}
                    placeholder="Conte-nos mais sobre seu condomínio ou dúvidas..."
                    rows={4}
                    className="bg-background/50 resize-none"
                  />
                </div>

                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button 
                    type="submit" 
                    size="lg"
                    disabled={isLoading}
                    className="w-full h-14 text-lg bg-gradient-to-r from-primary via-emerald-400 to-primary bg-[length:200%_auto] hover:bg-[position:right_center] transition-all duration-500 shadow-xl shadow-primary/30"
                  >
                    {isLoading ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          className="w-5 h-5 border-2 border-white border-t-transparent rounded-full mr-2"
                        />
                        Enviando...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5 mr-2" />
                        Enviar Solicitação
                      </>
                    )}
                  </Button>
                </motion.div>

                <p className="text-center text-sm text-muted-foreground">
                  Ao enviar, você concorda com nossa política de privacidade. 
                  Seus dados serão usados apenas para contato comercial.
                </p>
              </form>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-primary/10 via-card to-emerald-500/10 rounded-3xl p-12 border border-border/50 shadow-2xl relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border)/0.2)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)/0.2)_1px,transparent_1px)] bg-[size:40px_40px]" />
            <div className="relative">
              <div className="text-6xl mb-6">🏠</div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                Pronto para modernizar seu condomínio?
              </h2>
              <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                Junte-se a dezenas de condomínios que já oferecem conveniência e tecnologia para seus moradores
              </p>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button 
                  size="lg" 
                  onClick={() => document.getElementById('formulario')?.scrollIntoView({ behavior: 'smooth' })}
                  className="h-14 px-8 text-lg bg-gradient-to-r from-primary via-emerald-400 to-primary bg-[length:200%_auto] hover:bg-[position:right_center] transition-all duration-500 shadow-xl shadow-primary/30"
                >
                  <Sparkles className="w-5 h-5 mr-2" />
                  Solicitar Proposta
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-border/50 bg-muted/30">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-emerald-500 rounded-lg flex items-center justify-center">
              <ShoppingCart className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold bg-gradient-to-r from-primary to-emerald-500 bg-clip-text text-transparent">
              Selfmart
            </span>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2024 Selfmart. Todos os direitos reservados.
          </p>
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => navigate("/website")}
            className="gap-2"
          >
            <Home className="w-4 h-4" />
            Voltar ao início
          </Button>
        </div>
      </footer>
    </div>
  );
};

export default Condominios;
