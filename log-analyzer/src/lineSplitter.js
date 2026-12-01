const { Transform } = require('stream');
const { StringDecoder } = require('string_decoder');

function createLineSplitter() {
    let leftover = '';

    const decoder = new StringDecoder('utf8');
    return new Transform({
        readableObjectMode: true,
        transform(chunk, _encoding, callback) {
            const lines = (leftover + decoder.write(chunk)).split('\n');
            leftover = lines.pop(); // last piece may be incomplete
            for (const line of lines) if (line.trim()) this.push(line);
            callback();
    },
    flush(callback) {
        leftover += decoder.end();
        if (leftover.trim()) this.push(leftover);
        callback();
        },
    });
}

module.exports = { createLineSplitter };