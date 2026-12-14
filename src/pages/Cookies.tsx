import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ShoppingCart, Cookie } from "lucide-react";

const sections = [
  {
    title: "1. O que são Cookies?",
    content: `Cookies são pequenos arquivos de texto que são armazenados no seu dispositivo (computador, tablet ou celular) quando você acessa nosso aplicativo ou website. Eles nos ajudam a reconhecer seu dispositivo e lembrar de suas preferências.

Tecnologias similares, como pixels de rastreamento e armazenamento local, também são utilizadas para propósitos semelhantes.`
  },
  {
    title: "2. Tipos de Cookies que Utilizamos",
    content: `**Cookies Essenciais:**
São necessários para o funcionamento básico do aplicativo. Sem eles, você não conseguiria fazer login ou realizar compras.
• Autenticação de usuário
• Segurança da sessão
• Carrinho de compras

**Cookies de Desempenho:**
Nos ajudam a entender como você usa o aplicativo para melhorar sua experiência.
• Páginas mais visitadas
• Erros encontrados
• Tempo de carregamento

**Cookies de Funcionalidade:**
Lembram suas preferências para uma experiência personalizada.
• Preferências de idioma
• Configurações de notificação
• Produtos favoritos

**Cookies de Marketing:**
Usados para mostrar anúncios relevantes (com seu consentimento).
• Histórico de navegação
• Interesses identificados
• Campanhas visualizadas`
  },
  {
    title: "3. Cookies de Terceiros",
    content: `Alguns cookies são definidos por terceiros que prestam serviços em nosso nome:

**Google Analytics:**
Análise de uso e comportamento no aplicativo.

**Facebook Pixel:**
Mensuração de campanhas publicitárias.

**Hotjar:**
Mapas de calor e gravações de sessão.

**Stripe:**
Processamento seguro de pagamentos.

Esses terceiros têm suas próprias políticas de privacidade e cookies.`
  },
  {
    title: "4. Como Gerenciar Cookies",
    content: `Você pode controlar e gerenciar cookies de diversas formas:

**No Aplicativo:**
Acesse Configurações > Privacidade > Gerenciar Cookies para ajustar suas preferências.

**No Navegador:**
Você pode configurar seu navegador para:
• Bloquear todos os cookies
• Aceitar apenas cookies de primeira parte
• Receber alertas antes de aceitar cookies
• Excluir cookies existentes

**Importante:** Bloquear cookies essenciais pode afetar a funcionalidade do aplicativo.`
  },
  {
    title: "5. Tempo de Retenção",
    content: `Os cookies têm diferentes períodos de validade:

**Cookies de Sessão:**
São excluídos quando você fecha o aplicativo ou navegador.

**Cookies Persistentes:**
Permanecem por um período específico:
• Cookies essenciais: até 1 ano
• Cookies de preferências: até 1 ano
• Cookies analíticos: até 2 anos
• Cookies de marketing: até 90 dias`
  },
  {
    title: "6. Atualizações desta Política",
    content: `Podemos atualizar esta Política de Cookies periodicamente para refletir mudanças em nossas práticas ou por outros motivos operacionais, legais ou regulatórios.

Recomendamos que você revise esta página regularmente para se manter informado sobre nosso uso de cookies.`
  },
  {
    title: "7. Seus Direitos",
    content: `De acordo com a LGPD, você tem direito a:

• Saber quais cookies utilizamos
• Optar por não receber cookies não essenciais
• Revogar seu consentimento a qualquer momento
• Solicitar informações sobre o uso de seus dados

Para exercer seus direitos, entre em contato pelo email: privacidade@selfmart.com.br`
  },
  {
    title: "8. Contato",
    content: `Se você tiver dúvidas sobre esta Política de Cookies, entre em contato:

Email: privacidade@selfmart.com.br
Endereço: Av. Paulista, 1000 - São Paulo, SP
CEP: 01310-100`
  }
];

const Cookies = () => {
  const navigate = useNavigate();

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

      {/* Header */}
      <section className="pt-32 pb-12 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-4 mb-6"
          >
            <div className="w-14 h-14 bg-gradient-to-br from-primary to-emerald-500 rounded-xl flex items-center justify-center">
              <Cookie className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold">Política de Cookies</h1>
              <p className="text-muted-foreground">Última atualização: Janeiro de 2024</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="pb-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-card border border-border/50 rounded-3xl p-8 sm:p-12 space-y-8">
            {sections.map((section, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <h2 className="text-xl font-bold mb-4">{section.title}</h2>
                <div className="text-muted-foreground whitespace-pre-line leading-relaxed">
                  {section.content}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 text-center text-muted-foreground text-sm">
            <p>
              Consulte também nossos{" "}
              <button 
                onClick={() => navigate("/termos")}
                className="text-primary hover:underline"
              >
                Termos de Uso
              </button>{" "}
              e{" "}
              <button 
                onClick={() => navigate("/privacidade")}
                className="text-primary hover:underline"
              >
                Política de Privacidade
              </button>
            </p>
          </div>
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

export default Cookies;
