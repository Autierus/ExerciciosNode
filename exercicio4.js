const http = require('http');

const server = http.createServer((req, res) => {
  if (req.url === '/hora') {
    const agora = new Date();
    const hora = String(agora.getHours()).padStart(2, '0');
    const minutos = String(agora.getMinutes()).padStart(2, '0');
    const segundos = String(agora.getSeconds()).padStart(2, '0');

    const horaFormatada = `${hora}:${minutos}:${segundos}`;

    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end(`Hora atual: ${horaFormatada}`);

  } else {
    // Qualquer outro caminho
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Página não encontrada');
  }
});

server.listen(3000, () => console.log('Servidor rodando na porta 3000'));
