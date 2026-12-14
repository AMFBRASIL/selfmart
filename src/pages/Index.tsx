import { useState } from "react";
import Splash from "@/pages/Splash";
import Login from "@/pages/Login";
import Home from "@/pages/Home";
import ScanStore from "@/pages/ScanStore";
import Scanner from "@/components/Scanner";
import ProductDetail from "@/components/ProductDetail";
import Cart from "@/components/Cart";
import Checkout from "@/components/Checkout";
import Receipt from "@/components/Receipt";
import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Mock products database
const MOCK_PRODUCTS = {
  "7891234567890": {
    id: "1",
    name: "Café Pilão 500g",
    price: 18.90,
    image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=500",
    stock: 45,
    barcode: "7891234567890"
  },
  "7899876543210": {
    id: "2", 
    name: "Leite Integral 1L",
    price: 5.49,
    image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=500",
    stock: 120,
    barcode: "7899876543210"
  },
  "7891111222333": {
    id: "3",
    name: "Açúcar Cristal 1kg",
    price: 4.99,
    image: "https://images.unsplash.com/photo-1582169296194-e4d644c48063?w=500",
    stock: 88,
    barcode: "7891111222333"
  }
};

type Screen = "splash" | "login" | "register" | "home" | "scanStore" | "scanner" | "product" | "cart" | "checkout" | "receipt";

interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

interface StoreInfo {
  id: string;
  name: string;
}

