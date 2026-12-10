import { test } from "node:test";
import assert from "node:assert/strict";
import { sendErrorMessage } from "./send-errors";

test("sendErrorMessage: window_closed code wins even with serverMessage", () => {
  assert.strictEqual(
    sendErrorMessage("window_closed", 409, "Some other message"),
    "The 24-hour WhatsApp window is closed, so a free-form message cannot be sent. Use the Outreach card to send an approved follow-up message instead."
  );
});

test("sendErrorMessage: serverMessage used for 409 without code", () => {
  assert.strictEqual(
    sendErrorMessage(undefined, 409, "Instagram reply window closed"),
    "Instagram reply window closed"
  );
});

test("sendErrorMessage: serverMessage used for 403", () => {
  assert.strictEqual(
    sendErrorMessage(undefined, 403, "Lead is closed"),
    "Lead is closed"
  );
});

test("sendErrorMessage: serverMessage used for 502", () => {
  assert.strictEqual(
    sendErrorMessage(undefined, 502, "Backend returned an error"),
    "Backend returned an error"
  );
});

test("sendErrorMessage: empty serverMessage is ignored", () => {
  assert.strictEqual(
    sendErrorMessage(undefined, 400, ""),
    "Could not send the message. Please try again."
  );
});

test("sendErrorMessage: whitespace serverMessage is ignored", () => {
  assert.strictEqual(
    sendErrorMessage(undefined, 400, "   "),
    "Could not send the message. Please try again."
  );
});

test("sendErrorMessage: 502 without serverMessage", () => {
  assert.strictEqual(
    sendErrorMessage(undefined, 502),
    "Could not reach the messaging service. Please try again in a moment."
  );
});

test("sendErrorMessage: generic fallback for 400 without message", () => {
  assert.strictEqual(
    sendErrorMessage(undefined, 400),
    "Could not send the message. Please try again."
  );
});

test("sendErrorMessage: generic fallback for 500 without message", () => {
  assert.strictEqual(
    sendErrorMessage(undefined, 500),
    "Could not send the message. Please try again."
  );
});

test("sendErrorMessage: undefined code with serverMessage", () => {
  assert.strictEqual(
    sendErrorMessage(undefined, 400, "Custom error message"),
    "Custom error message"
  );
});

test("sendErrorMessage: null serverMessage is ignored", () => {
  assert.strictEqual(
    sendErrorMessage(undefined, 400, null),
    "Could not send the message. Please try again."
  );
});

