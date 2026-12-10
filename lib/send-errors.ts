export function sendErrorMessage(code: string | undefined, status: number, serverMessage?: string | null): string {
  if (code === "window_closed") {
    return "The 24-hour WhatsApp window is closed, so a free-form message cannot be sent. Use the Outreach card to send an approved follow-up message instead.";
  }
  
  const trimmedMessage = serverMessage?.trim();
  if (trimmedMessage && trimmedMessage !== "") {
    return trimmedMessage;
  }
  
  if (status === 502) {
    return "Could not reach the messaging service. Please try again in a moment.";
  }
  
  return "Could not send the message. Please try again.";
}
