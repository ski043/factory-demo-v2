import { describe, expect, test } from "vitest";
import { COMMENT_MAX, filterIdeas, IdeaStore, TITLE_MAX, validateComment, validateIdea, voteLabel } from "./ideas";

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

describe("filterIdeas", () => {
  const store = new IdeaStore([]);
  const first = store.add({ title: "Dark mode", description: "", author: "Mia" });
  const second = store.add({ title: "Themes", description: "Add a DARK palette", author: "Leo" });
  const third = store.add({ title: "Export", description: "Save as CSV", author: "Dark" });
  const ideas = [first, second, third];

  test("matches partial titles and descriptions case-insensitively in list order", () => {
    expect(filterIdeas(ideas, "aRk")).toEqual([first, second]);
  });

  test("returns the full list for an empty query", () => {
    expect(filterIdeas(ideas, "")).toEqual(ideas);
  });

  test("returns no matches for an author alone", () => {
    expect(filterIdeas(ideas, "Mia")).toEqual([]);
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

describe("comments", () => {
  test("a comment is trimmed, an empty author is Anonymous, and comments list oldest first per idea", () => {
    const store = new IdeaStore([]);
    const search = store.add({ title: "Search", description: "", author: "Mia" });
    const csv = store.add({ title: "CSV", description: "", author: "Leon" });
    store.addComment(search.id, { text: "  Yes please  ", author: " " }, new Date("2026-12-01T00:00:00.000Z"));
    store.addComment(csv.id, { text: "Meh", author: "Sara" });
    store.addComment(search.id, { text: "With filters", author: "Jonas" }, new Date("2026-12-02T00:00:00.000Z"));
    expect(store.commentsFor(search.id).map(({ text, author }) => ({ text, author }))).toEqual([
      { text: "Yes please", author: "Anonymous" },
      { text: "With filters", author: "Jonas" },
    ]);
    expect(store.commentsFor(csv.id)).toHaveLength(1);
  });

  test("a comment on an unknown idea or an invalid comment is refused", () => {
    const store = new IdeaStore([]);
    const idea = store.add({ title: "Search", description: "", author: "Mia" });
    expect(() => store.addComment("missing", { text: "Hi", author: "" })).toThrow("No idea with id missing");
    expect(() => store.addComment(idea.id, { text: "   ", author: "" })).toThrow("Write a comment first.");
    expect(store.commentsFor(idea.id)).toEqual([]);
  });

  test("comments stay out of the idea list", () => {
    const store = new IdeaStore([]);
    const idea = store.add({ title: "Search", description: "", author: "Mia" });
    store.addComment(idea.id, { text: "Hi", author: "" });
    expect(Object.keys(store.list()[0]).sort()).toEqual(["author", "createdAt", "description", "id", "title", "votes"]);
  });
});

describe("validateComment", () => {
  test("refuses an empty comment and one over the limit", () => {
    expect(validateComment({ text: " ", author: "" })).toBe("Write a comment first.");
    expect(validateComment({ text: "x".repeat(COMMENT_MAX + 1), author: "" })).toContain("under");
    expect(validateComment({ text: "x".repeat(COMMENT_MAX), author: "" })).toBeNull();
  });
});
