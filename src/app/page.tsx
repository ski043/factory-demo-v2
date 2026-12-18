import { store } from "@/lib/ideas";
import { IdeaList } from "./idea-list";
import { IdeaForm } from "./idea-form";

export const dynamic = "force-dynamic";

export default function Home() {
  const ideas = store.list();
  const comments = Object.fromEntries(ideas.map((idea) => [idea.id, store.commentsFor(idea.id)]));
  return (
    <main>
      <header>
        <h1>Ideas board</h1>
        <p className="muted">{ideas.length} ideas from the team. Vote for the ones you want next.</p>
      </header>
      <IdeaForm />
      <IdeaList ideas={ideas} comments={comments} />
    </main>
  );
}
