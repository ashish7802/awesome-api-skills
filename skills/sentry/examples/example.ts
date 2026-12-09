import * as Sentry from "@sentry/node";

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV || "production",
  tracesSampleRate: 0.2,
});

export function reportHandledException(err: unknown, userId?: string): string {
  return Sentry.withScope((scope) => {
    if (userId) scope.setUser({ id: userId });
    scope.setTag("handled", "true");
    return Sentry.captureException(err);
  });
}
