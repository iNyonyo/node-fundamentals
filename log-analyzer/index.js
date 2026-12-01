const LogAnalyzer = require('./src/LogAnalyzer');
const { createServer } = require('./src/server');

const analyzer = new LogAnalyzer();

const server = createServer(analyzer);

const PORT = Number(process.env.PORT || 5000);

server.listen(PORT, () => {
    console.log(`Log analyzer server running on port ${PORT}`)
});

function shutdown() {
    console.log('Shutting down...');

    const timeout = setTimeout(() => {
                        process.exit(1);
                    }, 10000);


    server.close(() => {
        clearTimeout(timeout);
        process.exit(0);
    });
}


process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);