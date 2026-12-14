#!/bin/bash

echo "🔧 Corrigindo permissões dos arquivos..."

# Dar permissão de execução para os binários do node_modules
chmod +x node_modules/.bin/*

# Dar permissão de leitura/escrita para a pasta node_modules
chmod -R 755 node_modules

# Dar permissão para a pasta atual
chmod 755 .

echo "✅ Permissões corrigidas!"
echo ""
echo "Agora execute: npm run build"
