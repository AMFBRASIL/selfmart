import { Camera, Scan, ShoppingBag, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ScannerProps {
  onScan: (barcode: string) => void;
  storeName?: string;
  onExit?: () => void;
}

const Scanner = ({ onScan, storeName, onExit }: ScannerProps) => {
  const handleSimulatedScan = () => {
    // Simula scan de código de barras
    const mockBarcodes = ["7891234567890", "7899876543210", "7891111222333"];
    const randomBarcode = mockBarcodes[Math.floor(Math.random() * mockBarcodes.length)];
    onScan(randomBarcode);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background safe-area-inset">
      {/* Header com info do mercado */}
      <div className="bg-primary text-primary-foreground px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-white/80">Você está em</p>
              <p className="font-semibold">{storeName || "Selfmart"}</p>
            </div>
          </div>
          {onExit && (
            <Button 
              variant="ghost" 
              size="icon"
              onClick={onExit}
              className="text-white hover:bg-white/20"
            >
              <X className="w-5 h-5" />
            </Button>
          )}
        </div>
      </div>

      {/* Camera View */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-8">
        <div className="relative w-full max-w-sm aspect-[3/4] bg-card rounded-3xl overflow-hidden shadow-lg border-4 border-primary/20">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
          
          {/* Camera icon */}
          <div className="absolute top-4 left-4 p-2 bg-background/80 rounded-full">
            <Camera className="w-5 h-5 text-foreground" />
          </div>

          {/* Scanner Frame */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative w-56 h-56">
              {/* Corner markers */}
              <div className="absolute top-0 left-0 w-12 h-12 border-t-4 border-l-4 border-primary rounded-tl-2xl" />
              <div className="absolute top-0 right-0 w-12 h-12 border-t-4 border-r-4 border-primary rounded-tr-2xl" />
              <div className="absolute bottom-0 left-0 w-12 h-12 border-b-4 border-l-4 border-primary rounded-bl-2xl" />
              <div className="absolute bottom-0 right-0 w-12 h-12 border-b-4 border-r-4 border-primary rounded-br-2xl" />
              
              {/* Scanning line animation */}
              <div className="absolute inset-x-0 top-1/2 -translate-y-1/2">
                <div className="w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent animate-pulse" />
              </div>
              
              {/* Center icon */}
              <div className="absolute inset-0 flex items-center justify-center">
                <Scan className="w-14 h-14 text-primary/30" />
              </div>
            </div>
          </div>
        </div>

        {/* Instructions */}
        <div className="mt-6 text-center max-w-sm">
          <h2 className="text-xl font-bold text-foreground mb-2">
            Escaneie o produto
          </h2>
          <p className="text-muted-foreground text-sm">
            Aponte a câmera para o código de barras do produto
          </p>
        </div>
        
        {/* Simulated scan button */}
        <Button 
          onClick={handleSimulatedScan}
          size="lg"
          className="mt-6 w-full max-w-sm h-14 rounded-xl"
        >
          <Scan className="w-5 h-5 mr-2" />
          Simular Scan (Demo)
        </Button>
      </div>
    </div>
  );
};

export default Scanner;
