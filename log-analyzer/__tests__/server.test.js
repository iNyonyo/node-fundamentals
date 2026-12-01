const request = require('supertest');
const { createServer } = require('../src/server');

test('GET /stats returns the current summary', async () => {
    const fakeAnalyzer = {
        latestSummary: { total: 3 }
    };

    const res = await request(createServer(fakeAnalyzer)).get('/stats');

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ total: 3 });
});

test('unknown route returns 404', async () => {
    const fakeAnalyzer = {
        latestSummary: { total: 3 }
    };

    const res = await request(createServer(fakeAnalyzer)).get('/unknown');

    expect(res.status).toBe(404);
    expect(res.body).toEqual({ error: 'Route not found' });
});

test('POST /analyze returns 400 for invalid JSON', async () => {
    const fakeAnalyzer = {
        analyzeFile: jest.fn()
    };

    const res = await request(createServer(fakeAnalyzer))
        .post('/analyze')
        .set('Content-Type', 'application/json')
        .send('{ invalid json }');

    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: 'Invalid JSON' });
    expect(fakeAnalyzer.analyzeFile).not.toHaveBeenCalled();
});

test('POST /analyze returns 400 when file path is missing', async () => {
    const fakeAnalyzer = {
        analyzeFile: jest.fn()
    };

    const res = await request(createServer(fakeAnalyzer))
        .post('/analyze')
        .send({});

    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: 'File path is required' });
    expect(fakeAnalyzer.analyzeFile).not.toHaveBeenCalled();
});

test('POST /analyze returns 404 when file does not exist', async () => {
    const fakeAnalyzer = {
        analyzeFile: jest.fn().mockRejectedValue(
            Object.assign(new Error('File not found'), { code: 'ENOENT' })
        )
    };

    const res = await request(createServer(fakeAnalyzer))
        .post('/analyze')
        .send({ file: 'missing.log' });

    expect(res.status).toBe(404);
    expect(res.body).toEqual({ error: 'File not found' });
});

test('POST /analyze returns 500 when analyzer throws an unexpected error', async () => {
    const fakeAnalyzer = {
        analyzeFile: jest.fn().mockRejectedValue(
            new Error('Something went wrong')
        )
    };

    const res = await request(createServer(fakeAnalyzer))
        .post('/analyze')
        .send({ file: 'sample.log' });

    expect(res.status).toBe(500);
    expect(res.body).toEqual({ error: 'Something went wrong' });
});