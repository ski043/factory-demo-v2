"use server";

import { revalidatePath } from "next/cache";
import { store, validateIdea } from "@/lib/ideas";

export type AddIdeaState = { error: string | null };

export async function addIdea(_state: AddIdeaState, form: FormData): Promise<AddIdeaState> {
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
