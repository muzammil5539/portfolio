import { describe, it, expect } from "vitest";
import { contributionUrl, issues, pullRequests } from "./contributions";

describe("contributions data", () => {
  it("lists each item once, in someone else's repository", () => {
    const all = [...pullRequests, ...issues];
    expect(new Set(all.map(contributionUrl)).size).toBe(all.length);
    all.forEach((c) => expect(c.repo).not.toMatch(/^muzammil5539\//i));
  });

  it("leads with merged pull requests", () => {
    const rank = { merged: 0, open: 1, closed: 2 };
    const ranks = pullRequests.map((c) => rank[c.state]);
    expect(ranks).toEqual([...ranks].sort());
  });
});
