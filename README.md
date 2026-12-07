# ☕ Café & Código — Blog Pessoal

Blog pessoal full-stack do **Felipe**, sobre programação, faculdade, design e vida de estudante.
Projeto feito como atividade da faculdade: front-end, back-end e banco de dados integrados.

## Funcionalidades

- **Página inicial** com a lista de artigos publicados (cards com capa, categoria, data e resumo) e filtro por categoria.
- **Página do artigo** com o conteúdo completo (abre ao clicar no card).
- **Nova publicação**: formulário com título, resumo, conteúdo, categoria e imagem de capa opcional (link), com validação e mensagens de erro no front-end **e** no back-end.
- **Layout responsivo** (desktop e celular) e navegação simples pelo cabeçalho.
- **Artigos de exemplo** cadastrados automaticamente na primeira execução.

## Tecnologias

| Camada | Tecnologia |
|---|---|
| Front-end | HTML, CSS e JavaScript puro (consumindo a API com `fetch`) |
| Back-end | Node.js + Express (API REST) |
| Banco de dados | SQLite (módulo nativo `node:sqlite` do Node.js) |

## Como rodar

Pré-requisito: **Node.js 22.13 ou mais novo** (recomendado: versão LTS atual). Confira com `node -v`.

```bash
git clone <url-deste-repositorio>
cd <pasta-do-repositorio>
npm install
npm start
```

Depois abra **http://localhost:3000** no navegador.

O arquivo do banco (`blog.db`) é criado automaticamente na primeira execução, já com alguns artigos de exemplo.
Para recomeçar do zero, pare o servidor e apague o arquivo `blog.db`.

## API REST

| Método | Rota | Descrição |
|---|---|---|
| GET | `/api/posts` | Lista os artigos (aceita `?categoria=Design`) |
| GET | `/api/posts/:id` | Retorna um artigo completo |
| POST | `/api/posts` | Cria um artigo (JSON: `titulo`, `resumo`, `conteudo`, `categoria`, `imagem_url` opcional) |
| GET | `/api/categorias` | Lista as categorias disponíveis |

## Estrutura

```
├── server.js        # servidor Express e rotas da API
├── db.js            # conexão SQLite, criação da tabela e artigos de exemplo
├── package.json
└── public/          # front-end
    ├── index.html   # lista de artigos
    ├── post.html    # artigo completo
    ├── novo.html    # formulário de nova publicação
    ├── style.css
    └── app.js       # funções compartilhadas
```

## Banco de dados

Tabela `posts`:

| Coluna | Tipo | Observação |
|---|---|---|
| id | INTEGER | chave primária, autoincremento |
| titulo | TEXT | obrigatório |
| resumo | TEXT | obrigatório |
| conteudo | TEXT | obrigatório |
| categoria | TEXT | obrigatório |
| imagem_url | TEXT | opcional |
| criado_em | TEXT | data/hora de criação |

---
Feito com ☕ por Felipe.
