"use server";

import { revalidatePath } from "next/cache";
import { store, validateComment, validateIdea } from "@/lib/ideas";

export type FormState = { error: string | null };

export async function addIdea(_state: FormState, form: FormData): Promise<FormState> {
  const input = {
    title: String(form.get("title") ?? ""),
    description: String(form.get("description") ?? ""),
    author: String(form.get("author") ?? ""),
  };
  const problem = validateIdea(input);
  if (problem) return { error: problem };
  store.add(input);
  revalidatePath("/");
  return { error: null };
}

export async function upvoteIdea(form: FormData): Promise<void> {
  store.upvote(String(form.get("id")));
  revalidatePath("/");
}

export async function addComment(_state: FormState, form: FormData): Promise<FormState> {
  const ideaId = String(form.get("ideaId") ?? "");
  const input = {
    text: String(form.get("text") ?? ""),
    author: String(form.get("author") ?? ""),
  };
  if (!store.get(ideaId)) return { error: "That idea no longer exists." };
  const problem = validateComment(input);
  if (problem) return { error: problem };
  store.addComment(ideaId, input);
  revalidatePath("/");
  return { error: null };
}
