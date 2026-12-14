import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { motion, useScroll, useTransform } from "framer-motion";
import { useNavigate, Link } from "react-router-dom";
import { SEO, getOrganizationSchema, getWebSiteSchema } from "@/components/SEO";
import { seoConfig } from "@/config/seo";
import { useWhatsApp } from "@/hooks/useWhatsApp";
import { whatsappConfig } from "@/config/whatsapp";
import { 
  Smartphone, 
  ShoppingCart, 
  Shield, 
  Zap, 
  Building2, 
  Users, 
  TrendingUp,
  CheckCircle2,
  ArrowRight,
  Scan,
  CreditCard,
  Clock,
  Wifi,
  BarChart3,
  Lock,
  MessageCircle,
  ChevronRight,
  Play,
  Star,
  Sparkles
} from "lucide-react";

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

const scaleIn = {
  initial: { opacity: 0, scale: 0.9 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.5 }
};

const Website = () => {
  const navigate = useNavigate();
  const { openWhatsApp } = useWhatsApp();
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.15], [1, 0.95]);

  // Structured Data
  const structuredData = [
    getOrganizationSchema(),
    getWebSiteSchema()
  ];

  return (
    <>
      <SEO
        title={seoConfig.home.title}
        description={seoConfig.home.description}
        keywords={seoConfig.home.keywords}
        url={seoConfig.home.url}
        structuredData={structuredData}
      />
      <div className="min-h-screen bg-background overflow-x-hidden">
      {/* Animated Background Blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 -right-40 w-[600px] h-[600px] bg-gradient-to-br from-primary/20 to-emerald-500/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-gradient-to-tr from-emerald-500/15 to-primary/15 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />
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
              className="flex items-center gap-2"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-primary via-emerald-400 to-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/25">
                <ShoppingCart className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-primary via-emerald-400 to-primary bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient">
                Selfmart
              </span>
            </motion.div>
            <div className="hidden md:flex items-center gap-8">
              {["Como Funciona", "Benefícios", "Para Quem", "Contato"].map((item, i) => (
                <motion.a 
                  key={item}
                  href={`#${item.toLowerCase().replace(" ", "-")}`}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * i }}
                  className="relative text-muted-foreground hover:text-foreground transition-colors group"
                >
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-emerald-500 group-hover:w-full transition-all duration-300" />
                </motion.a>
              ))}
            </div>
            <div className="flex items-center gap-3">
              <Button 
                variant="ghost" 
                className="hidden sm:flex hover:bg-primary/10"
                onClick={() => window.open("https://app.selfmart.com.br", "_blank")}
              >
                Entrar
              </Button>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button 
                  className="bg-gradient-to-r from-primary via-emerald-400 to-primary bg-[length:200%_auto] hover:bg-[position:right_center] transition-all duration-500 shadow-lg shadow-primary/25"
                  onClick={() => navigate("/comercial")}
                >
                  <Sparkles className="w-4 h-4 mr-2" />
                  Começar Agora
                </Button>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <motion.section 
        style={{ opacity: heroOpacity, scale: heroScale }}
        className="relative pt-32 sm:pt-40 pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
      >
        {/* Animated Grid Background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border)/0.3)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)/0.3)_1px,transparent_1px)] bg-[size:60px_60px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        
        <div className="relative max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div 
              initial="initial"
              animate="animate"
              variants={staggerContainer}
              className="space-y-8"
            >
              <motion.div 
                variants={fadeInUp}
                className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary/20 to-emerald-500/20 rounded-full border border-primary/30 backdrop-blur-sm"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                >
                  <Zap className="w-4 h-4 text-primary" />
                </motion.div>
                <span className="text-sm font-medium bg-gradient-to-r from-primary to-emerald-500 bg-clip-text text-transparent">
                  Tecnologia que transforma o varejo
                </span>
              </motion.div>
              
              <motion.h1 
                variants={fadeInUp}
                className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] tracking-tight"
              >
                O minimercado inteligente que{" "}
                <span className="relative">
                  <span className="bg-gradient-to-r from-primary via-emerald-400 to-primary bg-[length:200%_auto] bg-clip-text text-transparent animate-gradient">
                    funciona sozinho
                  </span>
                  <motion.svg
                    className="absolute -bottom-2 left-0 w-full"
                    viewBox="0 0 300 12"
                    fill="none"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ delay: 1, duration: 1 }}
                  >
                    <path
                      d="M2 8C50 4 100 2 150 6C200 10 250 4 298 8"
                      stroke="url(#gradient)"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <defs>
                      <linearGradient id="gradient" x1="0" y1="0" x2="100%" y2="0">
                        <stop offset="0%" stopColor="hsl(158 64% 52%)" />
                        <stop offset="100%" stopColor="hsl(158 64% 42%)" />
                      </linearGradient>
                    </defs>
                  </motion.svg>
                </span>
              </motion.h1>
              
              <motion.p 
                variants={fadeInUp}
                className="text-lg sm:text-xl text-muted-foreground max-w-lg leading-relaxed"
              >
                Compras rápidas, sem filas, sem funcionários e com controle total pelo app. 
                A revolução do varejo autônomo chegou ao seu condomínio.
              </motion.p>
              
              <motion.div 
                variants={fadeInUp}
                className="flex flex-col sm:flex-row gap-4"
              >
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                  <Button 
                    size="lg" 
                    className="h-14 px-8 text-lg bg-gradient-to-r from-primary via-emerald-400 to-primary bg-[length:200%_auto] hover:bg-[position:right_center] transition-all duration-500 shadow-xl shadow-primary/30 group"
                    onClick={() => navigate("/condominios")}
                  >
                    Quero levar para meu condomínio
                    <motion.span
                      initial={{ x: 0 }}
                      whileHover={{ x: 5 }}
                      className="ml-2"
                    >
                      <ArrowRight className="w-5 h-5" />
                    </motion.span>
                  </Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                  <Button size="lg" variant="outline" className="h-14 px-8 text-lg border-2 hover:bg-primary/5 hover:border-primary/50 group">
                    <Play className="w-5 h-5 mr-2 group-hover:text-primary transition-colors" />
                    Ver demonstração
                  </Button>
                </motion.div>
              </motion.div>
              
              <motion.div 
                variants={fadeInUp}
                className="flex flex-wrap items-center gap-6 pt-4"
              >
                {[
                  { icon: CheckCircle2, text: "Sem funcionários" },
                  { icon: Clock, text: "24 horas" },
                  { icon: Shield, text: "100% digital" }
                ].map((item, i) => (
                  <motion.div 
                    key={i}
                    whileHover={{ scale: 1.05 }}
                    className="flex items-center gap-2 px-3 py-1.5 bg-muted/50 rounded-full"
                  >
                    <item.icon className="w-4 h-4 text-primary" />
                    <span className="text-sm text-muted-foreground">{item.text}</span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
            
            {/* Hero Image/Mockup */}
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative z-10"
            >
              <div className="relative z-20">
                {/* Phone Mockup */}
                <motion.div 
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="relative mx-auto w-72 sm:w-80"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary via-emerald-400 to-primary rounded-[3rem] blur-3xl opacity-30 scale-110" />
                  <div className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-[3rem] p-3 shadow-2xl shadow-primary/20 z-10 border border-gray-700/50">
                    {/* Dynamic Island */}
                    <div className="absolute top-4 left-1/2 -translate-x-1/2 w-24 h-7 bg-black rounded-full z-20" />
                    <div className="bg-background rounded-[2.5rem] overflow-hidden aspect-[9/19]">
                      <div className="h-full bg-gradient-to-br from-primary/10 via-background to-emerald-500/10 p-6 flex flex-col pt-10">
                        <div className="flex items-center justify-between mb-6">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-gradient-to-br from-primary to-emerald-500 rounded-lg flex items-center justify-center shadow-lg">
                              <ShoppingCart className="w-4 h-4 text-white" />
                            </div>
                            <span className="font-bold text-sm">Selfmart</span>
                          </div>
                          <div className="w-8 h-8 bg-gradient-to-br from-muted to-muted/50 rounded-full" />
                        </div>
                        
                        <div className="flex-1 space-y-4">
                          <motion.div 
                            whileHover={{ scale: 1.02 }}
                            className="bg-gradient-to-br from-card to-card/80 rounded-2xl p-4 shadow-lg border border-border/50"
                          >
                            <div className="flex items-center gap-3">
                              <div className="w-12 h-12 bg-gradient-to-br from-primary/30 to-emerald-500/30 rounded-xl flex items-center justify-center">
                                <Scan className="w-6 h-6 text-primary" />
                              </div>
                              <div>
                                <p className="font-semibold text-sm">Escanear Produto</p>
                                <p className="text-xs text-muted-foreground">Aponte para o código</p>
                              </div>
                            </div>
                          </motion.div>
                          
                          <div className="grid grid-cols-2 gap-3">
                            {[1, 2, 3, 4].map((i) => (
                              <motion.div 
                                key={i} 
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.5 + (i * 0.1) }}
                                className="bg-gradient-to-br from-card to-card/50 rounded-xl p-3 shadow-md border border-border/30"
                              >
                                <div className="w-full aspect-square bg-gradient-to-br from-muted to-muted/50 rounded-lg mb-2" />
                                <div className="h-2 bg-muted rounded w-3/4 mb-1" />
                                <div className="h-2 bg-primary/30 rounded w-1/2" />
                              </motion.div>
                            ))}
                          </div>
                        </div>
                        
                        <motion.div 
                          whileHover={{ scale: 1.02 }}
                          className="mt-4 bg-gradient-to-r from-primary to-emerald-500 text-white rounded-2xl p-4 text-center shadow-lg"
                        >
                          <p className="text-sm font-medium opacity-90">Carrinho: 3 itens</p>
                          <p className="text-lg font-bold">R$ 45,90</p>
                        </motion.div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
              
              {/* Floating Cards */}
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8, duration: 0.5 }}
                className="absolute top-10 -left-8 z-30"
              >
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="bg-card/90 backdrop-blur-xl p-4 rounded-2xl shadow-2xl border border-border/50"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center shadow-lg">
                      <CheckCircle2 className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Pagamento</p>
                      <p className="font-bold text-sm bg-gradient-to-r from-green-500 to-emerald-500 bg-clip-text text-transparent">Aprovado!</p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1, duration: 0.5 }}
                className="absolute bottom-24 -right-4 z-30"
              >
                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                  className="bg-card/90 backdrop-blur-xl p-4 rounded-2xl shadow-2xl border border-border/50"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-primary to-emerald-500 rounded-full flex items-center justify-center shadow-lg">
                      <Clock className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Tempo médio</p>
                      <p className="font-bold text-sm">2 minutos</p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Logos Section */}
      <section className="py-16 border-y border-border/50 bg-gradient-to-r from-muted/30 via-background to-muted/30 relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent,hsl(var(--primary)/0.03),transparent)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center text-sm text-muted-foreground mb-10 tracking-widest uppercase"
          >
            Tecnologia de ponta para condomínios modernos
          </motion.p>
          <motion.div 
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="flex flex-wrap justify-center items-center gap-10 sm:gap-16"
          >
            {[
              { icon: Wifi, label: "NFC" },
              { icon: BarChart3, label: "Cloud" },
              { icon: Smartphone, label: "IoT" },
              { icon: CreditCard, label: "Mobile Pay" },
              { icon: Sparkles, label: "AI" }
            ].map((tech, i) => (
              <motion.div 
                key={tech.label}
                variants={scaleIn}
                whileHover={{ scale: 1.1, y: -2 }}
                className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors cursor-default"
              >
                <tech.icon className="w-5 h-5" />
                <span className="font-semibold tracking-wide">{tech.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section id="como-funciona" className="py-28 px-4 sm:px-6 lg:px-8 relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(var(--primary)/0.05),transparent_70%)]" />
        <div className="max-w-7xl mx-auto relative">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-6"
            >
              <Zap className="w-4 h-4" />
              Simples e rápido
            </motion.div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              Como funciona?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Simples assim: entre, escaneie, pague e saia. Sem filas, sem complicação.
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                icon: Smartphone,
                title: "Baixe o App",
                description: "Cadastre-se em segundos e tenha acesso ao minimercado do seu condomínio"
              },
              {
                step: "02",
                icon: Scan,
                title: "Entre no Mercado",
                description: "Use o QR Code do app para liberar a entrada no minimercado"
              },
              {
                step: "03",
                icon: ShoppingCart,
                title: "Escaneie Produtos",
                description: "Aponte a câmera para os códigos de barra e adicione ao carrinho"
              },
              {
                step: "04",
                icon: CreditCard,
                title: "Pague e Saia",
                description: "Finalize o pagamento no app e saia com suas compras"
              }
            ].map((item, index) => (
              <motion.div 
                key={index} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="relative group"
              >
                <div className="text-7xl font-bold bg-gradient-to-b from-primary/20 to-transparent bg-clip-text text-transparent absolute -top-6 -left-2 select-none">
                  {item.step}
                </div>
                <Card className="relative p-6 h-full bg-gradient-to-br from-card via-card to-muted/30 border-2 border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 group-hover:-translate-y-2">
                  <motion.div 
                    whileHover={{ rotate: [0, -10, 10, 0] }}
                    transition={{ duration: 0.5 }}
                    className="w-16 h-16 bg-gradient-to-br from-primary via-emerald-400 to-primary rounded-2xl flex items-center justify-center mb-6 shadow-xl shadow-primary/30"
                  >
                    <item.icon className="w-8 h-8 text-white" />
                  </motion.div>
                  <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                </Card>
                {index < 3 && (
                  <ChevronRight className="hidden md:block absolute -right-4 top-1/2 -translate-y-1/2 w-8 h-8 text-primary/30" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="beneficios" className="py-28 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/5 via-background to-emerald-500/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-emerald-500/5 rounded-full blur-[80px]" />
        
        <div className="max-w-7xl mx-auto relative">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-6"
              >
                <Star className="w-4 h-4" />
                Diferenciais
              </motion.div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
                Por que escolher a{" "}
                <span className="bg-gradient-to-r from-primary via-emerald-400 to-primary bg-[length:200%_auto] bg-clip-text text-transparent animate-gradient">
                  Selfmart?
                </span>
              </h2>
              <p className="text-xl text-muted-foreground mb-10 leading-relaxed">
                Transformamos espaços ociosos em minimercados lucrativos e convenientes para moradores.
              </p>
              
              <div className="space-y-6">
                {[
                  {
                    icon: Clock,
                    title: "Disponível 24/7",
                    description: "Compre a qualquer hora do dia ou da noite, sem depender de horários comerciais"
                  },
                  {
                    icon: Lock,
                    title: "Seguro e Controlado",
                    description: "Acesso exclusivo para moradores, com câmeras e controle total de estoque"
                  },
                  {
                    icon: BarChart3,
                    title: "Gestão Inteligente",
                    description: "Dashboard completo para síndicos acompanharem vendas e estoque em tempo real"
                  },
                  {
                    icon: TrendingUp,
                    title: "Receita Extra",
                    description: "O condomínio pode gerar renda com comissões sobre as vendas"
                  }
                ].map((benefit, index) => (
                  <motion.div 
                    key={index} 
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ x: 10 }}
                    className="flex gap-4 p-4 rounded-2xl hover:bg-card/50 transition-all cursor-default group"
                  >
                    <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-primary/20 to-emerald-500/20 rounded-xl flex items-center justify-center group-hover:from-primary/30 group-hover:to-emerald-500/30 transition-colors">
                      <benefit.icon className="w-7 h-7 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-1 group-hover:text-primary transition-colors">{benefit.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary to-emerald-500 rounded-3xl blur-3xl opacity-15" />
              <div className="relative bg-gradient-to-br from-card via-card to-muted/50 rounded-3xl p-4 sm:p-8 border-2 border-border/50 shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=800&q=80" 
                  alt="Minimercado moderno"
                  className="rounded-2xl shadow-xl w-full object-cover aspect-[4/3]"
                />
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  className="absolute -bottom-6 -right-6 bg-card/95 backdrop-blur-xl p-6 rounded-2xl shadow-2xl border border-border/50"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary via-emerald-400 to-primary rounded-2xl flex items-center justify-center shadow-lg">
                      <TrendingUp className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Economia média</p>
                      <p className="text-3xl font-bold bg-gradient-to-r from-primary to-emerald-500 bg-clip-text text-transparent">70%</p>
                      <p className="text-xs text-muted-foreground">em custos operacionais</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Target Audience */}
      <section id="para-quem" className="py-28 px-4 sm:px-6 lg:px-8 relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(var(--primary)/0.05),transparent_50%)]" />
        <div className="max-w-7xl mx-auto relative">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-6"
            >
              <Users className="w-4 h-4" />
              Soluções para todos
            </motion.div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              Para quem é a Selfmart?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Soluções personalizadas para cada perfil de parceiro
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Building2,
                title: "Condomínios",
                audience: "Síndicos e Administradoras",
                benefits: [
                  "Comodidade para moradores",
                  "Valorização do empreendimento",
                  "Receita extra mensal",
                  "Zero gestão operacional"
                ],
                cta: "Quero no meu condomínio",
                gradient: "from-blue-500 to-cyan-500"
              },
              {
                icon: Users,
                title: "Construtoras",
                audience: "Incorporadoras e Loteadoras",
                benefits: [
                  "Diferencial competitivo",
                  "Aumento no VGV",
                  "Infraestrutura já inclusa",
                  "Marketing de inovação"
                ],
                cta: "Falar com comercial",
                gradient: "from-primary to-emerald-500"
              },
              {
                icon: TrendingUp,
                title: "Investidores",
                audience: "Operadores e Franqueados",
                benefits: [
                  "Modelo escalável",
                  "Baixo custo operacional",
                  "Tecnologia proprietária",
                  "Suporte completo"
                ],
                cta: "Ver oportunidades",
                gradient: "from-purple-500 to-pink-500"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
              >
                <Card className="p-8 h-full hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-2 border-border/50 hover:border-primary/50 bg-gradient-to-br from-card via-card to-muted/20 group">
                  <motion.div 
                    whileHover={{ rotate: [0, -5, 5, 0], scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                    className={`w-16 h-16 bg-gradient-to-br ${item.gradient} rounded-2xl flex items-center justify-center mb-6 shadow-xl`}
                  >
                    <item.icon className="w-8 h-8 text-white" />
                  </motion.div>
                  <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">{item.title}</h3>
                  <p className="text-primary font-medium mb-6">{item.audience}</p>
                  <ul className="space-y-3 mb-8">
                    {item.benefits.map((benefit, i) => (
                      <motion.li 
                        key={i} 
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 + (i * 0.1) }}
                        className="flex items-center gap-3 text-muted-foreground"
                      >
                        <div className="w-5 h-5 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0">
                          <CheckCircle2 className="w-3 h-3 text-primary" />
                        </div>
                        {benefit}
                      </motion.li>
                    ))}
                  </ul>
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button 
                      className={`w-full bg-gradient-to-r ${item.gradient} hover:opacity-90 shadow-lg`}
                      onClick={() => navigate("/comercial")}
                    >
                      {item.cta}
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </motion.div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-emerald-500 to-primary bg-[length:200%_auto] animate-gradient" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMtNi42MjcgMC0xMiA1LjM3My0xMiAxMnM1LjM3MyAxMiAxMiAxMiAxMi01LjM3MyAxMi0xMi01LjM3My0xMi0xMi0xMnptMCAxOGMtMy4zMTQgMC02LTIuNjg2LTYtNnMyLjY4Ni02IDYtNiA2IDIuNjg2IDYgNi0yLjY4NiA2LTYgNnoiIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iLjA1Ii8+PC9nPjwvc3ZnPg==')] opacity-30" />
        
        <div className="max-w-7xl mx-auto relative">
          <motion.div 
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white"
          >
            {[
              { value: "50+", label: "Condomínios" },
              { value: "10k+", label: "Usuários ativos" },
              { value: "24/7", label: "Disponibilidade" },
              { value: "2 min", label: "Tempo médio" }
            ].map((stat, index) => (
              <motion.div 
                key={index}
                variants={fadeInUp}
                whileHover={{ scale: 1.05 }}
                className="p-4"
              >
                <motion.p 
                  initial={{ scale: 0.5 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, type: "spring" }}
                  className="text-5xl sm:text-6xl font-bold mb-2 drop-shadow-lg"
                >
                  {stat.value}
                </motion.p>
                <p className="text-white/80 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-28 px-4 sm:px-6 lg:px-8 relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,hsl(var(--primary)/0.05),transparent_50%)]" />
        <div className="max-w-7xl mx-auto relative">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-6"
            >
              <MessageCircle className="w-4 h-4" />
              Depoimentos
            </motion.div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              O que dizem sobre nós
            </h2>
            <p className="text-xl text-muted-foreground">
              Síndicos e moradores satisfeitos em todo o Brasil
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                quote: "A Selfmart revolucionou nosso condomínio. Os moradores adoram a praticidade e nós geramos receita extra todo mês.",
                author: "Carlos Silva",
                role: "Síndico, Cond. Parque das Flores",
                avatar: "CS"
              },
              {
                quote: "Comprar no minimercado às 23h sem precisar sair do condomínio? Isso é o futuro. Não volto mais ao modelo antigo.",
                author: "Ana Paula",
                role: "Moradora, Cond. Vista Verde",
                avatar: "AP"
              },
              {
                quote: "Como construtora, oferecemos a Selfmart como diferencial e nossos clientes valorizam muito essa comodidade.",
                author: "Roberto Mendes",
                role: "Diretor, RM Incorporadora",
                avatar: "RM"
              }
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
              >
                <Card className="p-8 h-full bg-gradient-to-br from-card via-card to-muted/30 border-2 border-border/50 hover:border-primary/30 hover:shadow-xl transition-all duration-300 group">
                  <div className="flex items-center gap-1 mb-6">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <motion.div
                        key={star}
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 + (star * 0.05) }}
                      >
                        <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                      </motion.div>
                    ))}
                  </div>
                  <p className="text-lg mb-8 text-muted-foreground leading-relaxed italic">
                    "{testimonial.quote}"
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-primary via-emerald-400 to-primary rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <p className="font-bold group-hover:text-primary transition-colors">{testimonial.author}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contato" className="py-28 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMtNi42MjcgMC0xMiA1LjM3My0xMiAxMnM1LjM3MyAxMiAxMiAxMiAxMi01LjM3MyAxMi0xMi01LjM3My0xMi0xMi0xMnptMCAxOGMtMy4zMTQgMC02LTIuNjg2LTYtNnMyLjY4Ni02IDYtNiA2IDIuNjg2IDYgNi0yLjY4NiA2LTYgNnoiIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iLjAyIi8+PC9nPjwvc3ZnPg==')] opacity-50" />
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-emerald-500/10 rounded-full blur-[80px]" />
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center relative"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary/20 rounded-full text-primary text-sm font-medium mb-8"
          >
            <Sparkles className="w-4 h-4" />
            Comece agora
          </motion.div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-white leading-tight">
            Pronto para transformar seu condomínio?
          </h2>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            Entre em contato e descubra como levar a Selfmart para o seu espaço. 
            Instalação rápida, sem obras e com suporte completo.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
              <Button 
                size="lg" 
                className="h-16 px-10 text-lg bg-gradient-to-r from-primary via-emerald-400 to-primary bg-[length:200%_auto] hover:bg-[position:right_center] transition-all duration-500 shadow-2xl shadow-primary/40"
                onClick={() => navigate("/comercial")}
              >
                Solicitar Proposta
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
              <Button 
                size="lg" 
                variant="outline" 
                className="h-16 px-10 text-lg border-2 border-white/30 text-white bg-black/50 hover:bg-black/70 hover:border-white/50"
                onClick={() => openWhatsApp(whatsappConfig.phoneNumber, whatsappConfig.messages.comercial)}
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                WhatsApp Comercial
              </Button>
            </motion.div>
          </div>
          
          <motion.div 
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid sm:grid-cols-3 gap-8 text-center"
          >
            {[
              { icon: Shield, title: "Instalação Gratuita", desc: "Sem custos iniciais" },
              { icon: Zap, title: "Ativação em 48h", desc: "Rápido e sem obras" },
              { icon: Users, title: "Suporte 24/7", desc: "Sempre disponível" }
            ].map((item, i) => (
              <motion.div 
                key={i}
                variants={fadeInUp}
                whileHover={{ y: -5 }}
                className="p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10"
              >
                <item.icon className="w-10 h-10 mx-auto mb-4 text-primary" />
                <p className="font-bold text-white text-lg">{item.title}</p>
                <p className="text-gray-400">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-900 text-white relative">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-2 mb-6"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-primary via-emerald-400 to-primary rounded-xl flex items-center justify-center shadow-lg">
                  <ShoppingCart className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-bold">Selfmart</span>
              </motion.div>
              <p className="text-gray-400 leading-relaxed">
                Transformando condomínios em espaços inteligentes através de minimercados autônomos que unem tecnologia de ponta, comodidade 24/7 e gestão automatizada. A revolução do varejo que gera valor para moradores e receita para administradores.
              </p>
            </div>
            
            {[
              {
                title: "Produto",
                links: [
                  { text: "Como Funciona", path: "/como-funciona" },
                  { text: "Benefícios", path: "/beneficios" },
                  { text: "Preços", path: "/precos" },
                  { text: "FAQ", path: "/faq" }
                ]
              },
              {
                title: "Empresa",
                links: [
                  { text: "Sobre Nós", path: "/sobre-nos" },
                  { text: "Blog", path: "/blog" },
                  { text: "Carreiras", path: "/carreiras" },
                  { text: "Imprensa", path: "/imprensa" }
                ]
              },
              {
                title: "Contato",
                links: [
                  { text: "contato@selfmart.com.br", path: "mailto:contato@selfmart.com.br" },
                  { text: "(11) 9.8440-1158", path: "tel:+5511984401158" },
                  { text: "São Paulo, SP", path: "#" }
                ]
              }
            ].map((section, i) => (
              <div key={i}>
                <h4 className="font-bold mb-6 text-lg">{section.title}</h4>
                <ul className="space-y-4 text-gray-400">
                  {section.links.map((link, j) => (
                    <li key={j}>
                      {link.path.startsWith("http") || link.path.startsWith("mailto") || link.path.startsWith("tel") || link.path === "#" ? (
                        <a href={link.path} className="hover:text-primary transition-colors duration-300 flex items-center gap-2 group">
                          <span className="w-0 h-0.5 bg-primary group-hover:w-3 transition-all duration-300" />
                          {link.text}
                        </a>
                      ) : (
                        <Link to={link.path} className="hover:text-primary transition-colors duration-300 flex items-center gap-2 group">
                          <span className="w-0 h-0.5 bg-primary group-hover:w-3 transition-all duration-300" />
                          {link.text}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          
          <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-gray-400">
              © 2024 Selfmart. Todos os direitos reservados.
            </p>
            <div className="flex gap-6 text-gray-400">
              <Link to="/termos" className="hover:text-primary transition-colors duration-300">
                Termos de Uso
              </Link>
              <Link to="/privacidade" className="hover:text-primary transition-colors duration-300">
                Privacidade
              </Link>
              <Link to="/cookies" className="hover:text-primary transition-colors duration-300">
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </footer>
      </div>
    </>
  );
};

export default Website;
