import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeft, QrCode, Camera, MapPin, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface ScanStoreProps {
  onBack: () => void;
  onStoreScanned: (storeId: string, storeName: string) => void;
}

const ScanStore = ({ onBack, onStoreScanned }: ScanStoreProps) => {
  const [isScanning, setIsScanning] = useState(false);
  const { toast } = useToast();

  // Mock stores
  const mockStores = [
    { id: "store_001", name: "Selfmart Centro" },
    { id: "store_002", name: "Selfmart Shopping" },
    { id: "store_003", name: "Selfmart Bairro" },
  ];

  const handleSimulatedScan = () => {
    setIsScanning(true);
    
    // Simula leitura do QR
    setTimeout(() => {
      const randomStore = mockStores[Math.floor(Math.random() * mockStores.length)];
      setIsScanning(false);
      toast({
        title: "Mercado identificado!",
        description: randomStore.name,
      });
      
      setTimeout(() => {
        onStoreScanned(randomStore.id, randomStore.name);
      }, 500);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background safe-area-inset">
      {/* Header */}
      <div className="flex items-center gap-4 p-4 bg-card border-b">
        <Button variant="ghost" size="icon" onClick={onBack}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h1 className="text-lg font-semibold">Escanear Mercado</h1>
      </div>

      {/* Scanner Area */}
      <div className="flex flex-col items-center justify-center px-6 py-8">
        {/* Scanner Frame */}
        <div className="relative w-full max-w-xs aspect-square bg-card rounded-3xl overflow-hidden shadow-lg border-4 border-primary/20">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
          
          {/* Camera icon */}
          <div className="absolute top-4 left-4 p-2 bg-background/80 rounded-full">
            <Camera className="w-5 h-5 text-foreground" />
          </div>

          {/* QR Frame */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative w-48 h-48">
              {/* Corner markers */}
              <div className="absolute top-0 left-0 w-10 h-10 border-t-4 border-l-4 border-primary rounded-tl-xl" />
              <div className="absolute top-0 right-0 w-10 h-10 border-t-4 border-r-4 border-primary rounded-tr-xl" />
              <div className="absolute bottom-0 left-0 w-10 h-10 border-b-4 border-l-4 border-primary rounded-bl-xl" />
              <div className="absolute bottom-0 right-0 w-10 h-10 border-b-4 border-r-4 border-primary rounded-br-xl" />
              
              {/* Scanning animation */}
              {isScanning ? (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-full h-1 bg-primary animate-pulse" />
                </div>
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <QrCode className="w-16 h-16 text-primary/30" />
                </div>
              )}
            </div>
          </div>

          {/* Status indicator */}
          {isScanning && (
            <div className="absolute bottom-4 left-0 right-0 flex justify-center">
              <div className="bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                Escaneando...
              </div>
            </div>
          )}
        </div>

        {/* Instructions */}
        <div className="mt-8 text-center max-w-xs">
          <h2 className="text-xl font-bold text-foreground mb-2">
            Escaneie o QR Code
          </h2>
          <p className="text-muted-foreground mb-2">
            Aponte a câmera para o QR Code localizado na entrada do mercado
          </p>
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <MapPin className="w-4 h-4" />
            Isso identifica qual loja você está
          </div>
        </div>

        {/* Simulated scan button */}
        <Button 
          onClick={handleSimulatedScan}
          size="lg"
          className="mt-8 w-full max-w-xs h-14 rounded-xl"
          disabled={isScanning}
        >
          {isScanning ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
              Identificando mercado...
            </>
          ) : (
            <>
              <QrCode className="w-5 h-5 mr-2" />
              Simular Scan (Demo)
            </>
          )}
        </Button>

        {/* Info card */}
        <div className="mt-8 w-full max-w-xs bg-primary/5 rounded-xl p-4">
          <div className="flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-primary mt-0.5" />
            <div>
              <p className="font-medium text-foreground text-sm">Por que escanear?</p>
              <p className="text-muted-foreground text-xs mt-1">
                O QR Code identifica o mercado e libera o app para você fazer suas compras de forma autônoma.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScanStore;
