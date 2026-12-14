import { motion } from "framer-motion";
import { CheckCircle, ArrowLeft, Phone, MessageCircle, Clock, Mail, ShoppingCart, Sparkles, PartyPopper, Gift, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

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

const Obrigado = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      {/* Animated Background Blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 -right-40 w-[600px] h-[600px] bg-gradient-to-br from-primary/20 to-emerald-500/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-gradient-to-tr from-emerald-500/15 to-primary/15 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-gradient-to-br from-green-400/10 to-emerald-600/10 rounded-full blur-[80px] animate-pulse" style={{ animationDelay: '0.5s' }} />
      </div>

      {/* Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border)/0.3)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)/0.3)_1px,transparent_1px)] bg-[size:60px_60px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_100%)]" />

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
                onClick={() => navigate("/website")}
                className="bg-gradient-to-r from-primary via-emerald-400 to-primary bg-[length:200%_auto] hover:bg-[position:right_center] transition-all duration-500 shadow-lg shadow-primary/25"
              >
                <Sparkles className="w-4 h-4 mr-2" />
                Voltar ao site
              </Button>
            </motion.div>
          </div>
        </div>
      </motion.nav>

      {/* Main Content */}
      <section className="relative pt-32 sm:pt-40 pb-24 px-4 sm:px-6 lg:px-8 min-h-screen flex items-center">
        <div className="relative max-w-7xl mx-auto w-full">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Content */}
            <motion.div 
              initial="initial"
              animate="animate"
              variants={staggerContainer}
              className="space-y-8"
            >
              <motion.div 
                variants={fadeInUp}
                className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-full border border-green-500/30 backdrop-blur-sm"
              >
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  <PartyPopper className="w-4 h-4 text-green-500" />
                </motion.div>
                <span className="text-sm font-medium bg-gradient-to-r from-green-500 to-emerald-500 bg-clip-text text-transparent">
                  Solicitação enviada com sucesso!
                </span>
              </motion.div>
              
              <motion.h1 
                variants={fadeInUp}
                className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight"
              >
                Obrigado pelo seu{" "}
                <span className="relative">
                  <span className="bg-gradient-to-r from-primary via-emerald-400 to-primary bg-[length:200%_auto] bg-clip-text text-transparent animate-gradient">
                    interesse!
                  </span>
                  <motion.svg
                    className="absolute -bottom-2 left-0 w-full"
                    viewBox="0 0 300 12"
                    fill="none"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ delay: 0.5, duration: 1 }}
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
                Recebemos sua solicitação e nossa equipe comercial entrará em contato 
                em até <strong className="text-foreground">24 horas úteis</strong> para apresentar a melhor solução para o seu espaço.
              </motion.p>
              
              <motion.div 
                variants={fadeInUp}
                className="flex flex-col sm:flex-row gap-4"
              >
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                  <Button 
                    size="lg" 
                    onClick={() => navigate("/website")}
                    className="h-14 px-8 text-lg bg-gradient-to-r from-primary via-emerald-400 to-primary bg-[length:200%_auto] hover:bg-[position:right_center] transition-all duration-500 shadow-xl shadow-primary/30"
                  >
                    <ArrowLeft className="w-5 h-5 mr-2" />
                    Voltar ao site
                  </Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                  <Button 
                    size="lg" 
                    variant="outline" 
                    onClick={() => navigate("/como-funciona")}
                    className="h-14 px-8 text-lg border-2 hover:bg-primary/5 hover:border-primary/50"
                  >
                    Ver como funciona
                  </Button>
                </motion.div>
              </motion.div>
            </motion.div>

            {/* Right Content - Illustration */}
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative z-10"
            >
              {/* Success Card */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="relative mx-auto max-w-md"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-green-400 via-emerald-500 to-primary rounded-3xl blur-3xl opacity-20 scale-110" />
                <div className="relative bg-card/80 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-border/50">
                  {/* Success Icon */}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
                    className="mb-6 flex justify-center"
                  >
                    <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-emerald-600 rounded-full flex items-center justify-center shadow-2xl shadow-green-500/30">
                      <CheckCircle className="w-14 h-14 text-white" />
                    </div>
                  </motion.div>

                  {/* Timeline */}
                  <div className="space-y-4 mb-6">
                    <div className="flex items-center justify-center gap-2 text-muted-foreground mb-4">
                      <Clock className="w-4 h-4" />
                      <span className="text-sm font-medium">Próximos passos</span>
                    </div>
                    
                    {[
                      { step: 1, title: "Análise da solicitação", desc: "Nossa equipe analisará suas informações" },
                      { step: 2, title: "Contato em até 24h", desc: "Um consultor entrará em contato" },
                      { step: 3, title: "Proposta personalizada", desc: "Elaboração da proposta ideal para você" }
                    ].map((item, i) => (
                      <motion.div
                        key={item.step}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.7 + i * 0.15 }}
                        className="flex items-start gap-4"
                      >
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary/30 to-emerald-500/30 flex items-center justify-center flex-shrink-0">
                          <span className="text-sm font-bold text-primary">{item.step}</span>
                        </div>
                        <div className="text-left">
                          <p className="font-medium text-sm">{item.title}</p>
                          <p className="text-muted-foreground text-xs">{item.desc}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Contact Options */}
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { icon: Phone, label: "Ligar", href: "tel:+5511999999999", color: "from-primary to-emerald-500" },
                      { icon: MessageCircle, label: "WhatsApp", href: "https://wa.me/5511999999999", color: "from-green-500 to-green-600" },
                      { icon: Mail, label: "E-mail", href: "mailto:comercial@selfmart.com.br", color: "from-blue-500 to-blue-600" }
                    ].map((item, i) => (
                      <motion.a
                        key={item.label}
                        href={item.href}
                        target={item.label === "WhatsApp" ? "_blank" : undefined}
                        rel={item.label === "WhatsApp" ? "noopener noreferrer" : undefined}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.1 + i * 0.1 }}
                        whileHover={{ scale: 1.05 }}
                        className="flex flex-col items-center gap-2 p-3 bg-muted/50 hover:bg-muted rounded-xl transition-colors group"
                      >
                        <div className={`w-10 h-10 bg-gradient-to-br ${item.color} rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                          <item.icon className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-xs text-muted-foreground group-hover:text-foreground">{item.label}</span>
                      </motion.a>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Floating Elements */}
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8, duration: 0.5 }}
                className="absolute top-0 -left-8 z-30 hidden lg:block"
              >
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="bg-card/90 backdrop-blur-xl p-4 rounded-2xl shadow-2xl border border-border/50"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg">
                      <Gift className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Instalação</p>
                      <p className="font-bold text-sm">Gratuita!</p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1, duration: 0.5 }}
                className="absolute bottom-10 -right-4 z-30 hidden lg:block"
              >
                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                  className="bg-card/90 backdrop-blur-xl p-4 rounded-2xl shadow-2xl border border-border/50"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-primary to-emerald-500 rounded-full flex items-center justify-center shadow-lg">
                      <Rocket className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Lançamento</p>
                      <p className="font-bold text-sm">Em 30 dias</p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-border/50 py-8 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-muted-foreground text-sm">
            Selfmart © {new Date().getFullYear()} - Transformando espaços em oportunidades
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Obrigado;