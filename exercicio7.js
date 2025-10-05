const http = require('http');

const server = http.createServer((req, res) => {
  if (req.url === '/ifc') {
    // Redireciona para o site do IFC com status 302
    res.writeHead(302, { 'Location': 'https://www.videira.ifc.edu.br' });
    res.end();

  } else {
    // Qualquer outro caminho
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Página não encontrada');
  }
});

server.listen(3000, () => console.log('Servidor rodando na porta 3000'));
