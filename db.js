// Banco de dados SQLite (módulo nativo do Node.js, sem dependências extras)
const path = require('node:path');
const { DatabaseSync } = require('node:sqlite');

const db = new DatabaseSync(path.join(__dirname, 'blog.db'));

db.exec(`
  CREATE TABLE IF NOT EXISTS posts (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    titulo     TEXT    NOT NULL,
    resumo     TEXT    NOT NULL,
    conteudo   TEXT    NOT NULL,
    categoria  TEXT    NOT NULL,
    imagem_url TEXT,
    criado_em  TEXT    NOT NULL DEFAULT (datetime('now', 'localtime'))
  );
`);

// Artigos de exemplo (seed) — só entram se a tabela estiver vazia
const { total } = db.prepare('SELECT COUNT(*) AS total FROM posts').get();
if (total === 0) {
  const inserir = db.prepare(
    'INSERT INTO posts (titulo, resumo, conteudo, categoria, imagem_url, criado_em) VALUES (?, ?, ?, ?, ?, ?)'
  );
  const exemplos = [
    [
      'Meu primeiro café com JavaScript',
      'Como um copo de café coado e um console.log mudaram minha forma de estudar programação.',
      'Tudo começou numa madrugada de prova. Eu tinha um café coado do lado e um editor aberto que eu mal sabia usar.\n\nO primeiro console.log("olá mundo") parece bobo, mas é ali que a gente entende que o computador faz exatamente o que a gente manda — nem mais, nem menos.\n\nDesde então, criei um ritual: café passado na hora, 25 minutos de foco, 5 de pausa. Funciona melhor do que qualquer aplicativo de produtividade que eu já testei.',
      'Programação',
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1200',
      '2026-11-10 08:30:00'
    ],
    [
      'Banco de dados sem medo',
      'SELECT, INSERT, JOIN: um guia de sobrevivência pra quem acabou de cair na matéria de banco de dados.',
      'Quando ouvi "modelo relacional" pela primeira vez achei que era coisa de outro mundo. Não é.\n\nPense numa planilha bem organizada: cada tabela guarda um assunto, cada linha é um registro e cada coluna é uma informação. As chaves estrangeiras são só "setas" ligando uma tabela na outra.\n\nDica de ouro: escreva o SELECT antes do UPDATE ou do DELETE. Se o SELECT trouxer as linhas certas, aí sim você troca pelo comando que altera os dados.',
      'Faculdade',
      'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=1200',
      '2026-11-18 19:45:00'
    ],
    [
      'Do Figma pro código',
      'O que aprendi transformando um protótipo bonitinho em uma página que funciona de verdade.',
      'Prototipar no Figma é rápido: arrasta, alinha, muda a cor. Mas quando o layout vai pro HTML e CSS aparecem perguntas que o protótipo não responde — e se o título for enorme? E no celular?\n\nAprendi a pensar em componentes: um card de artigo é sempre igual, só o conteúdo muda. Com CSS Grid e algumas media queries, o mesmo layout se adapta do monitor ao celular.\n\nO protótipo é o mapa; o código é a viagem.',
      'Design',
      'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1200',
      '2026-11-29 14:10:00'
    ],
    [
      'Rotina de estudos que realmente funciona',
      'Sem fórmula mágica: blocos curtos, revisão espaçada e muito café.',
      'Eu já tentei estudar oito horas seguidas. Não funciona.\n\nO que funciona pra mim: blocos de 25 minutos, uma lista curta de tarefas por dia e revisar no dia seguinte o que estudei hoje. No fim da semana, um resumo de uma página por matéria.\n\nE dormir. Dormir é parte do estudo.',
      'Vida',
      null,
      '2026-12-03 21:00:00'
    ]
  ];
  for (const e of exemplos) inserir.run(...e);
  console.log(`Seed: ${exemplos.length} artigos de exemplo cadastrados.`);
}

module.exports = db;
