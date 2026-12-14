# 🚀 Guia de Implementação de SEO - Selfmart

## ✅ O que já foi implementado

### 1. Componente SEO Reutilizável
- ✅ `src/components/SEO.tsx` - Componente que gerencia todas as meta tags
- ✅ `src/config/seo.ts` - Configurações de SEO para cada página

### 2. Arquivos Base
- ✅ `index.html` - Meta tags otimizadas
- ✅ `public/sitemap.xml` - Sitemap completo
- ✅ `public/robots.txt` - Robots.txt otimizado

### 3. Páginas com SEO
- ✅ `Website.tsx` - Página principal com SEO completo

---

## 📝 Como adicionar SEO nas outras páginas

### Exemplo: Adicionar SEO em uma página

```tsx
import { SEO } from "@/components/SEO";
import { seoConfig } from "@/config/seo";

const MinhaPagina = () => {
  return (
    <>
      <SEO
        title={seoConfig.nomeDaPagina.title}
        description={seoConfig.nomeDaPagina.description}
        keywords={seoConfig.nomeDaPagina.keywords}
        url={seoConfig.nomeDaPagina.url}
      />
      {/* Seu conteúdo aqui */}
    </>
  );
};
```

### Páginas que precisam de SEO

Adicione o componente SEO nas seguintes páginas:

1. **Condominios.tsx**
```tsx
<SEO
  title={seoConfig.condominios.title}
  description={seoConfig.condominios.description}
  keywords={seoConfig.condominios.keywords}
  url={seoConfig.condominios.url}
/>
```

2. **Comercial.tsx**
```tsx
<SEO
  title={seoConfig.comercial.title}
  description={seoConfig.comercial.description}
  keywords={seoConfig.comercial.keywords}
  url={seoConfig.comercial.url}
/>
```

3. **ComoFunciona.tsx**
```tsx
<SEO
  title={seoConfig.comoFunciona.title}
  description={seoConfig.comoFunciona.description}
  keywords={seoConfig.comoFunciona.keywords}
  url={seoConfig.comoFunciona.url}
/>
```

4. **Beneficios.tsx**
```tsx
<SEO
  title={seoConfig.beneficios.title}
  description={seoConfig.beneficios.description}
  keywords={seoConfig.beneficios.keywords}
  url={seoConfig.beneficios.url}
/>
```

5. **Precos.tsx**
```tsx
<SEO
  title={seoConfig.precos.title}
  description={seoConfig.precos.description}
  keywords={seoConfig.precos.keywords}
  url={seoConfig.precos.url}
/>
```

6. **FAQ.tsx** (com Structured Data)
```tsx
import { SEO, getFAQSchema } from "@/components/SEO";
import { seoConfig } from "@/config/seo";

const FAQ = () => {
  const faqs = [
    { question: "Pergunta 1?", answer: "Resposta 1" },
    { question: "Pergunta 2?", answer: "Resposta 2" }
  ];

  return (
    <>
      <SEO
        title={seoConfig.faq.title}
        description={seoConfig.faq.description}
        keywords={seoConfig.faq.keywords}
        url={seoConfig.faq.url}
        structuredData={getFAQSchema(faqs)}
      />
      {/* Conteúdo */}
    </>
  );
};
```

7. **SobreNos.tsx**
```tsx
<SEO
  title={seoConfig.sobreNos.title}
  description={seoConfig.sobreNos.description}
  keywords={seoConfig.sobreNos.keywords}
  url={seoConfig.sobreNos.url}
/>
```

8. **Blog.tsx**
```tsx
<SEO
  title={seoConfig.blog.title}
  description={seoConfig.blog.description}
  keywords={seoConfig.blog.keywords}
  url={seoConfig.blog.url}
/>
```

9. **Carreiras.tsx**
```tsx
<SEO
  title={seoConfig.carreiras.title}
  description={seoConfig.carreiras.description}
  keywords={seoConfig.carreiras.keywords}
  url={seoConfig.carreiras.url}
/>
```

