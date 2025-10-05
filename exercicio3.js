const http = require('http');
const url = require('url');

const server = http.createServer((req, res) => {
    const q = url.parse(req.url, true).query;

    if (req.url.startsWith('/saudacao')) {
        // Verifica se o parâmetro "nome" existe
        const nome = q.nome ? q.nome : 'visitante';
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end(`Olá, ${nome}!`);
    } else {
        // Qualquer outro caminho
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Página não encontrada');
    }
});
server.listen(3000, () => console.log('Servidor rodando na porta 3000'));