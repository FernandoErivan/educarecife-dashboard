# EduRecife — Dashboard de Escolas Públicas do Recife

Dashboard interativo com dados reais do **Censo Escolar 2025** para as escolas públicas do município do Recife-PE.

## 📌 Sobre o Projeto

Trabalho desenvolvido para a disciplina de **Banco de Dados** — Universidade Católica de Pernambuco (UNICAP), curso de Sistemas para Internet.

### Dados utilizados
- **Fonte:** INEP / Censo Escolar 2025
- **Filtro:** Escolas públicas do município do Recife (CO_MUNICIPIO = 2611606)
- **Registros:** 502 escolas · 487 com dados de matrícula · ~184 mil alunos
- **Entidades do BD:** ESCOLA + MATRICULA (sem coluna nu_ano_censo no dashboard — excluída conforme definição do banco)

## 🗂️ Estrutura

```
dashboard-escolas-recife/
├── index.html          ← página principal
├── css/
│   └── style.css       ← estilos (sem framework externo)
├── js/
│   ├── data.js         ← dados reais extraídos do SQL (487 registros)
│   ├── charts.js       ← 5 gráficos Chart.js
│   ├── tabela.js       ← tabela paginada com filtros
│   ├── noticias.js     ← integração API pública (GNews/Open-Meteo fallback)
│   ├── crud.js         ← CRUD via Back4App REST API
│   └── app.js          ← navegação + clima + inicialização
└── README.md
```

## 🚀 Funcionalidades

### Dashboard
- 6 cards KPI com totais reais
- 5 gráficos Chart.js:
  - Matrículas por etapa de ensino (barras)
  - Distribuição por rede (rosca)
  - Top 10 bairros por alunos (barras horizontais)
  - Top 10 maiores escolas (barras horizontais)
  - Comparativo Municipal vs Estadual por etapa (barras agrupadas)

### Escolas
- Tabela com 487 escolas reais
- Filtros: busca por nome/bairro, rede (Estadual/Municipal), bairro
- Paginação com 20 registros por página

### Notícias
- Integração com **GNews API** (API pública de notícias) + fallback NewsData.io
- Busca por "educação pública escola Recife Pernambuco"
- Fallback com notícias curadas sobre educação no Recife caso a API esteja indisponível

### Clima
- Widget de clima atual do Recife usando **Open-Meteo API** (pública, sem chave)
- Exibe temperatura, condição e umidade em tempo real

### Cadastro (CRUD)
- **Create:** formulário para cadastrar anotações sobre escolas
- **Read:** listagem das anotações salvas no Back4App
- **Update:** edição de anotações existentes
- **Delete:** exclusão com confirmação
- Backend: **Back4App** (Parse REST API)

## ⚙️ Configuração do Back4App

1. Crie uma conta em [back4app.com](https://www.back4app.com)
2. Crie um novo app ("EduRecife")
3. No dashboard, vá em **App Settings → Security & Keys**
4. Copie o **Application ID** e o **REST API Key**
5. Edite `js/crud.js` e substitua:
   ```js
   appId:      'SEU_APP_ID_BACK4APP',
   restApiKey: 'SEU_REST_API_KEY_BACK4APP',
   ```
6. Crie a classe **AnotacaoEscola** no Back4App (ou ela será criada automaticamente no primeiro POST)

## 🌐 APIs utilizadas

| API | Tipo | Uso | Chave |
|-----|------|-----|-------|
| [Open-Meteo](https://open-meteo.com/) | Pública, gratuita | Clima atual do Recife | Não precisa |
| [GNews](https://gnews.io/) | Pública, gratuita | Notícias sobre educação | Gratuita (500 req/dia) |
| [Back4App](https://www.back4app.com/) | BaaS | CRUD de anotações | App ID + REST Key |

## 📦 Deploy

### Vercel
```bash
npm i -g vercel
vercel --prod
```

### Render (Static Site)
- New → Static Site → conectar repositório GitHub
- Build command: *(deixar vazio)*
- Publish directory: `.` (raiz)

### GitHub (apenas visualização local)
```bash
# Abrir diretamente no browser:
open index.html
```

> **Nota:** O GitHub Pages pode ser usado mas o Back4App pode ter restrições de CORS. Prefira Vercel ou Render.

## 👥 Autores

- Fernando Erivan Santiago dos Santos
- Cayo César Nunes dos Santos

**Orientador:** Gabriel Fernandes Almeida  
**Instituição:** UNICAP — Sistemas para Internet