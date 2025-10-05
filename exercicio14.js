const http = require('http');

// contadores para cada rota
const contador = {
  '/': 0,
  '/sobre': 0,
  '/contato': 0
};

const server = http.createServer((req, res) => {
  if (contador.hasOwnProperty(req.url)) {

    contador[req.url]++;

    // Retorna o contador em texto
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end(`Rota ${req.url} acessada ${contador[req.url]} vezes`);

  } else {
    // Qualquer outra rota retorna 404
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Página não encontrada');
  }
});

server.listen(3000, () => console.log('Servidor rodando na porta 3000'));
