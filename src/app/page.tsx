import { store, voteLabel } from "@/lib/ideas";
import { upvoteIdea } from "./actions";
import { IdeaForm } from "./idea-form";

export const dynamic = "force-dynamic";

export default function Home() {
  const ideas = store.list();
  return (
    <main>
      <header>
        <h1>Ideas board</h1>
        <p className="muted">{ideas.length} ideas from the team. Vote for the ones you want next.</p>
      </header>
      <IdeaForm />
      <ul className="ideas">
        {ideas.map((idea) => (
          <li key={idea.id} className="card idea">
            <form action={upvoteIdea}>
              <input type="hidden" name="id" value={idea.id} />
              <button type="submit" className="vote" aria-label={`Upvote ${idea.title}`}>▲</button>
            </form>
            <div className="body">
              <h3>{idea.title}</h3>
              {idea.description && <p>{idea.description}</p>}
              <p className="muted small">
                {voteLabel(idea.votes)} · by {idea.author} · {new Date(idea.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
