import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import Index from "./pages/Index";
import AdminProducts from "./pages/AdminProducts";
import Register from "./pages/Register";
import Website from "./pages/Website";
import Auth from "./pages/Auth";
import Condominios from "./pages/Condominios";
import ComoFunciona from "./pages/ComoFunciona";
import Beneficios from "./pages/Beneficios";
import Precos from "./pages/Precos";
import FAQ from "./pages/FAQ";
import SobreNos from "./pages/SobreNos";
import Blog from "./pages/Blog";
import Carreiras from "./pages/Carreiras";
import Imprensa from "./pages/Imprensa";
import Termos from "./pages/Termos";
import Privacidade from "./pages/Privacidade";
import Cookies from "./pages/Cookies";
import Comercial from "./pages/Comercial";
import Obrigado from "./pages/Obrigado";
import TestEmail from "./pages/TestEmail";
import ListaMercado from "./pages/ListaMercado";
import NotFound from "./pages/NotFound";
import WhatsAppButton from "./components/WhatsAppButton";

const queryClient = new QueryClient();

const AppShell = () => {
  const { pathname } = useLocation();
  const showWhatsApp = pathname !== "/lista-mercado";

  return (
    <>
      <Routes>
        <Route path="/" element={<Website />} />
        <Route path="/website" element={<Navigate to="/" replace />} />
        <Route path="/app" element={<Index />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/condominios" element={<Condominios />} />
        <Route path="/comercial" element={<Comercial />} />
        <Route path="/obrigado" element={<Obrigado />} />
        <Route path="/test-email" element={<TestEmail />} />
        <Route path="/lista-mercado" element={<ListaMercado />} />
        <Route path="/como-funciona" element={<ComoFunciona />} />
        <Route path="/beneficios" element={<Beneficios />} />
        <Route path="/precos" element={<Precos />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/sobre-nos" element={<SobreNos />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/carreiras" element={<Carreiras />} />
        <Route path="/imprensa" element={<Imprensa />} />
        <Route path="/termos" element={<Termos />} />
        <Route path="/privacidade" element={<Privacidade />} />
        <Route path="/cookies" element={<Cookies />} />
        <Route path="/admin/products" element={<AdminProducts />} />
        <Route path="/register" element={<Register />} />
        {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
        <Route path="*" element={<NotFound />} />
      </Routes>
      {showWhatsApp && <WhatsAppButton position="bottom-right" />}
    </>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
