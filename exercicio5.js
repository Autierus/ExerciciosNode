const http = require('http');

const server = http.createServer((req, res) => {
  if (req.url === '/usuario') {
    // Cria um objeto com dados do usuário
    const usuario = {
      nome: 'Autierus',
      idade: 28
    };

    // Define o cabeçalho como JSON
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(usuario));

  } else {
    // Qualquer outro caminho
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Página não encontrada');
  }
});

server.listen(3000, () => console.log('Servidor rodando na porta 3000'));
