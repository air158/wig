export async function trackEvent(
  event: string,
  data?: { wigId?: number; locale?: string }
) {
  try {
    await fetch("/api/analytics", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ event, ...data }),
    });
  } catch {
    // Silently fail - analytics should never break the app
  }
}
