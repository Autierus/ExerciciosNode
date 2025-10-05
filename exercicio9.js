const http = require('http');

const server = http.createServer((req, res) => {
  if (req.url === '/frutas') {
    // array com algumas frutas
    const frutas = ['Maçã', 'Banana', 'Laranja', 'Uva', 'Manga'];

    // Retorna como JSON
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(frutas));

  } else {
    // Qualquer outro caminho
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Página não encontrada');
  }
});

server.listen(3000, () => console.log('Servidor rodando na porta 3000'));
