const { spawn } = require('child_process');

const child = spawn('node', ['-v']);

child.stdout.on('data', (data) => {
    console.log(data.toString());
});

child.stderr.on('data', (data) => {
    console.error(data.toString());
});

child.on('error', (error) => {
    console.error('Failed to start process:', error.message);
});

child.on('close', (code) => {
    console.log(`Child process exited with code ${code}`);
});