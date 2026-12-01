const http = require('http');

function createServer(analyzer) {
    const server = http.createServer((req, res) => {
        res.setHeader('Content-Type', 'application/json');

        if (req.method === 'GET' && req.url === '/stats') {
            res.end(JSON.stringify(analyzer.latestSummary || {}));
        } else if (req.method === 'POST' && req.url === '/analyze') {
            let body = '';

            req.on('data', chunk => {
                body += chunk;
            });
            
            req.on('end', async () => {
                let file;

                try {
                    ({ file } = JSON.parse(body));
                } catch (error) {
                    res.statusCode = 400;
                    res.end(JSON.stringify({ error: 'Invalid JSON' }));
                    return;
                }

                if (!file) {
                    res.statusCode = 400;
                    res.end(JSON.stringify({ error: 'File path is required' }));
                    return;
                }

                try {
                    const summary = await analyzer.analyzeFile(file);
                    analyzer.latestSummary = summary;

                    res.statusCode = 200;
                    res.end(JSON.stringify(summary));

                } catch (error) {
                    if (error.code === 'ENOENT') {
                        res.statusCode = 404;
                    } else {
                        res.statusCode = 500;
                    }

                    res.end(JSON.stringify({ error: error.message }));
                    return;
                }
            });
        }
        else {
            res.statusCode = 404;
            res.end(JSON.stringify({ error: 'Route not found' }));
        }
    });

    return server;
}

module.exports = { createServer };