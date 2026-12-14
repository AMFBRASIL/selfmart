import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, User, Mail, Phone, Lock, MapPin } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Register = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    address: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      toast({
        title: "Erro",
        description: "As senhas não coincidem",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Cadastro realizado!",
      description: "Bem-vindo ao Selfmart",
    });
    
    navigate("/app");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20 p-4">
      <div className="max-w-2xl mx-auto">
        <Button
          variant="ghost"
          onClick={() => navigate("/")}
          className="mb-6"
        >
          <ArrowLeft className="mr-2 h-5 w-5" />
          Voltar
        </Button>

        <div className="bg-card rounded-2xl shadow-2xl p-8 md:p-12 border border-border">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-primary mb-2">Selfmart</h1>
            <p className="text-muted-foreground text-lg">Crie sua conta para começar</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-3">
              <Label htmlFor="name" className="text-base font-medium">
                Nome completo
              </Label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="h-14 pl-12 text-base"
                  placeholder="João da Silva"
                />
              </div>
            </div>

            <div className="space-y-3">
              <Label htmlFor="email" className="text-base font-medium">
                E-mail
              </Label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="h-14 pl-12 text-base"
                  placeholder="seu@email.com"
                />
              </div>
            </div>

            <div className="space-y-3">
              <Label htmlFor="phone" className="text-base font-medium">
                Telefone
              </Label>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="h-14 pl-12 text-base"
                  placeholder="(11) 99999-9999"
                />
              </div>
            </div>

            <div className="space-y-3">
              <Label htmlFor="address" className="text-base font-medium">
                Endereço
              </Label>
              <div className="relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  id="address"
                  name="address"
                  type="text"
                  required
                  value={formData.address}
                  onChange={handleChange}
                  className="h-14 pl-12 text-base"
                  placeholder="Rua, número, bairro"
                />
              </div>
            </div>

            <div className="space-y-3">
              <Label htmlFor="password" className="text-base font-medium">
                Senha
              </Label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  id="password"
                  name="password"
                  type="password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  className="h-14 pl-12 text-base"
                  placeholder="Mínimo 6 caracteres"
                  minLength={6}
                />
              </div>
            </div>

            <div className="space-y-3">
              <Label htmlFor="confirmPassword" className="text-base font-medium">
                Confirmar senha
              </Label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  required
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="h-14 pl-12 text-base"
                  placeholder="Digite a senha novamente"
                  minLength={6}
                />
              </div>
            </div>

            <Button
              type="submit"
              className="w-full h-14 text-lg font-semibold mt-8"
              size="lg"
            >
              Criar conta
            </Button>

            <p className="text-center text-muted-foreground mt-6">
              Já tem uma conta?{" "}
              <button
                type="button"
                onClick={() => navigate("/auth")}
                className="text-primary font-semibold hover:underline"
              >
                Fazer login
              </button>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
