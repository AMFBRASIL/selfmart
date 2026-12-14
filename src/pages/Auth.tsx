import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ShoppingCart, 
  Mail, 
  Lock, 
  User, 
  Phone, 
  Building2, 
  Eye, 
  EyeOff,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Calendar,
  MapPin,
  FileText,
  Scan,
  CreditCard,
  Clock,
  Shield
} from "lucide-react";

type AuthMode = "login" | "register";
type PersonType = "pf" | "pj";
type RegisterStep = 1 | 2 | 3;

interface FormDataPF {
  name: string;
  email: string;
  phone: string;
  cpf: string;
  birthDate: string;
  cep: string;
  address: string;
  number: string;
  complement: string;
  neighborhood: string;
  city: string;
  state: string;
  password: string;
  confirmPassword: string;
}

interface FormDataPJ {
  razaoSocial: string;
  cnpj: string;
  email: string;
  phone: string;
  responsible: string;
  password: string;
  confirmPassword: string;
}

const initialFormPF: FormDataPF = {
  name: "",
  email: "",
  phone: "",
  cpf: "",
  birthDate: "",
  cep: "",
  address: "",
  number: "",
  complement: "",
  neighborhood: "",
  city: "",
  state: "",
  password: "",
  confirmPassword: ""
};

const initialFormPJ: FormDataPJ = {
  razaoSocial: "",
  cnpj: "",
  email: "",
  phone: "",
  responsible: "",
  password: "",
  confirmPassword: ""
};

const fadeSlide = {
  initial: { opacity: 0, x: 20 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -20 },
  transition: { duration: 0.3 }
};

// Format helpers
const formatCPF = (value: string) => {
  const numbers = value.replace(/\D/g, "").slice(0, 11);
  return numbers
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
};

