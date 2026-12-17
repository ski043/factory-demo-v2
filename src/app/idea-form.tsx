"use client";

import { useActionState } from "react";
import { addIdea, type AddIdeaState } from "./actions";
import { DESCRIPTION_MAX, TITLE_MAX } from "@/lib/ideas";

const initial: AddIdeaState = { error: null };

export function IdeaForm() {
  const [state, action, pending] = useActionState(addIdea, initial);
  return (
    <form action={action} className="card form">
      <h2>Share an idea</h2>
      <input name="title" placeholder="Title" maxLength={TITLE_MAX} required />
      <textarea name="description" placeholder="What should we build, and why?" maxLength={DESCRIPTION_MAX} rows={3} />
      <input name="author" placeholder="Your name (optional)" />
      {state.error && <p className="error">{state.error}</p>}
      <button type="submit" disabled={pending}>{pending ? "Posting…" : "Post idea"}</button>
    </form>
  );
}
