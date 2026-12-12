export function friendlyTapLabel(messageType: string, body: string | null): string {
  if (messageType !== "interactive" && messageType !== "button") {
    return body || "";
  }

  if (body === null) {
    return "Tapped a button";
  }

  const knownLabels: Record<string, string> = {
    nudge_show_times: "Tapped: Show me times",
    nudge_not_now: "Tapped: Not now",
    nudge_stop: "Tapped: Stop messages",
    reminder_confirm: "Tapped: Confirm time",
    reminder_change: "Tapped: Change time",
    missing_talk_human: "Tapped: Talk to a human",
    enquiry_yes: "Tapped: Yes, continue",
    enquiry_not_now: "Tapped: Not now",
    first_touch_estimate: "Tapped: Get my estimate",
    first_touch_book: "Tapped: Book free survey",
    first_touch_stop: "Tapped: Stop messages",
    consent_yes: "Tapped: Yes, that's fine",
    consent_no: "Tapped: No thanks",
    talk_human: "Tapped: Talk to a Human",
    book_survey: "Tapped: Book a Survey",
    get_estimate: "Tapped: Get Quick Estimate",
    update_details: "Tapped: Update My Details",
    get_move_total: "Tapped: Get My Move Total",
  };

  return knownLabels[body] ?? `Tapped: ${body}`;
}

export function formatInteractiveMessage(
  messageType: string,
  body: string | null,
  direction: "inbound" | "outbound"
): string {
  if (messageType !== "interactive" && messageType !== "button") {
    return body || "";
  }

  if (direction === "inbound") {
    return friendlyTapLabel(messageType, body);
  }

  return body || "";
}