const formatCNPJ = (value: string) => {
  const numbers = value.replace(/\D/g, "").slice(0, 14);
  return numbers
    .replace(/(\d{2})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1/$2")
    .replace(/(\d{4})(\d{1,2})$/, "$1-$2");
};

const formatPhone = (value: string) => {
  const numbers = value.replace(/\D/g, "").slice(0, 11);
  if (numbers.length <= 10) {
    return numbers
      .replace(/(\d{2})(\d)/, "($1) $2")
      .replace(/(\d{4})(\d)/, "$1-$2");
  }
  return numbers
    .replace(/(\d{2})(\d)/, "($1) $2")
    .replace(/(\d{5})(\d)/, "$1-$2");
};

const formatCEP = (value: string) => {
  const numbers = value.replace(/\D/g, "").slice(0, 8);
  return numbers.replace(/(\d{5})(\d)/, "$1-$2");
};

const features = [
  {
    icon: Scan,
    title: "Escaneie & Compre",
    description: "Escaneie produtos com a câmera do seu celular e adicione ao carrinho instantaneamente"
  },
  {
    icon: CreditCard,
    title: "Pagamento Rápido",
    description: "Pague direto no app com PIX, cartão ou outros métodos e evite filas"
  },
  {
    icon: Clock,
    title: "Economize Tempo",
    description: "Faça suas compras em minutos, sem esperar em filas de caixa"
  },
  {
    icon: Shield,
    title: "100% Seguro",
    description: "Seus dados estão protegidos com criptografia de ponta a ponta"
  }
];

const Auth = () => {
  const navigate = useNavigate();
  const [mode, setMode] = useState<AuthMode>("login");
  const [personType, setPersonType] = useState<PersonType>("pf");
  const [registerStep, setRegisterStep] = useState<RegisterStep>(1);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [formPF, setFormPF] = useState<FormDataPF>(initialFormPF);
  const [formPJ, setFormPJ] = useState<FormDataPJ>(initialFormPJ);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!loginForm.email || !loginForm.password) {
      toast.error("Preencha todos os campos");
      return;
    }
    
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    toast.success("Login realizado com sucesso!");
    navigate("/app");
    setIsLoading(false);
  };

  const validateStepPF = (step: RegisterStep): boolean => {
    switch (step) {
      case 1:
        if (!formPF.name || !formPF.email || !formPF.phone) {
          toast.error("Preencha todos os campos obrigatórios");
          return false;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formPF.email)) {
          toast.error("Email inválido");
          return false;
        }
        return true;
      case 2:
        if (!formPF.cpf || !formPF.birthDate) {
          toast.error("Preencha CPF e Data de Nascimento");
          return false;
        }
        if (formPF.cpf.replace(/\D/g, "").length !== 11) {
          toast.error("CPF inválido");
          return false;
        }
        return true;
      case 3:
        if (!formPF.password || !formPF.confirmPassword) {
          toast.error("Preencha a senha");
          return false;
        }
        if (formPF.password.length < 6) {
          toast.error("Senha deve ter no mínimo 6 caracteres");
          return false;
        }
        if (formPF.password !== formPF.confirmPassword) {
          toast.error("Senhas não conferem");
          return false;
        }
        return true;
      default:
        return false;
    }
  };

  const validateStepPJ = (step: RegisterStep): boolean => {
    switch (step) {
      case 1:
        if (!formPJ.razaoSocial || !formPJ.cnpj || !formPJ.email) {
          toast.error("Preencha todos os campos obrigatórios");
          return false;
        }
        if (formPJ.cnpj.replace(/\D/g, "").length !== 14) {
          toast.error("CNPJ inválido");
          return false;
        }
        return true;
      case 2:
        if (!formPJ.phone || !formPJ.responsible) {
          toast.error("Preencha telefone e responsável");
          return false;
        }
        return true;
      case 3:
        if (!formPJ.password || !formPJ.confirmPassword) {
          toast.error("Preencha a senha");
          return false;
        }
        if (formPJ.password.length < 6) {
          toast.error("Senha deve ter no mínimo 6 caracteres");
          return false;
        }
        if (formPJ.password !== formPJ.confirmPassword) {
          toast.error("Senhas não conferem");
          return false;
        }
        return true;
      default:
        return false;
    }
  };

  const handleNextStep = () => {
    const isValid = personType === "pf" ? validateStepPF(registerStep) : validateStepPJ(registerStep);
    if (isValid && registerStep < 3) {
      setRegisterStep((prev) => (prev + 1) as RegisterStep);
    }
  };

  const handlePrevStep = () => {
    if (registerStep > 1) {
      setRegisterStep((prev) => (prev - 1) as RegisterStep);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const isValid = personType === "pf" ? validateStepPF(3) : validateStepPJ(3);
    if (!isValid) return;
    
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    toast.success("Cadastro realizado com sucesso!");
    setMode("login");
    setRegisterStep(1);
    setFormPF(initialFormPF);
    setFormPJ(initialFormPJ);
    setIsLoading(false);
  };

  const switchToRegister = () => {
    setMode("register");
    setRegisterStep(1);
  };

  const switchToLogin = () => {
    setMode("login");
    setRegisterStep(1);
  };

  const stepLabels = personType === "pf" 
    ? ["Dados Pessoais", "Documentos", "Segurança"]
    : ["Dados Empresa", "Contato", "Segurança"];

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Left Panel - Branding */}
      <div className="hidden lg:flex lg:w-1/2 xl:w-[55%] relative bg-gradient-to-br from-primary via-emerald-500 to-teal-600 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        {/* Floating Elements */}
        <motion.div
          animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 right-20 w-32 h-32 bg-white/10 rounded-3xl backdrop-blur-sm"
        />
        <motion.div
          animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-32 left-20 w-24 h-24 bg-white/10 rounded-2xl backdrop-blur-sm"
        />
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/3 w-64 h-64 bg-white/5 rounded-full blur-3xl"
        />

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-center px-12 xl:px-20 py-12 w-full">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-12"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                <ShoppingCart className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">Selfmart</h1>
                <p className="text-white/80 text-sm">Self-Checkout Inteligente</p>
              </div>
            </div>
          </motion.div>

          {/* Main Headline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-12"
          >
            <h2 className="text-4xl xl:text-5xl font-bold text-white leading-tight mb-4">
              O futuro das compras
              <br />
              <span className="text-white/90">está no seu bolso</span>
            </h2>
            <p className="text-lg text-white/80 max-w-md">
              Escaneie, pague e vá embora. Sem filas, sem demora. 
              A experiência de compra que você sempre quis.
            </p>
          </motion.div>

          {/* Features */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-2 gap-4"
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 hover:bg-white/15 transition-colors"
              >
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center mb-3">
                  <feature.icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-white font-semibold mb-1">{feature.title}</h3>
                <p className="text-white/70 text-sm leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="mt-12 flex gap-12"
          >
            <div>
              <p className="text-4xl font-bold text-white">50k+</p>
              <p className="text-white/70 text-sm">Usuários Ativos</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-white">98%</p>
              <p className="text-white/70 text-sm">Satisfação</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-white">2min</p>
              <p className="text-white/70 text-sm">Tempo Médio</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Right Panel - Form */}
      <div className="flex-1 lg:w-1/2 xl:w-[45%] flex flex-col bg-background safe-area-inset">
        {/* Mobile Header */}
        <div className="lg:hidden p-4 flex items-center justify-between bg-gradient-to-r from-primary to-emerald-500">
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-white/80 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="text-sm">Voltar</span>
          </button>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
              <ShoppingCart className="w-4 h-4 text-white" />
            </div>
            <span className="text-white font-semibold">Selfmart</span>
          </div>
        </div>

        {/* Desktop Back Button */}
        <div className="hidden lg:block p-6">
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="text-sm">Voltar</span>
          </button>
        </div>

        {/* Form Container */}
        <div className="flex-1 flex items-center justify-center p-6 lg:p-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-md"
          >
            {/* Mode Toggle */}
            <div className="mb-8">
              <div className="flex bg-muted/50 p-1 rounded-xl">
                <button
                  onClick={switchToLogin}
                  className={`flex-1 py-3 px-4 rounded-lg text-sm font-medium transition-all ${
                    mode === "login" 
                      ? "bg-background shadow-sm text-foreground" 
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Entrar
                </button>
                <button
                  onClick={switchToRegister}
                  className={`flex-1 py-3 px-4 rounded-lg text-sm font-medium transition-all ${
                    mode === "register" 
                      ? "bg-background shadow-sm text-foreground" 
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Criar Conta
                </button>
              </div>
            </div>

            <AnimatePresence mode="wait">
              {mode === "login" ? (
                <motion.div
                  key="login"
                  {...fadeSlide}
                >
                  {/* Login Header */}
                  <div className="mb-8">
                    <h2 className="text-2xl font-bold text-foreground mb-2">
                      Bem-vindo de volta!
                    </h2>
                    <p className="text-muted-foreground">
                      Entre com sua conta para continuar
                    </p>
                  </div>

                  <form onSubmit={handleLogin} className="space-y-5">
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-sm font-medium">
                        Email
                      </Label>
                      <div className="relative">
                        <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <Input
                          id="email"
                          type="email"
                          placeholder="seu@email.com"
                          value={loginForm.email}
                          onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                          className="pl-12 h-12 bg-muted/30 border-border/50 focus:bg-background"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="password" className="text-sm font-medium">
                        Senha
                      </Label>
                      <div className="relative">
                        <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <Input
                          id="password"
                          type={showPassword ? "text" : "password"}
                          placeholder="••••••••"
                          value={loginForm.password}
                          onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                          className="pl-12 pr-12 h-12 bg-muted/30 border-border/50 focus:bg-background"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        >
                          {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <button type="button" className="text-sm text-primary hover:underline">
                        Esqueci minha senha
                      </button>
                    </div>

                    <Button
                      type="submit"
                      disabled={isLoading}
                      className="w-full h-12 text-base bg-gradient-to-r from-primary to-emerald-500 hover:from-primary/90 hover:to-emerald-500/90 shadow-lg shadow-primary/20"
                    >
                      {isLoading ? (
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        "Entrar"
                      )}
                    </Button>
                  </form>

                  {/* Mobile Only - Feature hint */}
                  <div className="lg:hidden mt-8 pt-6 border-t border-border/50">
                    <p className="text-center text-sm text-muted-foreground">
                      Escaneie, pague e vá embora. Sem filas! 🛒
                    </p>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="register"
                  {...fadeSlide}
                  className="space-y-6"
                >
                  {/* Register Header */}
                  <div className="mb-6">
                    <h2 className="text-2xl font-bold text-foreground mb-2">
                      Crie sua conta
                    </h2>
                    <p className="text-muted-foreground">
                      Preencha seus dados para começar
                    </p>
                  </div>

                  {/* Person Type Toggle */}
                  <Tabs value={personType} onValueChange={(v) => { setPersonType(v as PersonType); setRegisterStep(1); }}>
                    <TabsList className="grid w-full grid-cols-2 h-11 bg-muted/50">
                      <TabsTrigger value="pf" className="h-9 text-sm data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-emerald-500 data-[state=active]:text-white">
                        <User className="w-4 h-4 mr-2" />
                        Pessoa Física
                      </TabsTrigger>
                      <TabsTrigger value="pj" className="h-9 text-sm data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-emerald-500 data-[state=active]:text-white">
                        <Building2 className="w-4 h-4 mr-2" />
                        Pessoa Jurídica
                      </TabsTrigger>
                    </TabsList>
                  </Tabs>

                  {/* Progress Steps */}
                  <div className="flex items-center justify-between px-2">
                    {[1, 2, 3].map((step) => (
                      <div key={step} className="flex items-center">
                        <div className="flex flex-col items-center">
                          <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-medium transition-all ${
                            step < registerStep 
                              ? "bg-primary text-white" 
                              : step === registerStep 
                                ? "bg-gradient-to-r from-primary to-emerald-500 text-white shadow-lg shadow-primary/30" 
                                : "bg-muted text-muted-foreground"
                          }`}>
                            {step < registerStep ? (
                              <CheckCircle2 className="w-4 h-4" />
                            ) : (
                              step
                            )}
                          </div>
                          <span className={`text-xs mt-1.5 font-medium ${step === registerStep ? "text-primary" : "text-muted-foreground"}`}>
                            {stepLabels[step - 1]}
                          </span>
                        </div>
                        {step < 3 && (
                          <div className={`w-10 sm:w-14 h-0.5 mx-1 transition-colors ${step < registerStep ? "bg-primary" : "bg-muted"}`} />
                        )}
                      </div>
                    ))}
                  </div>

                  <form onSubmit={handleRegister}>
                    <AnimatePresence mode="wait">
                      {personType === "pf" ? (
                        <motion.div key={`pf-step-${registerStep}`} {...fadeSlide}>
                          {registerStep === 1 && (
                            <div className="space-y-4">
                              <div className="space-y-2">
                                <Label htmlFor="name">Nome Completo *</Label>
                                <div className="relative">
                                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                                  <Input
                                    id="name"
                                    placeholder="Seu nome completo"
                                    value={formPF.name}
                                    onChange={(e) => setFormPF({ ...formPF, name: e.target.value })}
                                    className="pl-12 h-12 bg-muted/30 border-border/50"
                                    maxLength={100}
                                  />
                                </div>
                              </div>

                              <div className="space-y-2">
                                <Label htmlFor="email-pf">Email *</Label>
                                <div className="relative">
                                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                                  <Input
                                    id="email-pf"
                                    type="email"
                                    placeholder="seu@email.com"
                                    value={formPF.email}
                                    onChange={(e) => setFormPF({ ...formPF, email: e.target.value })}
                                    className="pl-12 h-12 bg-muted/30 border-border/50"
                                    maxLength={255}
                                  />
                                </div>
                              </div>

                              <div className="space-y-2">
                                <Label htmlFor="phone-pf">Telefone *</Label>
                                <div className="relative">
                                  <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                                  <Input
                                    id="phone-pf"
                                    placeholder="(00) 00000-0000"
                                    value={formPF.phone}
                                    onChange={(e) => setFormPF({ ...formPF, phone: formatPhone(e.target.value) })}
                                    className="pl-12 h-12 bg-muted/30 border-border/50"
                                  />
                                </div>
                              </div>
                            </div>
                          )}

                          {registerStep === 2 && (
                            <div className="space-y-4">
                              <div className="space-y-2">
                                <Label htmlFor="cpf">CPF *</Label>
                                <div className="relative">
                                  <FileText className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                                  <Input
                                    id="cpf"
                                    placeholder="000.000.000-00"
                                    value={formPF.cpf}
                                    onChange={(e) => setFormPF({ ...formPF, cpf: formatCPF(e.target.value) })}
                                    className="pl-12 h-12 bg-muted/30 border-border/50"
                                  />
                                </div>
                              </div>

                              <div className="space-y-2">
                                <Label htmlFor="birthDate">Data de Nascimento *</Label>
                                <div className="relative">
                                  <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                                  <Input
                                    id="birthDate"
                                    type="date"
                                    value={formPF.birthDate}
                                    onChange={(e) => setFormPF({ ...formPF, birthDate: e.target.value })}
                                    className="pl-12 h-12 bg-muted/30 border-border/50"
                                  />
                                </div>
                              </div>

                              <div className="space-y-2">
                                <Label htmlFor="cep">CEP</Label>
                                <div className="relative">
                                  <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                                  <Input
                                    id="cep"
                                    placeholder="00000-000"
                                    value={formPF.cep}
                                    onChange={(e) => setFormPF({ ...formPF, cep: formatCEP(e.target.value) })}
                                    className="pl-12 h-12 bg-muted/30 border-border/50"
                                  />
                                </div>
                              </div>

                              <div className="grid grid-cols-3 gap-3">
                                <div className="col-span-2 space-y-2">
                                  <Label htmlFor="address">Endereço</Label>
                                  <Input
                                    id="address"
                                    placeholder="Rua, Avenida..."
                                    value={formPF.address}
                                    onChange={(e) => setFormPF({ ...formPF, address: e.target.value })}
                                    className="h-12 bg-muted/30 border-border/50"
                                    maxLength={200}
                                  />
                                </div>
                                <div className="space-y-2">
                                  <Label htmlFor="number">Nº</Label>
                                  <Input
                                    id="number"
                                    placeholder="123"
                                    value={formPF.number}
                                    onChange={(e) => setFormPF({ ...formPF, number: e.target.value })}
                                    className="h-12 bg-muted/30 border-border/50"
                                    maxLength={10}
                                  />
                                </div>
                              </div>

                              <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-2">
                                  <Label htmlFor="city">Cidade</Label>
                                  <Input
                                    id="city"
                                    placeholder="Sua cidade"
                                    value={formPF.city}
                                    onChange={(e) => setFormPF({ ...formPF, city: e.target.value })}
                                    className="h-12 bg-muted/30 border-border/50"
                                    maxLength={100}
                                  />
                                </div>
                                <div className="space-y-2">
                                  <Label htmlFor="state">Estado</Label>
                                  <Input
                                    id="state"
                                    placeholder="UF"
                                    value={formPF.state}
                                    onChange={(e) => setFormPF({ ...formPF, state: e.target.value.toUpperCase() })}
                                    className="h-12 bg-muted/30 border-border/50"
                                    maxLength={2}
                                  />
                                </div>
                              </div>
                            </div>
                          )}

                          {registerStep === 3 && (
                            <div className="space-y-4">
                              <div className="space-y-2">
                                <Label htmlFor="password-pf">Senha *</Label>
                                <div className="relative">
                                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                                  <Input
                                    id="password-pf"
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Mínimo 6 caracteres"
                                    value={formPF.password}
                                    onChange={(e) => setFormPF({ ...formPF, password: e.target.value })}
                                    className="pl-12 pr-12 h-12 bg-muted/30 border-border/50"
                                    maxLength={128}
                                  />
                                  <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                                  >
                                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                  </button>
                                </div>
                              </div>

                              <div className="space-y-2">
                                <Label htmlFor="confirmPassword-pf">Confirmar Senha *</Label>
                                <div className="relative">
                                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                                  <Input
                                    id="confirmPassword-pf"
                                    type={showConfirmPassword ? "text" : "password"}
                                    placeholder="Repita a senha"
                                    value={formPF.confirmPassword}
                                    onChange={(e) => setFormPF({ ...formPF, confirmPassword: e.target.value })}
                                    className="pl-12 pr-12 h-12 bg-muted/30 border-border/50"
                                    maxLength={128}
                                  />
                                  <button
                                    type="button"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                                  >
                                    {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                  </button>
                                </div>
                              </div>

                              <div className="p-4 bg-muted/30 rounded-xl space-y-2">
                                <p className="text-sm font-medium">Requisitos da senha:</p>
                                <ul className="text-xs text-muted-foreground space-y-1">
                                  <li className={`flex items-center gap-2 ${formPF.password.length >= 6 ? "text-primary" : ""}`}>
                                    <CheckCircle2 className={`w-4 h-4 ${formPF.password.length >= 6 ? "text-primary" : "text-muted-foreground"}`} />
                                    Mínimo 6 caracteres
                                  </li>
                                  <li className={`flex items-center gap-2 ${formPF.password === formPF.confirmPassword && formPF.password ? "text-primary" : ""}`}>
                                    <CheckCircle2 className={`w-4 h-4 ${formPF.password === formPF.confirmPassword && formPF.password ? "text-primary" : "text-muted-foreground"}`} />
                                    Senhas conferem
                                  </li>
                                </ul>
                              </div>
                            </div>
                          )}
                        </motion.div>
                      ) : (
                        <motion.div key={`pj-step-${registerStep}`} {...fadeSlide}>
                          {registerStep === 1 && (
                            <div className="space-y-4">
                              <div className="space-y-2">
                                <Label htmlFor="razaoSocial">Razão Social *</Label>
                                <div className="relative">
                                  <Building2 className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                                  <Input
                                    id="razaoSocial"
                                    placeholder="Nome da empresa"
                                    value={formPJ.razaoSocial}
                                    onChange={(e) => setFormPJ({ ...formPJ, razaoSocial: e.target.value })}
                                    className="pl-12 h-12 bg-muted/30 border-border/50"
                                    maxLength={200}
                                  />
                                </div>
                              </div>

                              <div className="space-y-2">
                                <Label htmlFor="cnpj">CNPJ *</Label>
                                <div className="relative">
                                  <FileText className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                                  <Input
                                    id="cnpj"
                                    placeholder="00.000.000/0000-00"
                                    value={formPJ.cnpj}
                                    onChange={(e) => setFormPJ({ ...formPJ, cnpj: formatCNPJ(e.target.value) })}
                                    className="pl-12 h-12 bg-muted/30 border-border/50"
                                  />
                                </div>
                              </div>

                              <div className="space-y-2">
                                <Label htmlFor="email-pj">Email Corporativo *</Label>
                                <div className="relative">
                                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                                  <Input
                                    id="email-pj"
                                    type="email"
                                    placeholder="contato@empresa.com"
                                    value={formPJ.email}
                                    onChange={(e) => setFormPJ({ ...formPJ, email: e.target.value })}
                                    className="pl-12 h-12 bg-muted/30 border-border/50"
                                    maxLength={255}
                                  />
                                </div>
                              </div>
                            </div>
                          )}

                          {registerStep === 2 && (
                            <div className="space-y-4">
                              <div className="space-y-2">
                                <Label htmlFor="phone-pj">Telefone Comercial *</Label>
                                <div className="relative">
                                  <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                                  <Input
                                    id="phone-pj"
                                    placeholder="(00) 00000-0000"
                                    value={formPJ.phone}
                                    onChange={(e) => setFormPJ({ ...formPJ, phone: formatPhone(e.target.value) })}
                                    className="pl-12 h-12 bg-muted/30 border-border/50"
                                  />
                                </div>
                              </div>

                              <div className="space-y-2">
                                <Label htmlFor="responsible">Nome do Responsável *</Label>
                                <div className="relative">
                                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                                  <Input
                                    id="responsible"
                                    placeholder="Nome completo do responsável"
                                    value={formPJ.responsible}
                                    onChange={(e) => setFormPJ({ ...formPJ, responsible: e.target.value })}
                                    className="pl-12 h-12 bg-muted/30 border-border/50"
                                    maxLength={100}
                                  />
                                </div>
                              </div>
                            </div>
                          )}

                          {registerStep === 3 && (
                            <div className="space-y-4">
                              <div className="space-y-2">
                                <Label htmlFor="password-pj">Senha *</Label>
                                <div className="relative">
                                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                                  <Input
                                    id="password-pj"
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Mínimo 6 caracteres"
                                    value={formPJ.password}
                                    onChange={(e) => setFormPJ({ ...formPJ, password: e.target.value })}
                                    className="pl-12 pr-12 h-12 bg-muted/30 border-border/50"
                                    maxLength={128}
                                  />
                                  <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                                  >
                                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                  </button>
                                </div>
                              </div>

                              <div className="space-y-2">
                                <Label htmlFor="confirmPassword-pj">Confirmar Senha *</Label>
                                <div className="relative">
                                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                                  <Input
                                    id="confirmPassword-pj"
                                    type={showConfirmPassword ? "text" : "password"}
                                    placeholder="Repita a senha"
                                    value={formPJ.confirmPassword}
                                    onChange={(e) => setFormPJ({ ...formPJ, confirmPassword: e.target.value })}
                                    className="pl-12 pr-12 h-12 bg-muted/30 border-border/50"
                                    maxLength={128}
                                  />
                                  <button
                                    type="button"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                                  >
                                    {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                  </button>
                                </div>
                              </div>

                              <div className="p-4 bg-muted/30 rounded-xl space-y-2">
                                <p className="text-sm font-medium">Requisitos da senha:</p>
                                <ul className="text-xs text-muted-foreground space-y-1">
                                  <li className={`flex items-center gap-2 ${formPJ.password.length >= 6 ? "text-primary" : ""}`}>
                                    <CheckCircle2 className={`w-4 h-4 ${formPJ.password.length >= 6 ? "text-primary" : "text-muted-foreground"}`} />
                                    Mínimo 6 caracteres
                                  </li>
                                  <li className={`flex items-center gap-2 ${formPJ.password === formPJ.confirmPassword && formPJ.password ? "text-primary" : ""}`}>
                                    <CheckCircle2 className={`w-4 h-4 ${formPJ.password === formPJ.confirmPassword && formPJ.password ? "text-primary" : "text-muted-foreground"}`} />
                                    Senhas conferem
                                  </li>
                                </ul>
                              </div>
                            </div>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Navigation Buttons */}
                    <div className="flex gap-3 mt-6">
                      {registerStep > 1 && (
                        <Button
                          type="button"
                          variant="outline"
                          onClick={handlePrevStep}
                          className="flex-1 h-12"
                        >
                          <ArrowLeft className="w-4 h-4 mr-2" />
                          Voltar
                        </Button>
                      )}
                      
                      {registerStep < 3 ? (
                        <Button
                          type="button"
                          onClick={handleNextStep}
                          className="flex-1 h-12 bg-gradient-to-r from-primary to-emerald-500 hover:from-primary/90 hover:to-emerald-500/90"
                        >
                          Continuar
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                      ) : (
                        <Button
                          type="submit"
                          disabled={isLoading}
                          className="flex-1 h-12 bg-gradient-to-r from-primary to-emerald-500 hover:from-primary/90 hover:to-emerald-500/90 shadow-lg shadow-primary/20"
                        >
                          {isLoading ? (
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          ) : (
                            <>
                              <CheckCircle2 className="w-4 h-4 mr-2" />
                              Criar Conta
                            </>
                          )}
                        </Button>
                      )}
                    </div>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Footer */}
        <div className="p-6 text-center">
          <p className="text-xs text-muted-foreground">
            Ao continuar, você concorda com nossos{" "}
            <button className="text-primary hover:underline">Termos de Uso</button>
            {" "}e{" "}
            <button className="text-primary hover:underline">Política de Privacidade</button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Auth;
