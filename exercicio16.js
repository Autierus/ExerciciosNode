const http = require('http');

const server = http.createServer((req, res) => {
  if (req.url === '/login' && req.method === 'POST') {
    let body = '';

    // Lendo os dados do corpo da requisição
    req.on('data', chunk => { body += chunk.toString(); });

    req.on('end', () => {
      try {
        const dados = JSON.parse(body);

        // Validação
        const sucesso = dados.usuario === 'admin' && dados.senha === '1234';
        const mensagem = sucesso ? 'Login bem-sucedido' : 'Usuário ou senha inválidos';

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ sucesso, mensagem }));

      } catch (err) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ sucesso: false, mensagem: 'JSON inválido' }));
      }
    });

  } else {
    // Qualquer outra rota
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Página não encontrada');
  }
});

server.listen(3000, () => console.log('Servidor rodando na porta 3000'));
