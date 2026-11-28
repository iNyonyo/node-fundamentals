const LogAnalyzer = require('./LogAnalyzer');

const filePath = process.argv[2];

const analyzer = new LogAnalyzer();

async function runCLI() {
    if (!filePath) {
        console.log('Usage: node src/cli.js <file> --json')
        process.exitCode = 1;
        return;
    }

    try{
        const summary = await analyzer.analyzeFile(filePath);

        console.log(JSON.stringify(summary, null, 2));
    } catch (error) {
        console.error(error.message);
        process.exitCode = 1;
    }
    
}

runCLI();