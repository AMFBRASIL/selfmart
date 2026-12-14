import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { CheckCircle2, Download, Share2, Home, QrCode, MapPin } from "lucide-react";

interface ReceiptItem {
  name: string;
  quantity: number;
  price: number;
}

interface ReceiptProps {
  items: ReceiptItem[];
  total: number;
  transactionId: string;
  date: string;
  storeName?: string;
  onNewPurchase: () => void;
  onFinish?: () => void;
}

const Receipt = ({ items, total, transactionId, date, storeName, onNewPurchase, onFinish }: ReceiptProps) => {
  return (
    <div className="min-h-screen bg-background safe-area-inset pb-8">
      {/* Success Header */}
      <div className="bg-gradient-to-br from-primary to-primary/80 px-6 pt-8 pb-10 text-center">
        <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-white/20 flex items-center justify-center">
          <CheckCircle2 className="w-12 h-12 text-white" />
        </div>
        <h1 className="text-2xl font-bold text-white mb-1">
          Pagamento Confirmado!
        </h1>
        <p className="text-white/80">
          Obrigado por comprar na Selfmart
        </p>
        {storeName && (
          <div className="flex items-center justify-center gap-2 mt-3 text-white/70 text-sm">
            <MapPin className="w-4 h-4" />
            {storeName}
          </div>
        )}
      </div>

      <div className="px-6 -mt-6">
        {/* Receipt Card */}
        <Card className="p-6 shadow-lg rounded-2xl">
          {/* QR Code para liberação de saída */}
          <div className="text-center mb-6">
            <div className="w-32 h-32 mx-auto mb-3 bg-muted/30 rounded-xl flex items-center justify-center border-2 border-dashed border-primary/30">
              <QrCode className="w-12 h-12 text-primary/50" />
            </div>
            <p className="text-xs text-muted-foreground">
              Mostre este QR Code na saída
            </p>
          </div>

          {/* Transaction Info */}
          <div className="text-center mb-4 pb-4 border-b">
            <div className="text-xs text-muted-foreground mb-1">ID da Transação</div>
            <div className="font-mono text-xs text-foreground">{transactionId}</div>
            <div className="text-xs text-muted-foreground mt-2">{date}</div>
          </div>

          {/* Items */}
          <div className="space-y-2 mb-4">
            <h3 className="font-semibold text-xs text-muted-foreground uppercase">
              Itens Comprados
            </h3>
            {items.map((item, index) => (
              <div key={index} className="flex justify-between text-sm">
                <div className="flex-1">
                  <span className="text-foreground">{item.name}</span>
                  <span className="text-muted-foreground ml-2">x{item.quantity}</span>
                </div>
                <span className="font-medium">
                  R$ {(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          <Separator className="my-4" />

          {/* Total */}
          <div className="flex justify-between items-center">
            <span className="font-semibold">Total Pago</span>
            <span className="text-xl font-bold text-primary">
              R$ {total.toFixed(2)}
            </span>
          </div>
        </Card>

        {/* Info Box */}
        <div className="mt-4 p-4 bg-primary/5 rounded-xl">
          <p className="text-xs text-muted-foreground text-center">
            <span className="font-medium text-foreground">Importante:</span> Mostre o QR Code acima ao passar pela saída do mercado
          </p>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <Button 
              variant="outline" 
              size="lg"
              className="h-12 rounded-xl"
            >
              <Download className="w-4 h-4 mr-2" />
              Baixar
            </Button>
            
            <Button 
              variant="outline" 
              size="lg"
              className="h-12 rounded-xl"
            >
              <Share2 className="w-4 h-4 mr-2" />
              Compartilhar
            </Button>
          </div>

          <Button 
            onClick={onNewPurchase}
            variant="outline"
            size="lg"
            className="w-full h-14 rounded-xl"
          >
            Continuar Comprando
          </Button>

          {onFinish && (
            <Button 
              onClick={onFinish}
              size="lg"
              className="w-full h-14 rounded-xl"
            >
              <Home className="w-5 h-5 mr-2" />
              Finalizar e Sair
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Receipt;
