const { Transform } = require('stream');

function createLineSplitter() {
    let leftover = '';
    return new Transform({
        readableObjectMode: true,
        transform(chunk, _encoding, callback) {
            const lines = (leftover + chunk.toString('utf8')).split('\n');
            leftover = lines.pop(); // last piece may be incomplete
            for (const line of lines) if (line.trim()) this.push(line);
            callback();
    },
    flush(callback) {
        if (leftover.trim()) this.push(leftover);
        callback();
        },
    });
}

module.exports = { createLineSplitter };