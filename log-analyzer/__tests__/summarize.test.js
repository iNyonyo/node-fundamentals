
const summarize = require('../src/summarize');

test('returns a zero summary for empty input', () => {
    const entries = [];

    const result = summarize(entries);

    expect(result).toEqual({
        totalEntries: 0,
        byLevel: {
            INFO: 0,
            WARN: 0,
            ERROR: 0
        },
        byStatus: {},
        averageDuration: 0,
        slowestDuration: 0,
        topPaths: []
    });
});

test('summarizes a single entry correctly', () => {
    const entries = [
        {
            level: 'INFO',
            status: 200,
            durationMs: 100,
            path: '/products'
        }
    ];

    const result = summarize(entries);

    expect(result).toEqual({
        totalEntries: 1,
        byLevel: {
            INFO: 1,
            WARN: 0,
            ERROR: 0
        },
        byStatus: {
            200: 1
        },
        averageDuration: 100,
        slowestDuration: 100,
        topPaths: [
            { path: '/products', count: 1 }
        ]
    });
});

test('counts entries by log level and status code', () => {
    const entries = [
        { level: 'INFO', status: 200, durationMs: 100, path: '/products' },
        { level: 'WARN', status: 404, durationMs: 200, path: '/orders' },
        { level: 'ERROR', status: 500, durationMs: 300, path: '/products' },
        { level: 'INFO', status: 200, durationMs: 150, path: '/users' }
    ];

    const result = summarize(entries);

    expect(result.byLevel).toEqual({
        INFO: 2,
        WARN: 1,
        ERROR: 1
    });

    expect(result.byStatus).toEqual({
        200: 2,
        404: 1,
        500: 1
    });

    expect(result.totalEntries).toBe(4);
    expect(result.averageDuration).toBe(187.5);
});

test('returns the slowest duration when multiple entries tie', () => {
    const entries = [
        { level: 'INFO', status: 200, durationMs: 500, path: '/products' },
        { level: 'WARN', status: 404, durationMs: 500, path: '/orders' },
        { level: 'ERROR', status: 500, durationMs: 100, path: '/users' }
    ];

    const result = summarize(entries);

    expect(result.slowestDuration).toBe(500);
});

test('sorts paths from most visited to least visited', () => {
    const entries = [
        { level: 'INFO', status: 200, durationMs: 100, path: '/products' },
        { level: 'INFO', status: 200, durationMs: 100, path: '/products' },
        { level: 'WARN', status: 404, durationMs: 100, path: '/orders' },
        { level: 'INFO', status: 200, durationMs: 100, path: '/users' },
        { level: 'ERROR', status: 500, durationMs: 100, path: '/products' },
        { level: 'INFO', status: 200, durationMs: 100, path: '/orders' }
    ];

    const result = summarize(entries);

    expect(result.topPaths).toEqual([
        { path: '/products', count: 3 },
        { path: '/orders', count: 2 },
        { path: '/users', count: 1 }
    ]);
});

test('returns only the five most visited paths', () => {
    const entries = [
        { level: 'INFO', status: 200, durationMs: 100, path: '/a' },
        { level: 'INFO', status: 200, durationMs: 100, path: '/b' },
        { level: 'INFO', status: 200, durationMs: 100, path: '/c' },
        { level: 'INFO', status: 200, durationMs: 100, path: '/d' },
        { level: 'INFO', status: 200, durationMs: 100, path: '/e' },
        { level: 'INFO', status: 200, durationMs: 100, path: '/f' }
    ];

    const result = summarize(entries);

    expect(result.topPaths).toHaveLength(5);
});