const Index = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>("splash");
  const [currentProduct, setCurrentProduct] = useState<any>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentStore, setCurrentStore] = useState<StoreInfo | null>(null);
  const { toast } = useToast();

  const handleSplashComplete = () => {
    setCurrentScreen(isLoggedIn ? "home" : "login");
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
    setCurrentScreen("home");
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentStore(null);
    setCartItems([]);
    setCurrentScreen("login");
  };

  const handleStoreScanned = (storeId: string, storeName: string) => {
    setCurrentStore({ id: storeId, name: storeName });
    setCurrentScreen("scanner");
  };

  const handleExitStore = () => {
    setCurrentStore(null);
    setCartItems([]);
    setCurrentScreen("home");
  };

  const handleScan = (barcode: string) => {
    const product = MOCK_PRODUCTS[barcode as keyof typeof MOCK_PRODUCTS];
    
    if (product) {
      setCurrentProduct(product);
      setCurrentScreen("product");
      toast({
        title: "Produto encontrado!",
        description: product.name,
      });
    } else {
      toast({
        title: "Produto não encontrado",
        description: "Tente escanear outro código",
        variant: "destructive",
      });
    }
  };

  const handleBuyNow = () => {
    if (currentProduct) {
      setCartItems([{
        id: currentProduct.id,
        name: currentProduct.name,
        price: currentProduct.price,
        image: currentProduct.image,
        quantity: 1
      }]);
      setCurrentScreen("checkout");
    }
  };

  const handleAddToCart = (quantity: number = 1) => {
    if (!currentProduct) return;

    setCartItems(prev => {
      const existing = prev.find(item => item.id === currentProduct.id);
      if (existing) {
        return prev.map(item => 
          item.id === currentProduct.id 
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, {
        id: currentProduct.id,
        name: currentProduct.name,
        price: currentProduct.price,
        image: currentProduct.image,
        quantity: quantity
      }];
    });

    toast({
      title: "Adicionado ao carrinho!",
      description: `${quantity}x ${currentProduct.name}`,
    });

    setCurrentScreen("scanner");
  };

  const handleUpdateQuantity = (id: string, change: number) => {
    setCartItems(prev => {
      return prev.map(item => {
        if (item.id === id) {
          const newQuantity = item.quantity + change;
          return newQuantity > 0 ? { ...item, quantity: newQuantity } : item;
        }
        return item;
      }).filter(item => item.quantity > 0);
    });
  };

  const handleRemoveItem = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
    toast({
      title: "Item removido",
      description: "Produto removido do carrinho",
    });
  };

  const cartTotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const generateTransactionId = () => {
    return `SF${Date.now()}${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
  };

  const getCurrentDate = () => {
    return new Date().toLocaleString('pt-BR', {
      day: '2-digit',
      month: '2-digit', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleNewPurchase = () => {
    setCartItems([]);
    setCurrentProduct(null);
    setCurrentScreen("scanner");
  };

  const handlePurchaseComplete = () => {
    setCurrentStore(null);
    setCartItems([]);
    setCurrentProduct(null);
    setCurrentScreen("home");
  };

  return (
    <div className="relative max-w-lg mx-auto">
      {/* Floating Cart Button */}
      {currentScreen === "scanner" && cartCount > 0 && (
        <Button
          onClick={() => setCurrentScreen("cart")}
          size="lg"
          className="fixed bottom-6 right-6 z-50 rounded-full h-16 w-16 shadow-lg"
        >
          <ShoppingCart className="w-6 h-6" />
          <span className="absolute -top-2 -right-2 bg-destructive text-destructive-foreground rounded-full w-7 h-7 flex items-center justify-center text-xs font-bold">
            {cartCount}
          </span>
        </Button>
      )}

      {/* Screen Router */}
      {currentScreen === "splash" && (
        <Splash onComplete={handleSplashComplete} />
      )}

      {currentScreen === "login" && (
        <Login 
          onLogin={handleLogin} 
          onRegister={() => setCurrentScreen("register")} 
        />
      )}

      {currentScreen === "register" && (
        <RegisterFlow onComplete={() => setCurrentScreen("login")} onBack={() => setCurrentScreen("login")} />
      )}

      {currentScreen === "home" && (
        <Home 
          onScanStore={() => setCurrentScreen("scanStore")}
          onProfile={() => {}}
          onLogout={handleLogout}
        />
      )}

      {currentScreen === "scanStore" && (
        <ScanStore 
          onBack={() => setCurrentScreen("home")}
          onStoreScanned={handleStoreScanned}
        />
      )}

      {currentScreen === "scanner" && (
        <Scanner 
          onScan={handleScan} 
          storeName={currentStore?.name}
          onExit={handleExitStore}
        />
      )}

      {currentScreen === "product" && currentProduct && (
        <ProductDetail
          product={currentProduct}
          onBuyNow={handleBuyNow}
          onAddToCart={handleAddToCart}
          onBack={() => setCurrentScreen("scanner")}
        />
      )}

      {currentScreen === "cart" && (
        <Cart
          items={cartItems}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onCheckout={() => setCurrentScreen("checkout")}
          onContinueShopping={() => setCurrentScreen("scanner")}
        />
      )}

      {currentScreen === "checkout" && (
        <Checkout
          total={cartTotal}
          itemCount={cartCount}
          onBack={() => setCurrentScreen("cart")}
          onComplete={() => setCurrentScreen("receipt")}
        />
      )}

      {currentScreen === "receipt" && (
        <Receipt
          items={cartItems.map(item => ({
            name: item.name,
            quantity: item.quantity,
            price: item.price
          }))}
          total={cartTotal}
          transactionId={generateTransactionId()}
          date={getCurrentDate()}
          storeName={currentStore?.name}
          onNewPurchase={handleNewPurchase}
          onFinish={handlePurchaseComplete}
        />
      )}
    </div>
  );
};

// Componente inline para o fluxo de registro
const RegisterFlow = ({ onComplete, onBack }: { onComplete: () => void; onBack: () => void }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    cpf: "",
    password: "",
  });
  const { toast } = useToast();

  const handleSubmit = () => {
    toast({
      title: "Conta criada!",
      description: "Agora faça login para continuar",
    });
    onComplete();
  };

  return (
    <div className="min-h-screen bg-background safe-area-inset">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary to-primary/80 px-6 pt-6 pb-8 rounded-b-[2rem]">
        <button onClick={onBack} className="text-white mb-4">
          ← Voltar
        </button>
        <h1 className="text-2xl font-bold text-white">Criar conta</h1>
        <p className="text-white/80 mt-1">Passo {step} de 2</p>
        <div className="flex gap-2 mt-4">
          <div className={`h-1 flex-1 rounded-full ${step >= 1 ? "bg-white" : "bg-white/30"}`} />
          <div className={`h-1 flex-1 rounded-full ${step >= 2 ? "bg-white" : "bg-white/30"}`} />
        </div>
      </div>

      <div className="px-6 py-8">
        {step === 1 && (
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium mb-2">Nome completo</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full h-14 px-4 rounded-xl border bg-background text-base"
                placeholder="Seu nome"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full h-14 px-4 rounded-xl border bg-background text-base"
                placeholder="seu@email.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Telefone</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full h-14 px-4 rounded-xl border bg-background text-base"
                placeholder="(00) 00000-0000"
              />
            </div>
            <Button onClick={() => setStep(2)} size="lg" className="w-full h-14 rounded-xl mt-4">
              Continuar
            </Button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium mb-2">CPF</label>
              <input
                type="text"
                value={formData.cpf}
                onChange={(e) => setFormData({ ...formData, cpf: e.target.value })}
                className="w-full h-14 px-4 rounded-xl border bg-background text-base"
                placeholder="000.000.000-00"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Senha</label>
              <input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full h-14 px-4 rounded-xl border bg-background text-base"
                placeholder="••••••••"
              />
            </div>
            <div className="flex gap-3 mt-6">
              <Button variant="outline" onClick={() => setStep(1)} size="lg" className="flex-1 h-14 rounded-xl">
                Voltar
              </Button>
              <Button onClick={handleSubmit} size="lg" className="flex-1 h-14 rounded-xl">
                Criar conta
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Index;
