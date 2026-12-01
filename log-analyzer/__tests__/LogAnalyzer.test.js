const fs = require('fs/promises');
const os = require('os');
const path = require('path');
const LogAnalyzer = require('../src/LogAnalyzer');

let dir;

beforeEach(async () => {
    dir = await fs.mkdtemp(path.join(os.tmpdir(), 'logs-'));
});

afterEach(async () => {
    await fs.rm(dir, { recursive: true, force: true });
});

test('emits a malformed event for an invalid log line', async () => {
    const filePath = path.join(dir, 'sample.log');

    await fs.writeFile(filePath, 'This is not a valid log entry');

    const analyzer = new LogAnalyzer();

    const malformedHandler = jest.fn();

    analyzer.on('malformed', malformedHandler);

    await analyzer.analyzeFile(filePath);

    expect(malformedHandler).toHaveBeenCalledWith(
        'This is not a valid log entry'
    );
});

test('emits done with the summary after analyzing a file', async () => {
    const filePath = path.join(dir, 'sample.log');

    await fs.writeFile(
        filePath,
        '2026-11-30T10:00:00Z INFO GET /products 200 120ms'
    );

    const analyzer = new LogAnalyzer();

    const doneHandler = jest.fn();

    analyzer.on('done', doneHandler);

    const summary = await analyzer.analyzeFile(filePath);

    expect(doneHandler).toHaveBeenCalledWith(summary);
    expect(summary.totalEntries).toBe(1);
});

test('emits an entry event for a valid log line', async () => {
    const filePath = path.join(dir, 'sample.log');

    await fs.writeFile(
        filePath,
        '2026-11-30T10:00:00Z INFO GET /products 200 120ms'
    );

    const analyzer = new LogAnalyzer();

    const entryHandler = jest.fn();

    analyzer.on('entry', entryHandler);

    await analyzer.analyzeFile(filePath);

    expect(entryHandler).toHaveBeenCalledTimes(1);
    expect(entryHandler).toHaveBeenCalledWith({
        timestamp: '2026-11-30T10:00:00Z',
        level: 'INFO',
        method: 'GET',
        path: '/products',
        status: 200,
        durationMs: 120
    });
});

test('emits done exactly once', async () => {
    const filePath = path.join(dir, 'sample.log');

    await fs.writeFile(
        filePath,
        '2026-11-30T10:00:00Z INFO GET /products 200 120ms'
    );

    const analyzer = new LogAnalyzer();
    const doneHandler = jest.fn();

    analyzer.on('done', doneHandler);

    await analyzer.analyzeFile(filePath);

    expect(doneHandler).toHaveBeenCalledTimes(1);
});

test('rejects with ENOENT when the file does not exist', async () => {
    const filePath = path.join(dir, 'missing.log');

    const analyzer = new LogAnalyzer();

    await expect(
        analyzer.analyzeFile(filePath)
    ).rejects.toHaveProperty('code', 'ENOENT');
});

test('returns a zero summary for an empty file', async () => {
    const filePath = path.join(dir, 'empty.log');

    await fs.writeFile(filePath, '');

    const analyzer = new LogAnalyzer();

    const summary = await analyzer.analyzeFile(filePath);

    expect(summary.totalEntries).toBe(0);
    expect(summary.averageDuration).toBe(0);
    expect(summary.slowestDuration).toBe(0);
    expect(summary.topPaths).toEqual([]);
});