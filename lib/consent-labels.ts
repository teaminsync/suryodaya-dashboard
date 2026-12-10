export function scopeLabel(scope: string): string {
  if (scope === "follow_up") return "Follow-ups";
  if (scope === "booking_updates") return "Survey reminders";
  return scope;
}

export function sourceLabel(source: string): string {
  if (source === "staff_recorded") return "Recorded by staff";
  if (source === "template_reply") return "Customer tapped Yes on a follow-up";
  if (source === "customer_stop") return "Customer sent STOP";
  if (source === "survey_booking") return "Customer confirmed a survey slot";
  if (source === "aggregator_enquiry") return "Customer submitted an enquiry";
  if (source === "inthread_ask") return "Customer answered the follow-up question in chat";
  return source;
}

export function statusLabel(status: "granted" | "withdrawn" | "requested"): string {
  if (status === "granted") return "Granted";
  if (status === "withdrawn") return "Withdrawn";
  if (status === "requested") return "Asked, no answer yet";
  return status;
}

export type StatusTone = "good" | "bad" | "neutral";

export function statusTone(status: "granted" | "withdrawn" | "requested"): StatusTone {
  if (status === "granted") return "good";
  if (status === "withdrawn") return "bad";
  if (status === "requested") return "neutral";
  return "neutral";
}
