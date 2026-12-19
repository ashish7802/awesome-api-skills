/**
 * Health Vietnam MCP & OpenAPI zero-auth integration example.
 */

const MCP_ENDPOINT = 'https://healthvietnam.com/mcp';

interface JsonRpcResponse<T> {
  jsonrpc: string;
  id: number;
  result?: T;
  error?: { code: number; message: string };
}

export async function listHealthVietnamTools(): Promise<string[]> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10_000);

  try {
    const response = await fetch(MCP_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json, text/event-stream',
      },
      body: JSON.stringify({
        jsonrpc: '2.0',
        id: 1,
        method: 'tools/list',
        params: {},
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`MCP HTTP error: ${response.status}`);
    }

    const payload = (await response.json()) as JsonRpcResponse<{
      tools: Array<{ name: string }>;
    }>;

    if (payload.error) {
      throw new Error(`MCP JSON-RPC error ${payload.error.code}: ${payload.error.message}`);
    }

    return (payload.result?.tools ?? []).map((tool) => tool.name);
  } finally {
    clearTimeout(timeout);
  }
}

export async function calculateAsianBmi(weightKg: number, heightCm: number): Promise<unknown> {
  const response = await fetch(MCP_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      jsonrpc: '2.0',
      id: 2,
      method: 'tools/call',
      params: {
        name: 'calculate_health_metric',
        arguments: {
          tool: 'bmi',
          weight_kg: weightKg,
          height_cm: heightCm,
        },
      },
    }),
  });

  if (!response.ok) {
    throw new Error(`Tool call failed with status ${response.status}`);
  }

  return response.json();
}
