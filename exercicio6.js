const http = require('http');

let contadorVisitas = 0;

const server = http.createServer((req, res) => {
  if (req.url === '/visitas') {
    contadorVisitas++;

    // Retorna a quantidade de visitas
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end(`Este endpoint foi acessado ${contadorVisitas} vezes.`);

  } else {
    // Qualquer outro caminho
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Página não encontrada');
  }
});

server.listen(3000, () => console.log('Servidor rodando na porta 3000'));
