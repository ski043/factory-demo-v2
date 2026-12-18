"use client";

import { useActionState } from "react";
import { addComment, type FormState } from "./actions";
import { COMMENT_MAX } from "@/lib/ideas";

const initial: FormState = { error: null };

export function CommentForm({ ideaId, ideaTitle }: { ideaId: string; ideaTitle: string }) {
  const [state, action, pending] = useActionState(addComment, initial);
  return (
    <form action={action} className="comment-form">
      <input type="hidden" name="ideaId" value={ideaId} />
      <textarea name="text" placeholder="Add a comment" aria-label={`Comment on ${ideaTitle}`} maxLength={COMMENT_MAX} rows={2} required />
      <div className="row">
        <input name="author" placeholder="Your name (optional)" aria-label="Your name" />
        <button type="submit" disabled={pending}>{pending ? "Posting…" : "Comment"}</button>
      </div>
      {state.error && <p className="error">{state.error}</p>}
    </form>
  );
}
