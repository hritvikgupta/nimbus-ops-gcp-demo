# nimbus-ops-gcp-demo

A tiny worker service with an **intentional bug**, used to test the Nimbus ops agent on
Google Cloud (Cloud Logging → root cause → PR), mirroring the AWS/CloudWatch test.

The worker processes jobs every 20s. Every 3rd job is enqueued without a `payload`, so
`computeStats()` throws:

```
TypeError: Cannot read properties of undefined (reading 'values')
```

Runs on a Compute Engine VM; the Google Cloud Ops Agent ships stdout/stderr to Cloud Logging.
