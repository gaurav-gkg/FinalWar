import { describe, it } from "node:test";
import assert from "node:assert";
import { sanitizeJsonString } from "../app/api/gemini/route";

describe("Wellness App Backend Helpers", () => {
  describe("Gemini JSON Sanitizer", () => {
    it("should successfully strip markdown ```json wrappers", () => {
      const input = "```json\n{\n  \"analysis\": {}\n}\n```";
      const expected = "{\n  \"analysis\": {}\n}";
      assert.strictEqual(sanitizeJsonString(input), expected);
    });

    it("should successfully strip plain ``` wrappers", () => {
      const input = "```\n{\n  \"analysis\": {}\n}\n```";
      const expected = "{\n  \"analysis\": {}\n}";
      assert.strictEqual(sanitizeJsonString(input), expected);
    });

    it("should leave already clean JSON strings untouched", () => {
      const input = "{\"analysis\": {}}";
      const expected = "{\"analysis\": {}}";
      assert.strictEqual(sanitizeJsonString(input), expected);
    });

    it("should trim trailing and leading spaces", () => {
      const input = "   {\n  \"analysis\": {}\n}  ";
      const expected = "{\n  \"analysis\": {}\n}";
      assert.strictEqual(sanitizeJsonString(input), expected);
    });
  });
});
