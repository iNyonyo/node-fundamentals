function parseLine(line) {
    const parts = line.split(' ');

    if (parts.length !== 6 ){
        return null;
    } else {
        const timestamp = parts[0];

        const level = parts[1];

        const method = parts[2];

        const path = parts[3];

        const status = Number(parts[4]);

        if (Number.isNaN(status)) {
            return null;
        }

        const durationMs = Number(parts[5].replace('ms', ''));

        if (Number.isNaN(durationMs)) {
            return null;
        }

        return {
            timestamp,
            level,
            method,
            path,
            status,
            durationMs
        };
    }
}

module.exports = parseLine;