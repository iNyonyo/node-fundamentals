const { retry, withTimeout }  = require('../../day1/async');

beforeEach(() => jest.useFakeTimers());

afterEach(() => jest.useRealTimers());

test('retry succeeds on the third attempt', async () => {
    const fn = jest.fn()
        .mockRejectedValueOnce(new Error('fail 1'))
        .mockRejectedValueOnce(new Error('fail 2'))
        .mockResolvedValue('ok');

    const promise = retry(fn, { attempts: 3, delayMs: 1000 });

    await jest.advanceTimersByTimeAsync(2000);

    await expect(promise).resolves.toBe('ok');
    expect(fn).toHaveBeenCalledTimes(3);
});

test('retry throws the last error after all attempts fail', async () => {
    const fn = jest.fn()
        .mockRejectedValue(new Error('Something went wrong'));

    const promise = expect(
        retry(fn, { attempts: 3, delayMs: 1000 })
    ).rejects.toThrow('Something went wrong');

    await jest.advanceTimersByTimeAsync(2000);

    await promise;
    expect(fn).toHaveBeenCalledTimes(3);
});

test('retry does not wait after the final failure', async () => {
    const fn = jest.fn()
        .mockRejectedValue(new Error('Failed'));

    const promise = expect(
        retry(fn, { attempts: 3, delayMs: 1000 })
    ).rejects.toThrow('Failed');

    await jest.advanceTimersByTimeAsync(2000);

    await promise;

    expect(fn).toHaveBeenCalledTimes(3);
});

test('withTimeout rejects when a promise takes too long', async () => {
    const promise = withTimeout(
        new Promise(resolve => setTimeout(resolve, 5000)),
        1000
    );

    const expectation = expect(promise).rejects.toThrow('Timed out');

    await jest.advanceTimersByTimeAsync(1000);

    await expectation;
});

test('withTimeout resolves when a promise finishes quickly', async () => {
    const promise = withTimeout(
        new Promise(resolve => setTimeout(() => resolve('Success'), 500)),
        1000
    );

    await jest.advanceTimersByTimeAsync(500);

    await expect(promise).resolves.toBe('Success');
});