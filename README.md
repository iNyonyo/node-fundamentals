# node-fundamentals

A hands-on Node.js learning repository.

## Overview

This repository contains practical exercises and projects completed while learning Node.js fundamentals. It covers modules, file systems, asynchronous programming, streams, buffers, events, HTTP servers, worker threads, child processes, and automated testing.

The goal is to understand how Node.js works through hands-on coding exercises and small projects.

## Project Structure

```text
node-fundamentals/
├── day1/
│   ├── esm/
│   ├── files/
│   ├── modules/
│   └── exercises...
├── day2/
│   ├── 14-workers/
│   │   ├── child-process.js
│   │   ├── fib-worker.js
│   │   └── server.js
│   ├── 11-streams.js
│   ├── 12-events.js
│   ├── 13-http.js
│   └── 15-shutdown.js
├── log-analyzer/
│   ├── __tests__/
│   ├── data/
│   ├── src/
│   ├── generate-log.js
│   └── index.js
├── notes/
├── package.json
├── package-lock.json
└── README.md
```

- `day1/` – Exercises covering Node.js runtime, modules, asynchronous programming, errors, file systems, buffers, and related fundamentals.
- `day2/` – Exercises covering streams, events, HTTP servers, worker threads, child processes, and graceful shutdown.
- `log-analyzer/` – A log analysis project using streams, event-driven programming, an HTTP server, and automated tests.
- `notes/` – Learning notes and reflections.

## Running the Exercises

Make sure Node.js is installed before running the exercises.

Run commands from the project root directory.

### Day 1

To run a Day 1 exercise:

```bash
node day1/runtime.js
```

For exercises in subdirectories:

```bash
node day1/modules/main.js
node day1/esm/main.mjs
```

Replace the filename with the exercise you want to run.

### Day 2

Run individual exercises using Node.js:

```bash
node day2/11-streams.js
node day2/12-events.js
node day2/13-http.js
node day2/15-shutdown.js
```

### Worker Threads

Start the worker-thread server:

```bash
node day2/14-workers/server.js
```

Run the child process example separately:

```bash
node day2/14-workers/child-process.js
```

The worker server runs on port `3000` by default. You can configure a different port using the `PORT` environment variable.

## Log Analyzer

The Log Analyzer is a Node.js project that processes log files using streams and generates summary statistics.

### Command-Line Interface (CLI)

Run the analyzer with a log file:

```bash
node log-analyzer/src/cli.js log-analyzer/data/sample.log
```

The CLI prints the analysis summary in JSON format.

You can also analyze the larger log file:

```bash
node log-analyzer/src/cli.js log-analyzer/data/large.log
```

### HTTP Server

Start the Log Analyzer server:

```bash
node log-analyzer/index.js
```

The server runs on port `5000` by default. You can configure another port using the `PORT` environment variable.

Available endpoints:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/stats` | Returns the latest analysis summary |
| POST | `/analyze` | Analyzes a log file |

To analyze a file, send a JSON request body:

```json
{
  "file": "log-analyzer/data/sample.log"
}
```

The server supports graceful shutdown when it receives `SIGINT` or `SIGTERM`.

## Running Tests

This project uses Jest for automated testing.

Install dependencies:

```bash
npm install
```

Run all tests:

```bash
npm test
```

Run tests in watch mode:

```bash
npm run test:watch
```

Generate a test coverage report:

```bash
npm run test:coverage
```

The coverage report is generated in the `coverage/` directory. Open `coverage/lcov-report/index.html` in a browser to view the detailed report.