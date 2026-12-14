import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { 
  ShoppingCart,
  Download,
  Mail,
  ExternalLink,
  FileText,
  Image,
  Video,
  Calendar
} from "lucide-react";

const pressReleases = [
  {
    date: "15 Jan 2024",
    title: "Selfmart anuncia expansão para 5 novos estados em 2024",
    excerpt: "A startup de minimercados autônomos planeja triplicar sua presença no Brasil."
  },
  {
    date: "10 Dez 2023",
    title: "Selfmart recebe aporte de R$ 50 milhões em rodada Série A",
    excerpt: "Investimento será usado para acelerar expansão e desenvolvimento de tecnologia."
  },
  {
    date: "25 Nov 2023",
    title: "Pesquisa revela: 95% de satisfação entre usuários do Selfmart",
    excerpt: "Estudo independente mostra alto nível de aprovação do serviço de minimercados autônomos."
  },
  {
    date: "10 Out 2023",
    title: "Selfmart lança nova versão do app com recursos de IA",
    excerpt: "Aplicativo agora sugere produtos baseado no histórico de compras do usuário."
  }
];

const mediaKit = [
  { icon: Image, title: "Logos", description: "Logos em alta resolução (PNG, SVG)", size: "2.5 MB" },
  { icon: Image, title: "Fotos", description: "Fotos das lojas e produtos", size: "15 MB" },
  { icon: Video, title: "Vídeos", description: "Vídeos institucionais e tutoriais", size: "150 MB" },
  { icon: FileText, title: "Fact Sheet", description: "Dados e estatísticas da empresa", size: "500 KB" }
];

const newsClippings = [
  { source: "Exame", title: "As startups que estão mudando o varejo brasileiro" },
  { source: "Estadão", title: "Minimercados autônomos ganham espaço em condomínios de SP" },
  { source: "InfoMoney", title: "Selfmart capta R$ 50 mi e planeja expansão nacional" },
  { source: "TechTudo", title: "Como funcionam os mercados sem funcionários" },
  { source: "Veja SP", title: "A praticidade dos minimercados que funcionam 24h" },
  { source: "StartSe", title: "Conheça a startup que quer revolucionar o varejo em condomínios" }
];

const Imprensa = () => {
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

      {/* Hero */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6"
          >
            Central de{" "}
            <span className="bg-gradient-to-r from-primary to-emerald-500 bg-clip-text text-transparent">
              Imprensa
            </span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-muted-foreground max-w-3xl mx-auto"
          >
            Recursos, releases e informações para jornalistas e veículos de comunicação
          </motion.p>
        </div>
      </section>

      {/* Press Contact */}
      <section className="py-12 px-4 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-card border border-border/50 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-gradient-to-br from-primary to-emerald-500 rounded-xl flex items-center justify-center">
                <Mail className="w-7 h-7 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold">Contato para Imprensa</h2>
                <p className="text-muted-foreground">imprensa@selfmart.com.br</p>
              </div>
            </div>
            <Button size="lg" className="bg-gradient-to-r from-primary to-emerald-500">
              <Mail className="w-4 h-4 mr-2" />
              Enviar email
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Press Releases */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">Releases</h2>
            <p className="text-muted-foreground">Comunicados oficiais da empresa</p>
          </motion.div>

          <div className="space-y-4">
            {pressReleases.map((release, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card border border-border/50 rounded-2xl p-6 hover:border-primary/30 transition-all group cursor-pointer"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                      <Calendar className="w-4 h-4" />
                      {release.date}
                    </div>
                    <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">
                      {release.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">{release.excerpt}</p>
                  </div>
                  <Button variant="ghost" size="icon" className="shrink-0">
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Media Kit */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">Media Kit</h2>
            <p className="text-muted-foreground">Materiais para download</p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {mediaKit.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card border border-border/50 rounded-2xl p-6 text-center hover:border-primary/30 transition-all"
              >
                <div className="w-14 h-14 mx-auto bg-gradient-to-br from-primary/20 to-emerald-500/20 rounded-xl flex items-center justify-center mb-4">
                  <item.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-bold mb-1">{item.title}</h3>
                <p className="text-muted-foreground text-sm mb-3">{item.description}</p>
                <Badge variant="secondary">{item.size}</Badge>
                <Button variant="outline" size="sm" className="w-full mt-4">
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* News Clippings */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">Selfmart na Mídia</h2>
            <p className="text-muted-foreground">O que estão falando sobre nós</p>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-4">
            {newsClippings.map((news, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="bg-card border border-border/50 rounded-xl p-5 hover:border-primary/30 transition-all cursor-pointer group"
              >
                <Badge className="mb-2 bg-primary/10 text-primary">{news.source}</Badge>
                <p className="font-medium group-hover:text-primary transition-colors">
                  {news.title}
                </p>
              </motion.div>
            ))}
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

export default Imprensa;
