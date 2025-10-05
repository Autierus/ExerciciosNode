const http = require('http');

// Lista de usuários em memória
let usuarios = [];

const server = http.createServer((req, res) => {

  if (req.url === '/usuarios') {

    if (req.method === 'GET') {
      // Retorna a lista de usuários em JSON
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(usuarios));

    } else if (req.method === 'POST') {
      let body = '';

      // Lendo os dados do corpo da requisição
      req.on('data', chunk => { body += chunk.toString(); });

      req.on('end', () => {
        try {
          const novoUsuario = JSON.parse(body);

          // Validação simples
          if (!novoUsuario.nome || !novoUsuario.idade) {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ sucesso: false, mensagem: 'Nome e idade são obrigatórios' }));
            return;
          }

          usuarios.push(novoUsuario);

          res.writeHead(201, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ sucesso: true, usuario: novoUsuario }));

        } catch (err) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ sucesso: false, mensagem: 'JSON inválido' }));
        }
      });

    } else {
      res.writeHead(405, { 'Content-Type': 'text/plain' });
      res.end('Método não permitido');
    }

  } else {
    // Qualquer outra rota
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Página não encontrada');
  }

});

server.listen(3000, () => console.log('Servidor rodando na porta 3000'));
