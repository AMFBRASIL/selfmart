import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { QrCode, ShoppingCart, User, LogOut, MapPin, Clock, Package, Settings } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface HomeProps {
  onScanStore: () => void;
  onProfile: () => void;
  onLogout: () => void;
}

const Home = ({ onScanStore, onProfile, onLogout }: HomeProps) => {
  const navigate = useNavigate();
  
  // Mock user data
  const user = {
    name: "João Silva",
    email: "joao@email.com",
  };

  // Mock últimas compras
  const recentPurchases = [
    { id: "1", store: "Selfmart Centro", date: "20/01/2026", total: 87.50 },
    { id: "2", store: "Selfmart Shopping", date: "15/01/2026", total: 124.90 },
  ];

  return (
    <div className="min-h-screen bg-background safe-area-inset">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary to-primary/80 px-6 pt-6 pb-8 rounded-b-[2rem]">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
              <User className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-white/80 text-sm">Olá,</p>
              <p className="text-white font-semibold">{user.name}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => navigate("/admin/products")}
              className="p-2 bg-white/20 rounded-full"
              title="Gerenciar Produtos"
            >
              <Settings className="w-5 h-5 text-white" />
            </button>
            <button 
              onClick={onLogout}
              className="p-2 bg-white/20 rounded-full"
            >
              <LogOut className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        {/* Card principal - Iniciar compras */}
        <Card className="bg-white p-5 rounded-2xl shadow-lg">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center">
              <QrCode className="w-8 h-8 text-primary" />
            </div>
            <div className="flex-1">
              <h2 className="font-bold text-lg text-foreground">Iniciar Compras</h2>
              <p className="text-muted-foreground text-sm">
                Escaneie o QR Code do mercado
              </p>
            </div>
          </div>
          <Button 
            onClick={onScanStore}
            size="lg" 
            className="w-full mt-4 h-12 rounded-xl"
          >
            <QrCode className="w-5 h-5 mr-2" />
            Escanear QR do Mercado
          </Button>
        </Card>
      </div>

      {/* Conteúdo */}
      <div className="px-6 py-6">
        {/* Admin Card */}
        <Card 
          className="p-4 rounded-xl mb-6 border-dashed border-2 border-primary/30 bg-primary/5 cursor-pointer hover:bg-primary/10 transition-colors"
          onClick={() => navigate("/admin/products")}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center">
              <Package className="w-5 h-5 text-primary" />
            </div>
            <div className="flex-1">
              <p className="font-medium text-foreground">Gerenciar Produtos</p>
              <p className="text-sm text-muted-foreground">Cadastrar, editar e excluir produtos</p>
            </div>
            <Settings className="w-5 h-5 text-primary" />
          </div>
        </Card>

        {/* Como funciona */}
        <div className="mb-8">
          <h3 className="font-semibold text-foreground mb-4">Como funciona</h3>
          <div className="grid grid-cols-3 gap-3">
            <div className="text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-2">
                <QrCode className="w-5 h-5 text-primary" />
              </div>
              <p className="text-xs text-muted-foreground">Escaneie o QR do mercado</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-2">
                <ShoppingCart className="w-5 h-5 text-primary" />
              </div>
              <p className="text-xs text-muted-foreground">Adicione produtos</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-2">
                <span className="text-primary font-bold">R$</span>
              </div>
              <p className="text-xs text-muted-foreground">Pague pelo app</p>
            </div>
          </div>
        </div>

        {/* Últimas compras */}
        <div>
          <h3 className="font-semibold text-foreground mb-4">Últimas compras</h3>
          {recentPurchases.length > 0 ? (
            <div className="space-y-3">
              {recentPurchases.map((purchase) => (
                <Card key={purchase.id} className="p-4 rounded-xl">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center">
                        <MapPin className="w-5 h-5 text-muted-foreground" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{purchase.store}</p>
                        <div className="flex items-center gap-1 text-muted-foreground text-sm">
                          <Clock className="w-3 h-3" />
                          {purchase.date}
                        </div>
                      </div>
                    </div>
                    <p className="font-semibold text-foreground">
                      R$ {purchase.total.toFixed(2)}
                    </p>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="p-6 rounded-xl text-center">
              <ShoppingCart className="w-10 h-10 text-muted-foreground mx-auto mb-2" />
              <p className="text-muted-foreground">Nenhuma compra ainda</p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
