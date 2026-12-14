# 🚀 Guia de Produção - Selfmart

## Como iniciar o site em produção

### Pré-requisitos
- Node.js 18+ instalado
- npm ou yarn instalado

### Passo 1: Instalar dependências
```bash
npm install
```

### Passo 2: Fazer build da aplicação
```bash
npm run build
```

Isso criará a pasta `dist/` com os arquivos otimizados para produção.

### Passo 3: Iniciar o servidor de produção

**Opção A: Usando npm start**
```bash
npm start
```

**Opção B: Usando variável de ambiente**
```bash
npm run start:prod
```

**Opção C: Definir porta customizada**
```bash
PORT=3006 npm start
```

O servidor estará rodando em `http://localhost:3006` (ou na porta definida).

---

## Deploy em Servidores

### Opção 1: Servidor Node.js (Recomendado)

1. **No servidor, clone o repositório:**
```bash
git clone <seu-repositorio>
cd Selfmart_Website
```

2. **Instale as dependências:**
```bash
npm install --production
```

3. **Faça o build:**
```bash
npm run build
```

4. **Inicie o servidor:**
```bash
npm start
```

5. **Para manter rodando em background (usando PM2):**
```bash
npm install -g pm2
pm2 start server.js --name selfmart
pm2 save
pm2 startup
```

### Opção 2: Nginx (Servidor Web)

1. **Configure o Nginx** (`/etc/nginx/sites-available/selfmart`):
```nginx
server {
    listen 80;
    server_name seu-dominio.com;

    root /caminho/para/Selfmart_Website/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Cache de assets estáticos
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

2. **Habilite o site:**
```bash
sudo ln -s /etc/nginx/sites-available/selfmart /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

### Opção 3: Vercel / Netlify (Hospedagem Gratuita)

**Vercel:**
```bash
npm install -g vercel
vercel
```

**Netlify:**
1. Conecte seu repositório GitHub
2. Build command: `npm run build`
3. Publish directory: `dist`

---

## Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto (opcional):

```env
PORT=3006
NODE_ENV=production
```

---

## Estrutura de Arquivos

```
Selfmart_Website/
├── dist/              # Arquivos de produção (gerado pelo build)
├── src/               # Código fonte
├── server.js          # Servidor Node.js para produção
├── package.json       # Dependências e scripts
└── vite.config.ts     # Configuração do Vite
```

---

## Troubleshooting

### Erro: "Cannot find module 'express'"
```bash
npm install express
```

### Erro: "dist folder not found"
Execute `npm run build` primeiro.

### Porta já em uso
Altere a porta:
```bash
PORT=8080 npm start
```

---

## Scripts Disponíveis

- `npm run dev` - Inicia servidor de desenvolvimento
- `npm run build` - Cria build de produção
- `npm start` - Inicia servidor de produção
- `npm run preview` - Preview do build local
