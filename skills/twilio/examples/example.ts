import twilio from "twilio";

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID!,
  process.env.TWILIO_AUTH_TOKEN!
);

export async function sendVerificationSms(to: string, code: string) {
  const message = await client.messages.create({
    to,
    from: process.env.TWILIO_FROM_NUMBER!,
    body: `Your verification code is ${code}. It expires in 10 minutes.`,
  });
  return { sid: message.sid, status: message.status };
}
