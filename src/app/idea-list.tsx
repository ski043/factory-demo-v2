"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { filterIdeas, type Idea, voteLabel } from "@/lib/ideas";
import { upvoteIdea } from "./actions";

export function IdeaList({ ideas }: { ideas: readonly Idea[] }) {
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const matches = filterIdeas(ideas, query);

  function updateQuery(value: string) {
    setQuery(value);
    const url = new URL(window.location.href);
    if (value) url.searchParams.set("q", value);
    else url.searchParams.delete("q");
    window.history.replaceState(null, "", url);
  }

  return (
    <>
      <input
        className="idea-search"
        type="search"
        aria-label="Search ideas"
        placeholder="Search ideas"
        value={query}
        onInput={(event) => updateQuery(event.currentTarget.value)}
      />
      {matches.length === 0 ? (
        <p role="status" className="muted">No ideas match "{query}"</p>
      ) : (
        <ul className="ideas">
          {matches.map((idea) => (
            <li key={idea.id} className="card idea">
              <form action={upvoteIdea}>
                <input type="hidden" name="id" value={idea.id} />
                <button type="submit" className="vote" aria-label={`Upvote ${idea.title}`}>▲</button>
              </form>
              <div className="body">
                <h3>{idea.title}</h3>
                {idea.description && <p>{idea.description}</p>}
                <p className="muted small">
                  {voteLabel(idea.votes)} · by {idea.author} · {new Date(idea.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" })}
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
