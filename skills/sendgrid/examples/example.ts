import sgMail from "@sendgrid/mail";

sgMail.setApiKey(process.env.SENDGRID_API_KEY!);

export async function sendTransactionalEmail(to: string, subject: string, html: string) {
  if (!process.env.SENDGRID_API_KEY) {
    throw new Error("Missing SENDGRID_API_KEY");
  }
  const [response] = await sgMail.send({
    to,
    from: process.env.SENDGRID_FROM_EMAIL || "noreply@example.com",
    subject,
    html,
  });
  return { statusCode: response.statusCode };
}
