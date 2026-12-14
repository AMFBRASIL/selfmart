import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { 
  ShoppingCart,
  Calendar,
  Clock,
  ArrowRight,
  User
} from "lucide-react";

const featuredPost = {
  title: "O futuro do varejo: como a tecnologia está transformando a forma como compramos",
  excerpt: "Descubra as principais tendências que estão revolucionando o setor de varejo e como os minimercados autônomos se encaixam nessa transformação digital.",
  category: "Tendências",
  author: "Maria Silva",
  date: "15 Jan 2024",
  readTime: "8 min",
  image: "from-primary/30 to-emerald-500/30"
};

const posts = [
  {
    title: "5 benefícios de ter um minimercado autônomo no seu condomínio",
    excerpt: "Conheça as vantagens que moradores e síndicos têm ao optar por um Selfmart.",
    category: "Condomínios",
    author: "João Santos",
    date: "10 Jan 2024",
    readTime: "5 min"
  },
  {
    title: "Como a conveniência 24h melhora a qualidade de vida",
    excerpt: "Entenda como ter acesso a produtos essenciais a qualquer hora impacta o dia a dia.",
    category: "Lifestyle",
    author: "Ana Costa",
    date: "05 Jan 2024",
    readTime: "4 min"
  },
  {
    title: "Segurança em lojas autônomas: mitos e verdades",
    excerpt: "Desmistificamos as principais dúvidas sobre segurança em minimercados sem funcionários.",
    category: "Segurança",
    author: "Carlos Oliveira",
    date: "28 Dez 2023",
    readTime: "6 min"
  },
  {
    title: "Sustentabilidade no varejo: o papel dos minimercados autônomos",
    excerpt: "Como a tecnologia contribui para um consumo mais consciente e sustentável.",
    category: "Sustentabilidade",
    author: "Juliana Lima",
    date: "20 Dez 2023",
    readTime: "5 min"
  },
  {
    title: "Case de sucesso: Condomínio Jardins implementa Selfmart",
    excerpt: "Veja como um condomínio em São Paulo transformou a experiência de seus moradores.",
    category: "Cases",
    author: "Pedro Mendes",
    date: "15 Dez 2023",
    readTime: "7 min"
  },
  {
    title: "O que esperar do varejo em 2024",
    excerpt: "Previsões e tendências para o setor de varejo no próximo ano.",
    category: "Tendências",
    author: "Maria Silva",
    date: "10 Dez 2023",
    readTime: "6 min"
  }
];

const categories = ["Todos", "Tendências", "Condomínios", "Lifestyle", "Segurança", "Cases"];

const Blog = () => {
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
      <section className="pt-32 pb-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6"
          >
            Blog{" "}
            <span className="bg-gradient-to-r from-primary to-emerald-500 bg-clip-text text-transparent">
              Selfmart
            </span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-muted-foreground max-w-3xl mx-auto"
          >
            Insights, tendências e novidades sobre o futuro do varejo autônomo
          </motion.p>
        </div>
      </section>

      {/* Categories */}
      <section className="py-6 px-4 border-y border-border/50">
        <div className="max-w-7xl mx-auto">
          <div className="flex gap-3 overflow-x-auto pb-2">
            {categories.map((cat, i) => (
              <Button
                key={cat}
                variant={i === 0 ? "default" : "outline"}
                size="sm"
                className={i === 0 ? "bg-gradient-to-r from-primary to-emerald-500" : ""}
              >
                {cat}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative bg-card border border-border/50 rounded-3xl overflow-hidden group cursor-pointer"
          >
            <div className="grid lg:grid-cols-2">
              <div className={`h-64 lg:h-auto bg-gradient-to-br ${featuredPost.image}`} />
              <div className="p-8 lg:p-12">
                <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20">
                  {featuredPost.category}
                </Badge>
                <h2 className="text-2xl lg:text-3xl font-bold mb-4 group-hover:text-primary transition-colors">
                  {featuredPost.title}
                </h2>
                <p className="text-muted-foreground mb-6 text-lg">
                  {featuredPost.excerpt}
                </p>
                <div className="flex items-center gap-6 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    {featuredPost.author}
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    {featuredPost.date}
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    {featuredPost.readTime}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Posts Grid */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, i) => (
              <motion.article
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card border border-border/50 rounded-2xl overflow-hidden group cursor-pointer hover:border-primary/30 transition-all"
              >
                <div className="h-48 bg-gradient-to-br from-muted to-muted/50" />
                <div className="p-6">
                  <Badge variant="secondary" className="mb-3">
                    {post.category}
                  </Badge>
                  <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{post.author}</span>
                    <div className="flex items-center gap-3">
                      <span>{post.date}</span>
                      <span>• {post.readTime}</span>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="outline" size="lg">
              Carregar mais artigos
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">
              Receba nossas novidades
            </h2>
            <p className="text-muted-foreground mb-8">
              Inscreva-se para receber artigos, tendências e atualizações do Selfmart
            </p>
            <div className="flex gap-3 max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="seu@email.com"
                className="flex-1 h-12 px-4 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <Button className="h-12 px-6 bg-gradient-to-r from-primary to-emerald-500">
                Inscrever
              </Button>
            </div>
          </motion.div>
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

export default Blog;
