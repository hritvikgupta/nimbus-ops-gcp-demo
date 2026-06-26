'use strict';

const http = require('http');

// Compute summary stats for a job's payload.
// BUG: this assumes every job carries a `payload`. Jobs enqueued without one
// (see processNextJob) hit `job.payload.values` and throw a TypeError.
function computeStats(job) {
  const values = job.payload.values;
  const total = values.reduce((a, b) => a + b, 0);
  return { id: job.id, count: values.length, total, avg: total / values.length };
}

let seq = 0;
function processNextJob() {
  seq += 1;
  // Simulate a work queue: every 3rd job arrives without a payload.
  const job = seq % 3 === 0 ? { id: seq } : { id: seq, payload: { values: [1, 2, 3, seq] } };
  try {
    const stats = computeStats(job);
    console.log(`[worker] job ${job.id} ok -> ${JSON.stringify(stats)}`);
  } catch (err) {
    console.error(`[worker] job ${job.id} FAILED: ${err.stack}`);
  }
}

setInterval(processNextJob, 20000);
processNextJob();

http
  .createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('nimbus-ops-gcp-demo: worker running\n');
  })
  .listen(3000, () => console.log('[http] listening on :3000'));
