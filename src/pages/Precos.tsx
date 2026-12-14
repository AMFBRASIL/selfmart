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
  CheckCircle2,
  ArrowRight,
  ShoppingCart,
  Building2,
  Users,
  Mail,
  Phone,
  MessageSquare,
  Send,
  Sparkles,
  Crown,
  Rocket
} from "lucide-react";

const plans = [
  {
    name: "Starter",
    icon: Sparkles,
    description: "Ideal para condomínios menores",
    units: "Até 100 unidades",
    features: [
      "1 ponto de venda",
      "Até 200 produtos",
      "Dashboard básico",
      "Suporte por email",
      "Relatórios mensais"
    ],
    color: "from-blue-500 to-cyan-500",
    popular: false
  },
  {
    name: "Professional",
    icon: Crown,
    description: "Para condomínios em crescimento",
    units: "101 a 300 unidades",
    features: [
      "Até 2 pontos de venda",
      "Até 500 produtos",
      "Dashboard avançado",
      "Suporte prioritário",
      "Relatórios semanais",
      "Integração com app do condomínio"
    ],
    color: "from-primary to-emerald-500",
    popular: true
  },
  {
    name: "Enterprise",
    icon: Rocket,
    description: "Para grandes empreendimentos",
    units: "Acima de 300 unidades",
    features: [
      "Pontos de venda ilimitados",
      "Produtos ilimitados",
      "Dashboard personalizado",
      "Suporte 24/7 dedicado",
      "Relatórios em tempo real",
      "API personalizada",
      "Gerente de conta exclusivo"
    ],
    color: "from-purple-500 to-pink-500",
    popular: false
  }
];

const Precos = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    telefone: "",
    condominio: "",
    unidades: "",
    mensagem: ""
  });
  const { sendQuoteRequestEmail, sendConfirmationEmail, isLoading } = useEmail();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Enviar email de solicitação de orçamento
    const result = await sendQuoteRequestEmail({
      name: formData.nome,
      email: formData.email,
      phone: formData.telefone,
      company: formData.condominio,
      type: "condominio",
      message: formData.mensagem || `Unidades: ${formData.unidades}`
    }, {
      redirectOnSuccess: "/obrigado",
      redirectDelay: 1500
    });
    
    if (result?.success) {
      // Enviar email de confirmação para o cliente
      await sendConfirmationEmail({
        to: formData.email,
        name: formData.nome,
        subject: "Recebemos sua solicitação de orçamento - Selfmart",
        message: "Sua solicitação de orçamento foi recebida com sucesso! Nossa equipe comercial entrará em contato em até 24 horas úteis."
      });
      
      toast.success("Proposta solicitada com sucesso!", {
        description: "Redirecionando..."
      });
      
      // Limpar formulário
      setFormData({
        nome: "",
        email: "",
        telefone: "",
        condominio: "",
        unidades: "",
        mensagem: ""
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
            <Button onClick={() => navigate("/website")} variant="ghost">
              Voltar ao início
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6"
          >
            Planos sob{" "}
            <span className="bg-gradient-to-r from-primary to-emerald-500 bg-clip-text text-transparent">
              medida
            </span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-muted-foreground max-w-3xl mx-auto"
          >
            Cada condomínio é único. Por isso, criamos propostas personalizadas 
            de acordo com o tamanho e necessidades do seu empreendimento.
          </motion.p>
        </div>
      </section>

      {/* Plans */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, i) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`relative bg-card border rounded-3xl p-8 ${
                  plan.popular 
                    ? "border-primary shadow-xl shadow-primary/20" 
                    : "border-border/50"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-gradient-to-r from-primary to-emerald-500 text-white text-sm font-medium px-4 py-1 rounded-full">
                      Mais Popular
                    </span>
                  </div>
                )}

                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${plan.color} flex items-center justify-center mb-6`}>
                  <plan.icon className="w-7 h-7 text-white" />
                </div>

                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-muted-foreground mb-4">{plan.description}</p>
                
                <div className="flex items-center gap-2 mb-6 pb-6 border-b border-border/50">
                  <Building2 className="w-5 h-5 text-primary" />
                  <span className="font-medium">{plan.units}</span>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button 
                  className={`w-full h-12 ${
                    plan.popular 
                      ? "bg-gradient-to-r from-primary to-emerald-500" 
                      : ""
                  }`}
                  variant={plan.popular ? "default" : "outline"}
                  onClick={() => document.getElementById("form-proposta")?.scrollIntoView({ behavior: "smooth" })}
                >
                  Solicitar proposta
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section id="form-proposta" className="py-20 px-4 bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Solicite sua proposta</h2>
            <p className="text-muted-foreground text-lg">
              Preencha o formulário e nossa equipe entrará em contato em até 24 horas
            </p>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            onSubmit={handleSubmit}
            className="bg-card border border-border/50 rounded-3xl p-8 space-y-6"
          >
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium flex items-center gap-2">
                  <Users className="w-4 h-4 text-primary" />
                  Nome completo
                </label>
                <Input
                  required
                  value={formData.nome}
                  onChange={(e) => setFormData(prev => ({ ...prev, nome: e.target.value }))}
                  placeholder="Seu nome"
                  className="h-12"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium flex items-center gap-2">
                  <Mail className="w-4 h-4 text-primary" />
                  E-mail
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
                  Telefone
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

              <div className="space-y-2">
                <label className="text-sm font-medium flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-primary" />
                  Nome do condomínio
                </label>
                <Input
                  required
                  value={formData.condominio}
                  onChange={(e) => setFormData(prev => ({ ...prev, condominio: e.target.value }))}
                  placeholder="Nome do condomínio"
                  className="h-12"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Número de unidades</label>
              <Select
                value={formData.unidades}
                onValueChange={(value) => setFormData(prev => ({ ...prev, unidades: value }))}
              >
                <SelectTrigger className="h-12">
                  <SelectValue placeholder="Selecione o tamanho do condomínio" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ate-50">Até 50 unidades</SelectItem>
                  <SelectItem value="51-100">51 a 100 unidades</SelectItem>
                  <SelectItem value="101-200">101 a 200 unidades</SelectItem>
                  <SelectItem value="201-300">201 a 300 unidades</SelectItem>
                  <SelectItem value="301-500">301 a 500 unidades</SelectItem>
                  <SelectItem value="500+">Mais de 500 unidades</SelectItem>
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
                placeholder="Conte-nos mais sobre seu projeto..."
                rows={4}
              />
            </div>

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
                  Solicitar proposta personalizada
                  <Send className="w-5 h-5 ml-2" />
                </>
              )}
            </Button>
          </motion.form>
        </div>
      </section>

      {/* FAQ Preview */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-bold mb-4">Tem dúvidas?</h2>
          <p className="text-muted-foreground mb-6">
            Confira nossa página de perguntas frequentes
          </p>
          <Button variant="outline" onClick={() => navigate("/faq")}>
            Ver FAQ
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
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

export default Precos;
