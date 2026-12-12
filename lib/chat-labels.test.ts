import { test } from "node:test";
import assert from "node:assert/strict";
import { friendlyTapLabel, formatInteractiveMessage } from "./chat-labels";

test("friendlyTapLabel text message returns body", () => {
  assert.strictEqual(friendlyTapLabel("text", "Hello world"), "Hello world");
});

test("friendlyTapLabel interactive null body", () => {
  assert.strictEqual(friendlyTapLabel("interactive", null), "Tapped a button");
});

test("friendlyTapLabel button null body", () => {
  assert.strictEqual(friendlyTapLabel("button", null), "Tapped a button");
});

test("friendlyTapLabel nudge_show_times", () => {
  assert.strictEqual(friendlyTapLabel("interactive", "nudge_show_times"), "Tapped: Show me times");
});

test("friendlyTapLabel nudge_not_now", () => {
  assert.strictEqual(friendlyTapLabel("button", "nudge_not_now"), "Tapped: Not now");
});

test("friendlyTapLabel nudge_stop", () => {
  assert.strictEqual(friendlyTapLabel("interactive", "nudge_stop"), "Tapped: Stop messages");
});

test("friendlyTapLabel reminder_confirm", () => {
  assert.strictEqual(friendlyTapLabel("button", "reminder_confirm"), "Tapped: Confirm time");
});

test("friendlyTapLabel reminder_change", () => {
  assert.strictEqual(friendlyTapLabel("interactive", "reminder_change"), "Tapped: Change time");
});

test("friendlyTapLabel missing_talk_human", () => {
  assert.strictEqual(friendlyTapLabel("button", "missing_talk_human"), "Tapped: Talk to a human");
});

test("friendlyTapLabel enquiry_yes", () => {
  assert.strictEqual(friendlyTapLabel("interactive", "enquiry_yes"), "Tapped: Yes, continue");
});

test("friendlyTapLabel enquiry_not_now", () => {
  assert.strictEqual(friendlyTapLabel("button", "enquiry_not_now"), "Tapped: Not now");
});

test("friendlyTapLabel first_touch_estimate", () => {
  assert.strictEqual(friendlyTapLabel("interactive", "first_touch_estimate"), "Tapped: Get my estimate");
});

test("friendlyTapLabel first_touch_book", () => {
  assert.strictEqual(friendlyTapLabel("button", "first_touch_book"), "Tapped: Book free survey");
});

test("friendlyTapLabel first_touch_stop", () => {
  assert.strictEqual(friendlyTapLabel("interactive", "first_touch_stop"), "Tapped: Stop messages");
});

test("friendlyTapLabel consent_yes", () => {
  assert.strictEqual(friendlyTapLabel("button", "consent_yes"), "Tapped: Yes, that's fine");
});

test("friendlyTapLabel consent_no", () => {
  assert.strictEqual(friendlyTapLabel("interactive", "consent_no"), "Tapped: No thanks");
});

test("friendlyTapLabel talk_human", () => {
  assert.strictEqual(friendlyTapLabel("button", "talk_human"), "Tapped: Talk to a Human");
});

test("friendlyTapLabel book_survey", () => {
  assert.strictEqual(friendlyTapLabel("interactive", "book_survey"), "Tapped: Book a Survey");
});

test("friendlyTapLabel get_estimate", () => {
  assert.strictEqual(friendlyTapLabel("button", "get_estimate"), "Tapped: Get Quick Estimate");
});

test("friendlyTapLabel update_details", () => {
  assert.strictEqual(friendlyTapLabel("interactive", "update_details"), "Tapped: Update My Details");
});

test("friendlyTapLabel get_move_total", () => {
  assert.strictEqual(friendlyTapLabel("button", "get_move_total"), "Tapped: Get My Move Total");
});

test("friendlyTapLabel unknown id", () => {
  assert.strictEqual(friendlyTapLabel("interactive", "unknown_action"), "Tapped: unknown_action");
});

test("friendlyTapLabel unknown payload", () => {
  assert.strictEqual(friendlyTapLabel("button", "some_custom_id"), "Tapped: some_custom_id");
});

test("formatInteractiveMessage: inbound interactive shows tap label", () => {
  assert.strictEqual(
    formatInteractiveMessage("interactive", "consent_yes", "inbound"),
    "Tapped: Yes, that's fine"
  );
});

test("formatInteractiveMessage: outbound interactive shows body text", () => {
  assert.strictEqual(
    formatInteractiveMessage("interactive", "Do you want to continue?", "outbound"),
    "Do you want to continue?"
  );
});

test("formatInteractiveMessage: inbound button shows tap label", () => {
  assert.strictEqual(
    formatInteractiveMessage("button", "nudge_not_now", "inbound"),
    "Tapped: Not now"
  );
});

test("formatInteractiveMessage: outbound button shows body text", () => {
  assert.strictEqual(
    formatInteractiveMessage("button", "consent_question", "outbound"),
    "consent_question"
  );
});

test("formatInteractiveMessage: outbound with null body returns empty string", () => {
  assert.strictEqual(
    formatInteractiveMessage("button", null, "outbound"),
    ""
  );
});

test("formatInteractiveMessage: text message returns body regardless of direction", () => {
  assert.strictEqual(
    formatInteractiveMessage("text", "Hello", "inbound"),
    "Hello"
  );
  assert.strictEqual(
    formatInteractiveMessage("text", "Hello", "outbound"),
    "Hello"
  );
});

test("formatInteractiveMessage: inbound interactive shows tap label", () => {
  assert.strictEqual(
    formatInteractiveMessage("interactive", "consent_yes", "inbound"),
    "Tapped: Yes, that's fine"
  );
});

test("formatInteractiveMessage: outbound interactive shows body text", () => {
  assert.strictEqual(
    formatInteractiveMessage("interactive", "Do you want to continue?", "outbound"),
    "Do you want to continue?"
  );
});

test("formatInteractiveMessage: inbound button shows tap label", () => {
  assert.strictEqual(
    formatInteractiveMessage("button", "nudge_not_now", "inbound"),
    "Tapped: Not now"
  );
});

test("formatInteractiveMessage: outbound button shows body text", () => {
  assert.strictEqual(
    formatInteractiveMessage("button", "consent_question", "outbound"),
    "consent_question"
  );
});

test("formatInteractiveMessage: outbound with null body returns empty string", () => {
  assert.strictEqual(
    formatInteractiveMessage("button", null, "outbound"),
    ""
  );
});

test("formatInteractiveMessage: text message returns body regardless of direction", () => {
  assert.strictEqual(
    formatInteractiveMessage("text", "Hello", "inbound"),
    "Hello"
  );
  assert.strictEqual(
    formatInteractiveMessage("text", "Hello", "outbound"),
    "Hello"
  );
});
