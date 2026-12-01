const { Readable, Writable } = require('stream');
const { pipeline } = require('stream/promises');
const { createLineSplitter } = require('../src/lineSplitter');

async function collect(chunks) {
    const lines = [];

    await pipeline(
        Readable.from(chunks),
        createLineSplitter(),
        new Writable({
            objectMode: true,
            write(line, _e, cb) {
                lines.push(line);
                cb();
            }
        })
    );

    return lines;
}

test('joins a line that is split across two chunks', async () => {
    expect(
        await collect(['first\nsec', 'ond\nthird'])
    ).toEqual(['first', 'second', 'third']);
});

test('returns an empty array when there is no input', async () => {
    expect(await collect([])).toEqual([]);
});

test('ignores empty lines', async () => {
    expect(await collect(['\n\n\n'])).toEqual([]);
});

test('handles a final line without a trailing newline', async () => {
    expect(await collect(['first\nsecond'])).toEqual(['first', 'second']);
});

test('handles a multi-byte character split across chunks', async () => {
    expect(
        await collect([
            Buffer.from([0xc3]),
            Buffer.from([0xa9])
        ])
    ).toEqual(['é']);
});