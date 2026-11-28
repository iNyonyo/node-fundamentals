function summarize(entries) {
    const totalEntries = entries.length;

    const infoCount = entries.filter(entry => entry.level === 'INFO').length;

    const warnCount = entries.filter(entry => entry.level === 'WARN').length;

    const errorCount = entries.filter(entry => entry.level === 'ERROR').length;

    const byStatus = entries.reduce((acc, currentValue) => {
        if (acc[currentValue.status]) {
            acc[currentValue.status] += 1;
        } else {
            acc[currentValue.status] = 1;
        }

        return acc;
    }, {});

    const byLevel = {
        INFO: infoCount,
        WARN: warnCount,
        ERROR: errorCount
    };

    const totalDuration = entries.reduce((acc, currentValue) => {
        acc += currentValue.durationMs;

        return acc;
    }, 0);

    const averageDuration = totalEntries > 0 ? totalDuration / totalEntries : 0;

    const slowestDuration = entries.reduce((acc, currentValue) => {
        return Math.max(acc, currentValue.durationMs);
    }, 0);

    const pathCounts = entries.reduce((acc, currentValue) => {
        if (acc[currentValue.path]) {
            acc[currentValue.path] += 1;
        } else {
            acc[currentValue.path] = 1;
        }

        return acc;
    }, {})

    const topPaths = Object.entries(pathCounts).sort((a, b) => b[1] - a[1]).slice(0, 5).map(
        item => ({
            path: item[0],
            count: item[1]
        })
    );

    return {
        totalEntries,
        byLevel,
        byStatus,
        averageDuration,
        slowestDuration,
        topPaths
    };
}

module.exports = summarize;