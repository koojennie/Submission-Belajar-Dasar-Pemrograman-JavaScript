import { test } from "node:test";
import assert from "node:assert";
import sum from "./index.js";

test("should add correctly", () => {
  assert.equal(sum(1, 1), 2);
});

test("should return 0 if numA is a string", () => {
  assert.equal(sum("5", 4), 0);
});

test("should return 0 if numB is a string", () => {
  assert.equal(sum(10, "8"), 0);
});

test("should return 0 if numA is negative", () => {
  assert.equal(sum(-3, 5), 0);
});

test("should return 0 if numB is negative", () => {
  assert.equal(sum(7, -2), 0);
});

test("should return 0 if both numA and numB are negative", () => {
  assert.equal(sum(-4, -9), 0);
});