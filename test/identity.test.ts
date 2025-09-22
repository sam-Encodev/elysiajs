import { identity } from ".";
import { describe, expect, it } from "bun:test";

describe("Elysia", () => {
  it("returns a response", async () => {
    const { data } = await identity.api.identity.get({
      mobile: "",
      name: "",
    });
    expect(data).toBe("Hello Identity");
  });
});