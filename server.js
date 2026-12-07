const path = require('node:path');
const express = require('express');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;
const CATEGORIAS = ['Programação', 'Faculdade', 'Design', 'Vida', 'Café'];

app.use(express.json({ limit: '200kb' }));
app.use(express.static(path.join(__dirname, 'public')));

// Validação dos dados do artigo (o front também valida, mas o back nunca confia)
function validar(body) {
  const erros = {};
  const titulo = String(body.titulo ?? '').trim();
  const resumo = String(body.resumo ?? '').trim();
  const conteudo = String(body.conteudo ?? '').trim();
  const categoria = String(body.categoria ?? '').trim();
  const imagem_url = String(body.imagem_url ?? '').trim();

  if (titulo.length < 5 || titulo.length > 120) erros.titulo = 'O título deve ter entre 5 e 120 caracteres.';
  if (resumo.length < 10 || resumo.length > 300) erros.resumo = 'O resumo deve ter entre 10 e 300 caracteres.';
  if (conteudo.length < 30) erros.conteudo = 'O conteúdo deve ter pelo menos 30 caracteres.';
  if (!CATEGORIAS.includes(categoria)) erros.categoria = 'Escolha uma categoria válida.';
  if (imagem_url && !/^https?:\/\/\S+$/i.test(imagem_url)) erros.imagem_url = 'Informe um link válido (começando com http:// ou https://).';

  return { erros, dados: { titulo, resumo, conteudo, categoria, imagem_url: imagem_url || null } };
}

// GET /api/categorias
app.get('/api/categorias', (req, res) => res.json(CATEGORIAS));

// GET /api/posts — lista (opcional ?categoria=)
app.get('/api/posts', (req, res) => {
  const { categoria } = req.query;
  const sql = 'SELECT id, titulo, resumo, categoria, imagem_url, criado_em FROM posts'
    + (categoria ? ' WHERE categoria = ?' : '') + ' ORDER BY criado_em DESC, id DESC';
  const posts = categoria ? db.prepare(sql).all(categoria) : db.prepare(sql).all();
  res.json(posts);
});

// GET /api/posts/:id — artigo completo
app.get('/api/posts/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) return res.status(400).json({ erro: 'ID inválido.' });
  const post = db.prepare('SELECT * FROM posts WHERE id = ?').get(id);
  if (!post) return res.status(404).json({ erro: 'Artigo não encontrado.' });
  res.json(post);
});

// POST /api/posts — cria artigo
app.post('/api/posts', (req, res) => {
  const { erros, dados } = validar(req.body || {});
  if (Object.keys(erros).length) return res.status(400).json({ erro: 'Dados inválidos.', erros });
  const r = db.prepare(
    'INSERT INTO posts (titulo, resumo, conteudo, categoria, imagem_url) VALUES (?, ?, ?, ?, ?)'
  ).run(dados.titulo, dados.resumo, dados.conteudo, dados.categoria, dados.imagem_url);
  const post = db.prepare('SELECT * FROM posts WHERE id = ?').get(r.lastInsertRowid);
  res.status(201).json(post);
});

app.use('/api', (req, res) => res.status(404).json({ erro: 'Rota não encontrada.' }));

app.listen(PORT, () => console.log(`☕ Café & Código rodando em http://localhost:${PORT}`));
