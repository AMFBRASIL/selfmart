@echo off
echo ========================================
echo   Selfmart - Iniciando Servidor
echo ========================================
echo.

REM Verificar se node_modules existe
if not exist "node_modules\" (
    echo [1/3] Instalando dependencias...
    call npm install
    echo.
)

REM Verificar se dist existe
if not exist "dist\" (
    echo [2/3] Criando build de producao...
    call npm run build
    echo.
) else (
    echo [2/3] Pasta dist/ encontrada, pulando build...
    echo        (Execute "npm run build" para atualizar)
    echo.
)

REM Iniciar servidor
echo [3/3] Iniciando servidor...
echo.
echo Servidor rodando em: http://localhost:3006
echo Pressione Ctrl+C para parar
echo.
call npm start
