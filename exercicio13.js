const http = require('http'); 
const url = require('url');   

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true); 
  const q = parsedUrl.query;

  if (parsedUrl.pathname === '/media') {
   
    const a = Number(q.a);
    const b = Number(q.b);

    // Validação simples
    if (isNaN(a) || isNaN(b)) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ erro: 'Parâmetros inválidos' }));
      return;
    }

    const media = (a + b) / 2;

    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ media }));

  } else {
    // Qualquer outro caminho
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Página não encontrada');
  }
});

server.listen(3000, () => console.log('Servidor rodando na porta 3000'));
