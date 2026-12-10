import { test } from "node:test";
import assert from "node:assert/strict";
import { scopeLabel, sourceLabel, statusLabel, statusTone } from "./consent-labels";

test("scopeLabel follow_up", () => {
  assert.strictEqual(scopeLabel("follow_up"), "Follow-ups");
});

test("scopeLabel booking_updates", () => {
  assert.strictEqual(scopeLabel("booking_updates"), "Survey reminders");
});

test("scopeLabel unknown", () => {
  assert.strictEqual(scopeLabel("unknown_scope"), "unknown_scope");
});

test("sourceLabel staff_recorded", () => {
  assert.strictEqual(sourceLabel("staff_recorded"), "Recorded by staff");
});

test("sourceLabel template_reply", () => {
  assert.strictEqual(sourceLabel("template_reply"), "Customer tapped Yes on a follow-up");
});

test("sourceLabel customer_stop", () => {
  assert.strictEqual(sourceLabel("customer_stop"), "Customer sent STOP");
});

test("sourceLabel survey_booking", () => {
  assert.strictEqual(sourceLabel("survey_booking"), "Customer confirmed a survey slot");
});

test("sourceLabel aggregator_enquiry", () => {
  assert.strictEqual(sourceLabel("aggregator_enquiry"), "Customer submitted an enquiry");
});

test("sourceLabel inthread_ask", () => {
  assert.strictEqual(sourceLabel("inthread_ask"), "Customer answered the follow-up question in chat");
});

test("sourceLabel unknown", () => {
  assert.strictEqual(sourceLabel("unknown_source"), "unknown_source");
});

test("statusLabel granted", () => {
  assert.strictEqual(statusLabel("granted"), "Granted");
});

test("statusLabel withdrawn", () => {
  assert.strictEqual(statusLabel("withdrawn"), "Withdrawn");
});

test("statusLabel requested", () => {
  assert.strictEqual(statusLabel("requested"), "Asked, no answer yet");
});

test("statusTone granted", () => {
  assert.strictEqual(statusTone("granted"), "good");
});

test("statusTone withdrawn", () => {
  assert.strictEqual(statusTone("withdrawn"), "bad");
});

test("statusTone requested", () => {
  assert.strictEqual(statusTone("requested"), "neutral");
});
