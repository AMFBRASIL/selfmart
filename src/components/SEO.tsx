import { useEffect } from "react";
import { useLocation } from "react-router-dom";

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: string;
  structuredData?: object | object[];
  noindex?: boolean;
  canonical?: string;
}

const defaultSEO = {
  siteName: "Selfmart",
  siteUrl: "https://selfmart.com.br",
  defaultTitle: "Selfmart - Minimercado Autônomo para Condomínios | Self-Checkout Inteligente",
  defaultDescription: "Transforme seu condomínio com minimercado autônomo 24/7. Tecnologia de self-checkout inteligente, sem filas e sem funcionários. Receita extra para síndicos e comodidade total para moradores.",
  defaultKeywords: "selfmart, self mercado, mini mercado, mercado autônomo, minimercado autônomo, self checkout, mercado 24 horas, mercado condomínio, varejo autônomo, compras autônomas, minimercado inteligente, mercado sem funcionário, tecnologia varejo, IoT varejo, smart market, mercado digital",
  defaultImage: "https://selfmart.com.br/og-image.jpg",
  twitterHandle: "@selfmart_br"
};

export const SEO = ({
  title,
  description,
  keywords,
  image,
  url,
  type = "website",
  structuredData,
  noindex = false,
  canonical
}: SEOProps) => {
  const location = useLocation();
  const currentUrl = url || `${defaultSEO.siteUrl}${location.pathname}`;
  const pageTitle = title ? `${title} | ${defaultSEO.siteName}` : defaultSEO.defaultTitle;
  const pageDescription = description || defaultSEO.defaultDescription;
  const pageKeywords = keywords || defaultSEO.defaultKeywords;
  const pageImage = image || defaultSEO.defaultImage;
  const canonicalUrl = canonical || currentUrl;

  useEffect(() => {
    // Atualizar título
    document.title = pageTitle;

    // Meta tags básicas
    updateMetaTag("description", pageDescription);
    updateMetaTag("keywords", pageKeywords);
    
    // Robots
    if (noindex) {
      updateMetaTag("robots", "noindex, nofollow");
    } else {
      updateMetaTag("robots", "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1");
    }

    // Open Graph
    updateMetaTag("og:title", pageTitle, "property");
    updateMetaTag("og:description", pageDescription, "property");
    updateMetaTag("og:image", pageImage, "property");
    updateMetaTag("og:url", currentUrl, "property");
    updateMetaTag("og:type", type, "property");
    updateMetaTag("og:site_name", defaultSEO.siteName, "property");
    updateMetaTag("og:locale", "pt_BR", "property");

    // Twitter Card
    updateMetaTag("twitter:card", "summary_large_image");
    updateMetaTag("twitter:site", defaultSEO.twitterHandle);
    updateMetaTag("twitter:title", pageTitle);
    updateMetaTag("twitter:description", pageDescription);
    updateMetaTag("twitter:image", pageImage);

    // Canonical
    updateCanonical(canonicalUrl);

    // Structured Data
    if (structuredData) {
      // Se for array, criar múltiplos scripts
      if (Array.isArray(structuredData)) {
        structuredData.forEach((data, index) => {
          updateStructuredData(data, index);
        });
      } else {
        updateStructuredData(structuredData);
      }
    }
  }, [pageTitle, pageDescription, pageKeywords, pageImage, currentUrl, type, noindex, canonicalUrl, structuredData]);

  return null;
};

const updateMetaTag = (name: string, content: string, attribute: string = "name") => {
  let element = document.querySelector(`meta[${attribute}="${name}"]`) as HTMLMetaElement;
  
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, name);
    document.head.appendChild(element);
  }
  
  element.setAttribute("content", content);
};

const updateCanonical = (url: string) => {
  let element = document.querySelector("link[rel='canonical']") as HTMLLinkElement;
  
  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", "canonical");
    document.head.appendChild(element);
  }
  
  element.setAttribute("href", url);
};

const updateStructuredData = (data: object, index: number = 0) => {
  const id = `structured-data-${index}`;
  let script = document.querySelector(`script#${id}`) as HTMLScriptElement;
  
  if (!script) {
    script = document.createElement("script");
    script.setAttribute("type", "application/ld+json");
    script.setAttribute("id", id);
    document.head.appendChild(script);
  }
  
  script.textContent = JSON.stringify(data);
};

// Structured Data helpers
export const getOrganizationSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Selfmart",
  "url": "https://selfmart.com.br",
  "logo": "https://selfmart.com.br/logo.png",
  "description": "Solução completa de minimercado autônomo para condomínios residenciais e comerciais",
  "sameAs": [
    "https://www.facebook.com/selfmart",
    "https://www.instagram.com/selfmart",
    "https://www.linkedin.com/company/selfmart"
  ],
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+55-11-99999-9999",
    "contactType": "customer service",
    "areaServed": "BR",
    "availableLanguage": "Portuguese"
  }
});

export const getWebSiteSchema = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "Selfmart",
  "url": "https://selfmart.com.br",
  "potentialAction": {
    "@type": "SearchAction",
    "target": "https://selfmart.com.br/search?q={search_term_string}",
    "query-input": "required name=search_term_string"
  }
});

export const getBreadcrumbSchema = (items: Array<{ name: string; url: string }>) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": items.map((item, index) => ({
    "@type": "ListItem",
    "position": index + 1,
    "name": item.name,
    "item": item.url
  }))
});

export const getFAQSchema = (faqs: Array<{ question: string; answer: string }>) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": faqs.map(faq => ({
    "@type": "Question",
    "name": faq.question,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": faq.answer
    }
  }))
});

export const getProductSchema = (product: {
  name: string;
  description: string;
  image?: string;
  price?: number;
}) => ({
  "@context": "https://schema.org",
  "@type": "Product",
  "name": product.name,
  "description": product.description,
  "image": product.image,
  "offers": product.price ? {
    "@type": "Offer",
    "price": product.price,
    "priceCurrency": "BRL",
    "availability": "https://schema.org/InStock"
  } : undefined
});

export const getServiceSchema = (service: {
  name: string;
  description: string;
  provider: string;
  areaServed: string;
}) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  "serviceType": service.name,
  "description": service.description,
  "provider": {
    "@type": "Organization",
    "name": service.provider
  },
  "areaServed": {
    "@type": "Country",
    "name": service.areaServed
  }
});
