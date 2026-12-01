const parseLine = require('../src/parseLine');

test('Testing valid log line', () => {
    const line = '2026-11-28T10:00:00.000Z INFO GET /products 200 150ms';

    const result = parseLine(line);

    const object = {
            timestamp: '2026-11-28T10:00:00.000Z',
            level: 'INFO',
            method: 'GET',
            path: '/products',
            status: 200,
            durationMs: 150
        };

    expect(result).toEqual(object);
});

test('Testing invalid log line', () => {
    const line = '2026-11-28 INFO GET /products';

    const result = parseLine(line);

    expect(result).toBeNull();
});

test('Rejects unknown log level', () => {
    const line = '2026-11-28T10:00:00.000Z DEBUG GET /products 200 150ms';

    const result = parseLine(line);

    expect(result).toBeNull();
});

test('Testing WARN level', () => {
    const line = '2026-11-28T10:00:00.000Z WARN POST /orders 201 250ms';

    const result = parseLine(line);

    expect(result).toEqual({
        timestamp: '2026-11-28T10:00:00.000Z',
        level: 'WARN',
        method: 'POST',
        path: '/orders',
        status: 201,
        durationMs: 250
    });
});

test('Testing ERROR level', () => {
    const line = '2026-11-28T10:00:00.000Z ERROR POST /orders 201 250ms';

    const result = parseLine(line);

    expect(result).toEqual({
        timestamp: '2026-11-28T10:00:00.000Z',
        level: 'ERROR',
        method: 'POST',
        path: '/orders',
        status: 201,
        durationMs: 250
    });
});

test('Testing extra spaces', () => {
    const line = '2026-11-28T10:00:00.000Z  INFO  GET  /products  200  150ms';
    const result = parseLine(line);

    expect(result).toEqual({
        timestamp: '2026-11-28T10:00:00.000Z',
        level: 'INFO',
        method: 'GET',
        path: '/products',
        status: 200,
        durationMs: 150
    });
});

test('Handles Windows line endings', () => {
    const line = '2026-11-28T10:00:00.000Z INFO GET /products 200 150ms\r\n';

    const result = parseLine(line);

    expect(result).toEqual({
        timestamp: '2026-11-28T10:00:00.000Z',
        level: 'INFO',
        method: 'GET',
        path: '/products',
        status: 200,
        durationMs: 150
    });
});

test('Rejects invalid status values', () => {
    const line = '2026-11-28T10:00:00.000Z INFO GET /products abc 150ms';

    const result = parseLine(line);

    expect(result).toBeNull();
});