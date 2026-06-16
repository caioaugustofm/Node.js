const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {

    if (req.url === '/seg') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('Cardapio do dia: Seg - Lasanha');
    }

    else if (req.url === '/ter') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('Cardapio do dia: Ter - Pizza');
    }

    else if (req.url === '/qua') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('Cardapio do dia: Qua - Hamburger');
    }

    else if (req.url === '/qui') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('Cardapio do dia: Qui - Salada');
    }

    else if (req.url === '/sex') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('Cardapio do dia: Sex - Sushi');
    }

    else if (req.url === '/redirecionar') {
        res.writeHead(301, { 'Location': '/ok' });
        res.end();
    }

    else if (req.url === '/erro-servidor') {
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        res.end('Codigo 500 - Erro interno do servidor');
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