import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CreditCard, Smartphone, ArrowLeft, CheckCircle2, Lock } from "lucide-react";
import { cn } from "@/lib/utils";

interface CheckoutProps {
  total: number;
  itemCount: number;
  onBack: () => void;
  onComplete: () => void;
}

type PaymentMethod = "pix" | "card";

const Checkout = ({ total, itemCount, onBack, onComplete }: CheckoutProps) => {
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("pix");
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePayment = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      onComplete();
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background safe-area-inset pb-8">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background border-b">
        <div className="flex items-center gap-4 px-4 py-4">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-lg font-semibold">Pagamento</h1>
        </div>
      </div>

      <div className="px-4 py-4">
        {/* Order Summary */}
        <Card className="p-4 mb-4 rounded-xl">
          <h2 className="font-semibold mb-3">Resumo</h2>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">{itemCount} {itemCount === 1 ? 'item' : 'itens'}</span>
              <span className="font-medium">R$ {total.toFixed(2)}</span>
            </div>
            <Separator />
            <div className="flex justify-between font-bold">
              <span>Total</span>
              <span className="text-primary text-lg">R$ {total.toFixed(2)}</span>
            </div>
          </div>
        </Card>

        {/* Payment Method Selection */}
        <div className="mb-4">
          <h2 className="font-semibold mb-3">Forma de Pagamento</h2>
          <div className="grid grid-cols-2 gap-3">
            <Card 
              className={cn(
                "p-4 cursor-pointer transition-all border-2 rounded-xl",
                paymentMethod === "pix" 
                  ? "border-primary bg-primary/5" 
                  : "border-border"
              )}
              onClick={() => setPaymentMethod("pix")}
            >
              <Smartphone className={cn(
                "w-7 h-7 mb-2",
                paymentMethod === "pix" ? "text-primary" : "text-muted-foreground"
              )} />
              <div className="font-semibold text-sm">PIX</div>
              <div className="text-xs text-muted-foreground">Instantâneo</div>
            </Card>

            <Card 
              className={cn(
                "p-4 cursor-pointer transition-all border-2 rounded-xl",
                paymentMethod === "card" 
                  ? "border-primary bg-primary/5" 
                  : "border-border"
              )}
              onClick={() => setPaymentMethod("card")}
            >
              <CreditCard className={cn(
                "w-7 h-7 mb-2",
                paymentMethod === "card" ? "text-primary" : "text-muted-foreground"
              )} />
              <div className="font-semibold text-sm">Cartão</div>
              <div className="text-xs text-muted-foreground">Crédito/Débito</div>
            </Card>
          </div>
        </div>

        {/* Payment Details */}
        <Card className="p-4 mb-6 rounded-xl">
          {paymentMethod === "pix" ? (
            <div className="text-center py-4">
              <div className="w-40 h-40 mx-auto bg-muted/30 rounded-xl flex items-center justify-center mb-4 border-2 border-dashed border-primary/30">
                <div className="text-4xl text-muted-foreground">QR</div>
              </div>
              <p className="text-sm text-muted-foreground mb-1">
                Escaneie o QR Code com seu app de banco
              </p>
              <p className="text-xs text-muted-foreground">
                Chave PIX: selfmart@exemplo.com.br
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <Label htmlFor="cardNumber" className="text-sm">Número do Cartão</Label>
                <Input 
                  id="cardNumber" 
                  placeholder="0000 0000 0000 0000"
                  className="mt-1.5 h-12 rounded-xl"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label htmlFor="expiry" className="text-sm">Validade</Label>
                  <Input 
                    id="expiry" 
                    placeholder="MM/AA"
                    className="mt-1.5 h-12 rounded-xl"
                  />
                </div>
                <div>
                  <Label htmlFor="cvv" className="text-sm">CVV</Label>
                  <Input 
                    id="cvv" 
                    placeholder="123"
                    type="password"
                    maxLength={3}
                    className="mt-1.5 h-12 rounded-xl"
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="name" className="text-sm">Nome no Cartão</Label>
                <Input 
                  id="name" 
                  placeholder="Nome como está no cartão"
                  className="mt-1.5 h-12 rounded-xl"
                />
              </div>
            </div>
          )}
        </Card>

        {/* Pay Button */}
        <Button 
          onClick={handlePayment}
          disabled={isProcessing}
          size="lg"
          className="w-full h-14 rounded-xl text-base"
        >
          {isProcessing ? (
            <>
              <div className="w-5 h-5 mr-2 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Processando...
            </>
          ) : (
            <>
              <CheckCircle2 className="w-5 h-5 mr-2" />
              Pagar R$ {total.toFixed(2)}
            </>
          )}
        </Button>

        <div className="flex items-center justify-center gap-2 mt-4 text-xs text-muted-foreground">
          <Lock className="w-3 h-3" />
          Pagamento seguro e criptografado
        </div>
      </div>
    </div>
  );
};

export default Checkout;
