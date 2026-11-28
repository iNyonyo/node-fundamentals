const { EventEmitter } = require('events');

const { createReadStream } = require('fs');

const { pipeline } = require('stream/promises');

const parseLine = require('./parseLine');

const summarize = require('./summarize');

const { createLineSplitter } = require('./lineSplitter');

class LogAnalyzer extends EventEmitter {
    constructor() {
        super();
    }

    async analyzeFile(filePath) {
        const entries = [];

        const readStream = createReadStream(filePath);

        const lineSplitter = createLineSplitter();

        const analyzer = this;

        await pipeline(
            readStream,
            lineSplitter,
            async function* (lines) {
                for await (const line of lines) {
                    const entry = parseLine(line);

                    if (entry) {
                        entries.push(entry);
                        analyzer.emit('entry', entry);
                    } else {
                        analyzer.emit('malformed', line);
                    }
                }
            }
        );

        const summary = summarize(entries);

        this.emit('done', summary);

        return summary;
    }
}

module.exports = LogAnalyzer;