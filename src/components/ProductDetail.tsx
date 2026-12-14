import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Zap, Package, ArrowLeft, Plus, Minus } from "lucide-react";

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  stock: number;
  barcode: string;
}

interface ProductDetailProps {
  product: Product;
  onBuyNow: () => void;
  onAddToCart: (quantity: number) => void;
  onBack: () => void;
}

const ProductDetail = ({ product, onBuyNow, onAddToCart, onBack }: ProductDetailProps) => {
  const [quantity, setQuantity] = useState(1);

  const handleIncrement = () => {
    if (quantity < product.stock) {
      setQuantity(prev => prev + 1);
    }
  };

  const handleDecrement = () => {
    if (quantity > 1) {
      setQuantity(prev => prev - 1);
    }
  };

  const handleAddToCart = () => {
    onAddToCart(quantity);
  };

  return (
    <div className="min-h-screen bg-background safe-area-inset pb-8">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background/95 backdrop-blur-sm border-b">
        <div className="flex items-center gap-4 px-4 py-4">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-lg font-semibold">Detalhes do Produto</h1>
        </div>
      </div>

      <div className="px-4 py-4">
        {/* Product Image */}
        <Card className="overflow-hidden mb-4 rounded-2xl">
          <div className="aspect-square bg-muted/30 flex items-center justify-center">
            <img 
              src={product.image} 
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
        </Card>

        {/* Product Info */}
        <div className="space-y-4">
          <div>
            <Badge variant="outline" className="text-xs mb-2">
              <Package className="w-3 h-3 mr-1" />
              {product.stock} em estoque
            </Badge>
            <h1 className="text-2xl font-bold text-foreground">
              {product.name}
            </h1>
            <p className="text-xs text-muted-foreground mt-1">
              Código: {product.barcode}
            </p>
          </div>

          {/* Price */}
          <div className="py-4 border-y">
            <div className="text-3xl font-bold text-primary">
              R$ {product.price.toFixed(2)}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Preço à vista
            </p>
          </div>

          {/* Quantity Selector */}
          <Card className="p-4 rounded-xl border-2 border-primary/20">
            <div className="flex items-center justify-between">
              <span className="font-medium text-foreground">Quantidade</span>
              <div className="flex items-center gap-3">
                <Button
                  size="icon"
                  variant="outline"
                  className="h-10 w-10 rounded-full border-2"
                  onClick={handleDecrement}
                  disabled={quantity <= 1}
                >
                  <Minus className="w-4 h-4" />
                </Button>
                <span className="w-10 text-center text-xl font-bold text-foreground">
                  {quantity}
                </span>
                <Button
                  size="icon"
                  variant="outline"
                  className="h-10 w-10 rounded-full border-2"
                  onClick={handleIncrement}
                  disabled={quantity >= product.stock}
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            </div>
            <div className="mt-3 pt-3 border-t flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Total</span>
              <span className="text-xl font-bold text-primary">
                R$ {(product.price * quantity).toFixed(2)}
              </span>
            </div>
          </Card>

          {/* Action Buttons */}
          <div className="space-y-3">
            <Button 
              onClick={onBuyNow}
              size="lg"
              className="w-full h-14 rounded-xl text-base"
            >
              <Zap className="w-5 h-5 mr-2" />
              Comprar Agora
            </Button>
            
            <Button 
              onClick={handleAddToCart}
              variant="outline"
              size="lg"
              className="w-full h-14 rounded-xl text-base border-2"
            >
              <ShoppingCart className="w-5 h-5 mr-2" />
              Adicionar {quantity > 1 ? `${quantity} itens` : "ao Carrinho"}
            </Button>
          </div>

          {/* Benefits */}
          <Card className="p-4 bg-primary/5 border-0 rounded-xl mt-4">
            <p className="text-sm text-muted-foreground space-y-1">
              <span className="block">✓ Pagamento rápido via PIX ou Cartão</span>
              <span className="block">✓ Comprovante digital instantâneo</span>
              <span className="block">✓ Saia sem passar pelo caixa</span>
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
