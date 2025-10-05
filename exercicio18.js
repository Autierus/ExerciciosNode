const http = require('http');
const url = require('url');

let produtos = [];

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);

  if (parsedUrl.pathname === '/produtos') {

    if (req.method === 'GET') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(produtos));

    } else if (['POST', 'PUT'].includes(req.method)) {
      let body = '';
      req.on('data', chunk => body += chunk.toString());
      req.on('end', () => {
        const dados = JSON.parse(body);

        if (req.method === 'POST') {
          produtos.push(dados);
          res.writeHead(201, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify(dados));
        } else {
          // PUT: atualiza produto pelo id
          const index = produtos.findIndex(p => p.id === dados.id);
          if (index !== -1) produtos[index] = { ...produtos[index], ...dados };
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify(produtos[index] || {}));
        }
      });

    } else if (req.method === 'DELETE') {
      const id = Number(parsedUrl.query.id);
      produtos = produtos.filter(p => p.id !== id);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ sucesso: true }));
    }

  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Página não encontrada');
  }
});

server.listen(3000, () => console.log('Servidor rodando na porta 3000'));
