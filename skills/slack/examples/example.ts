export async function postSlackNotification(channel: string, text: string) {
  const token = process.env.SLACK_BOT_TOKEN;
  if (!token) throw new Error("Missing SLACK_BOT_TOKEN");

  const res = await fetch("https://slack.com/api/chat.postMessage", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json; charset=utf-8",
    },
    body: JSON.stringify({ channel, text }),
  });

  const payload = (await res.json()) as { ok: boolean; error?: string; ts?: string };
  if (!payload.ok) throw new Error(`Slack API error: ${payload.error}`);
  return payload;
}