10. **Imprensa.tsx**
```tsx
<SEO
  title={seoConfig.imprensa.title}
  description={seoConfig.imprensa.description}
  keywords={seoConfig.imprensa.keywords}
  url={seoConfig.imprensa.url}
/>
```

11. **Termos.tsx**
```tsx
<SEO
  title={seoConfig.termos.title}
  description={seoConfig.termos.description}
  keywords={seoConfig.termos.keywords}
  url={seoConfig.termos.url}
  noindex={true} // Páginas legais geralmente não indexam
/>
```

12. **Privacidade.tsx**
```tsx
<SEO
  title={seoConfig.privacidade.title}
  description={seoConfig.privacidade.description}
  keywords={seoConfig.privacidade.keywords}
  url={seoConfig.privacidade.url}
  noindex={true}
/>
```

13. **Cookies.tsx**
```tsx
<SEO
  title={seoConfig.cookies.title}
  description={seoConfig.cookies.description}
  keywords={seoConfig.cookies.keywords}
  url={seoConfig.cookies.url}
  noindex={true}
/>
```

---

## 🎯 Keywords Principais Implementadas

As seguintes palavras-chave estão otimizadas em todas as páginas:

- **selfmart**
- **self mercado**
- **mini mercado**
- **mercado autônomo**
- **minimercado autônomo**
- **self checkout**
- **mercado 24 horas**
- **mercado condomínio**
- **varejo autônomo**
- **compras autônomas**
- **minimercado inteligente**
- **mercado sem funcionário**
- **tecnologia varejo**
- **IoT varejo**
- **smart market**
- **mercado digital**

---

## 📊 Structured Data (Schema.org)

### Tipos de Schema disponíveis:

1. **Organization** - Informações da empresa
2. **WebSite** - Informações do site
3. **BreadcrumbList** - Navegação estrutural
4. **FAQPage** - Perguntas frequentes
5. **Product** - Produtos/serviços
6. **Service** - Serviços oferecidos

### Exemplo de uso:

```tsx
import { getServiceSchema } from "@/components/SEO";

const structuredData = getServiceSchema({
  name: "Minimercado Autônomo",
  description: "Solução completa de minimercado autônomo",
  provider: "Selfmart",
  areaServed: "Brasil"
});

<SEO structuredData={structuredData} />
```

---

## 🔍 Checklist de SEO

Para cada página, verifique:

- [ ] Título único e descritivo (50-60 caracteres)
- [ ] Meta description (150-160 caracteres)
- [ ] Keywords relevantes
- [ ] URL amigável (slug)
- [ ] Canonical URL
- [ ] Open Graph tags
- [ ] Twitter Card tags
- [ ] Structured Data (quando aplicável)
- [ ] Imagens com alt text
- [ ] Heading tags (H1, H2, H3) hierárquicos
- [ ] Conteúdo relevante e único
- [ ] Links internos
- [ ] Mobile-friendly

---

## 🚀 Próximos Passos

1. **Google Search Console**
   - Adicionar propriedade
   - Enviar sitemap.xml
   - Verificar indexação

2. **Google Analytics**
   - Implementar tracking
   - Configurar eventos

3. **Performance**
   - Otimizar imagens
   - Lazy loading
   - Minificação de CSS/JS

4. **Backlinks**
   - Estratégia de link building
   - Parcerias
   - Conteúdo compartilhável

---

## 📝 Notas Importantes

- **Atualize o sitemap.xml** quando adicionar novas páginas
- **Mantenha keywords relevantes** - evite keyword stuffing
- **Conteúdo único** - cada página deve ter conteúdo original
- **Velocidade** - SEO também depende da velocidade do site
- **Mobile-first** - Google prioriza sites mobile-friendly

---

## 🔗 Recursos Úteis

- [Google Search Console](https://search.google.com/search-console)
- [Google Rich Results Test](https://search.google.com/test/rich-results)
- [PageSpeed Insights](https://pagespeed.web.dev/)
- [Schema.org](https://schema.org/)
