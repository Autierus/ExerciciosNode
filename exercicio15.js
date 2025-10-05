const http = require('http');

const server = http.createServer((req, res) => {
  if (req.url === '/mensagem') {
    let msg;

    switch (req.method) {
      case 'GET':
        msg = 'Você fez um GET';
        break;
      case 'POST':
        msg = 'Você fez um POST';
        break;
      case 'PUT':
        msg = 'Você fez um PUT';
        break;
      case 'DELETE':
        msg = 'Você fez um DELETE';
        break;
      default:
        msg = 'Método não suportado';
    }

    // Retorna a mensagem com status 200
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end(msg);

  } else {
    // Qualquer outra rota retorna 404
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Página não encontrada');
  }
});

server.listen(3000, () => console.log('Servidor rodando na porta 3000'));
