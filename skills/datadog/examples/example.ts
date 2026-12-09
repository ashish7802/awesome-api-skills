import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration();
const metricsApi = new v2.MetricsApi(configuration);

export async function submitLatencyMetric(metricName: string, valueMs: number, env: string) {
  const nowSec = Math.floor(Date.now() / 1000);
  return metricsApi.submitMetrics({
    body: {
      series: [
        {
          metric: metricName,
          type: 3,
          points: [{ timestamp: nowSec, value: valueMs }],
          tags: [`env:${env}`],
        },
      ],
    },
  });
}
