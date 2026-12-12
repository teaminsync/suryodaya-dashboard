import { test } from "node:test";
import assert from "node:assert/strict";
import { scopeLabel, sourceLabel, statusLabel, statusTone, reminderConsentState, followUpConsentState } from "./consent-labels";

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

test("reminderConsentState: empty history returns unknown", () => {
  assert.strictEqual(reminderConsentState([]), "unknown");
});

test("reminderConsentState: requested only returns unknown", () => {
  const history = [
    { status: "requested" as const, scope: "follow_up" as const },
  ];
  assert.strictEqual(reminderConsentState(history), "unknown");
});

test("reminderConsentState: granted returns allowed", () => {
  const history = [
    { status: "granted" as const, scope: "follow_up" as const },
  ];
  assert.strictEqual(reminderConsentState(history), "allowed");
});

test("reminderConsentState: granted then withdrawn returns granted (newest first)", () => {
  const history = [
    { status: "granted" as const, scope: "follow_up" as const },
    { status: "withdrawn" as const, scope: "follow_up" as const },
  ];
  assert.strictEqual(reminderConsentState(history), "allowed");
});

test("reminderConsentState: withdrawn then later booking_updates grant returns allowed", () => {
  const history = [
    { status: "granted" as const, scope: "booking_updates" as const },
    { status: "withdrawn" as const, scope: "follow_up" as const },
  ];
  assert.strictEqual(reminderConsentState(history), "allowed");
});

test("reminderConsentState: withdrawn returns stopped", () => {
  const history = [
    { status: "withdrawn" as const, scope: "follow_up" as const },
  ];
  assert.strictEqual(reminderConsentState(history), "stopped");
});

test("followUpConsentState: empty history returns unknown", () => {
  assert.strictEqual(followUpConsentState([]), "unknown");
});

test("followUpConsentState: requested only returns unknown", () => {
  const history = [
    { status: "requested" as const, scope: "follow_up" as const },
  ];
  assert.strictEqual(followUpConsentState(history), "unknown");
});

test("followUpConsentState: follow_up granted returns allowed", () => {
  const history = [
    { status: "granted" as const, scope: "follow_up" as const },
  ];
  assert.strictEqual(followUpConsentState(history), "allowed");
});

test("followUpConsentState: follow_up granted then withdrawn returns granted (newest first)", () => {
  const history = [
    { status: "granted" as const, scope: "follow_up" as const },
    { status: "withdrawn" as const, scope: "follow_up" as const },
  ];
  assert.strictEqual(followUpConsentState(history), "allowed");
});

test("followUpConsentState: withdrawn then later booking_updates grant returns stopped", () => {
  const history = [
    { status: "granted" as const, scope: "booking_updates" as const },
    { status: "withdrawn" as const, scope: "follow_up" as const },
  ];
  assert.strictEqual(followUpConsentState(history), "stopped");
});

test("followUpConsentState: follow_up withdrawn returns stopped", () => {
  const history = [
    { status: "withdrawn" as const, scope: "follow_up" as const },
  ];
  assert.strictEqual(followUpConsentState(history), "stopped");
});

test("followUpConsentState: only booking_updates granted returns unknown", () => {
  const history = [
    { status: "granted" as const, scope: "booking_updates" as const },
  ];
  assert.strictEqual(followUpConsentState(history), "unknown");
});
