import express from 'express';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { readFileSync, existsSync } from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3006;

// Verificar se a pasta dist existe
const distPath = join(__dirname, 'dist');
if (!existsSync(distPath)) {
  console.error('❌ Erro: Pasta dist/ não encontrada!');
  console.error('💡 Execute "npm run build" primeiro para criar os arquivos de produção.');
  process.exit(1);
}

// Servir arquivos estáticos da pasta dist
app.use(express.static(distPath));

// SPA fallback: todas as rotas retornam o index.html
app.get('*', (req, res) => {
  try {
    const indexHtmlPath = join(distPath, 'index.html');
    
    if (!existsSync(indexHtmlPath)) {
      res.status(404).send('Arquivo index.html não encontrado. Execute "npm run build" primeiro.');
      return;
    }
    
    const indexHtml = readFileSync(indexHtmlPath, 'utf-8');
    res.setHeader('Content-Type', 'text/html');
    res.send(indexHtml);
  } catch (error) {
    console.error('❌ Erro ao servir index.html:', error);
    res.status(500).send('Erro ao carregar a aplicação');
  }
});

app.listen(PORT, '0.0.0.0', () => {
  console.log('');
  console.log('╔══════════════════════════════════════╗');
  console.log('║   🚀 Selfmart - Servidor de Produção  ║');
  console.log('╚══════════════════════════════════════╝');
  console.log('');
  console.log(`🌐 URL: http://localhost:${PORT}`);
  console.log(`📦 Arquivos: ${distPath}`);
  console.log(`🔧 Ambiente: ${process.env.NODE_ENV || 'production'}`);
  console.log('');
  console.log('✅ Servidor iniciado com sucesso!');
  console.log('   Pressione Ctrl+C para parar o servidor');
  console.log('');
});
