const http = require('http');
const url = require('url');

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true); // true transforma query em objeto
  const q = parsedUrl.query;

  if (parsedUrl.pathname === '/soma') {
    // converte a e b para números
    const a = Number(q.a);
    const b = Number(q.b);

    if (isNaN(a) || isNaN(b)) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ erro: 'Parâmetros inválidos' }));
      return;
    }

    const resultado = a + b;

    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ resultado }));

  } else {
    // Qualquer outro caminho
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Página não encontrada');
  }
});

server.listen(3000, () => console.log('Servidor rodando na porta 3000'));
