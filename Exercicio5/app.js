const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {

    if (req.url === '/login') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('Login realizado com sucesso!');
    }

    else if (req.url === '/dashboard') {
        res.writeHead(401, { 'Content-Type': 'text/plain' });
        res.end('Acesso negado. Faça login primeiro.');
    }

    else if (req.url === '/admin') {
        res.writeHead(403, { 'Content-Type': 'text/plain' });
        res.end('Você não tem permissão para acessar esta área');
    }

    else {
        fs.readFile('index.html', (err, data) => {
            if (err) {
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.end('Erro interno: Nao foi possivel carregar a pagina principal.');
                return; // Interrompe a execução para não tentar ler o 'data'
            }
            res.writeHead(404, { 'Content-Type': 'text/html' });
            res.end(data);
        });
    }

});

server.listen(3000, () => {
    console.log('Servidor rodando em http://localhost:3000');
});