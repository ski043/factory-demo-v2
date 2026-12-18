import { describe, expect, test } from "vitest";
import { IdeaStore, TITLE_MAX, validateIdea, voteLabel } from "./ideas";

describe("IdeaStore", () => {
  test("lists the most-voted idea first, and the newer one first on a tie", () => {
    const store = new IdeaStore([
      { id: "1", title: "Old", description: "", author: "A", votes: 2, createdAt: "2026-01-01T00:00:00.000Z" },
      { id: "2", title: "Top", description: "", author: "B", votes: 5, createdAt: "2026-01-02T00:00:00.000Z" },
      { id: "3", title: "New", description: "", author: "C", votes: 2, createdAt: "2026-01-03T00:00:00.000Z" },
    ]);
    expect(store.list().map((idea) => idea.title)).toEqual(["Top", "New", "Old"]);
  });

  test("a new idea starts at zero votes, trimmed, and an empty author is Anonymous", () => {
    const store = new IdeaStore([]);
    const idea = store.add({ title: "  Search  ", description: " Find ideas fast ", author: " " });
    expect(idea).toMatchObject({ id: "1", title: "Search", description: "Find ideas fast", author: "Anonymous", votes: 0 });
  });

  test("an upvote adds one vote, and an unknown id is refused", () => {
    const store = new IdeaStore([]);
    const idea = store.add({ title: "Search", description: "", author: "Mia" });
    expect(store.upvote(idea.id).votes).toBe(1);
    expect(() => store.upvote("missing")).toThrow("No idea with id missing");
  });
});

describe("validateIdea", () => {
  test("refuses an empty title and a title that is too long", () => {
    expect(validateIdea({ title: "  ", description: "", author: "" })).toBe("Give your idea a title.");
    expect(validateIdea({ title: "x".repeat(TITLE_MAX + 1), description: "", author: "" })).toContain("under");
    expect(validateIdea({ title: "Fine", description: "", author: "" })).toBeNull();
  });
});

describe("voteLabel", () => {
  test("counts votes", () => {
    expect(voteLabel(0)).toBe("0 votes");
    expect(voteLabel(1)).toBe("1 vote");
    expect(voteLabel(2)).toBe("2 votes");
    expect(voteLabel(12)).toBe("12 votes");
  });
});
