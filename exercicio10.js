const http = require('http');

const server = http.createServer((req, res) => {
  if (req.url === '/metodo') {
    // Obtem o método HTTP da requisição
    const metodo = req.method;

    // Retorna em JSON
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ metodo }));

  } else {
    // Qualquer outro caminho
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Página não encontrada');
  }
});

server.listen(3000, () => console.log('Servidor rodando na porta 3000'));
