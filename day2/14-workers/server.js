const http = require('http');
const { Worker } = require('worker_threads');
const path = require('path');
const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
    const url = new URL(req.url, `http://${req.headers.host}`);

    res.setHeader('Content-Type', 'application/json');

    if (url.pathname === '/fast') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ message: 'Fast response' }));

    } else if (url.pathname === '/fib') {
        const rawN = url.searchParams.get('n');

        if (rawN === null || rawN.trim() === '') {
            res.writeHead(400);
            return res.end(JSON.stringify({ error: 'Parameter n is required' }));
        }

        const n = Number(rawN);

        if (!Number.isInteger(n) || n < 0 || n > 42) {
            res.writeHead(400);
            return res.end(JSON.stringify({ error: 'n must be an integer between 0 and 42' }));
        }

        const worker = new Worker(
            path.join(__dirname, 'fib-worker.js'),
            { workerData: n }
        );

        let responded = false;

        worker.on('message', (result) => {
            responded = true;
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ result }));
        });

        worker.on('error', (error) => {
            responded = true;
            res.writeHead(500, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: error.message }));
        });

        worker.on('exit', (code) => {
            if (code !== 0 && !responded) {
                responded = true;
                res.writeHead(500);
                res.end(JSON.stringify({ error: 'Worker stopped unexpectedly' }));
            }
        });

    } else {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ message: 'Not found' }));
    }
});

server.listen(PORT);

