export type Idea = {
  id: string;
  title: string;
  description: string;
  author: string;
  votes: number;
  createdAt: string;
};

export type NewIdea = Pick<Idea, "title" | "description" | "author">;

export type Comment = {
  id: string;
  ideaId: string;
  author: string;
  text: string;
  createdAt: string;
};

export type NewComment = Pick<Comment, "text" | "author">;

export const TITLE_MAX = 80;
export const DESCRIPTION_MAX = 500;
export const COMMENT_MAX = 500;

const SEED: readonly Idea[] = [
  { id: "1", title: "Dark mode", description: "A dark theme for late-night planning sessions.", author: "Mia", votes: 12, createdAt: "2026-11-02T09:15:00.000Z" },
  { id: "2", title: "Weekly digest email", description: "Every Monday, send the top five ideas of the week.", author: "Leon", votes: 7, createdAt: "2026-11-05T14:40:00.000Z" },
  { id: "3", title: "Keyboard shortcuts", description: "N for a new idea, / to jump to search.", author: "Sara", votes: 1, createdAt: "2026-11-09T11:05:00.000Z" },
  { id: "4", title: "Export to CSV", description: "Download the whole board for the quarterly review.", author: "Jonas", votes: 4, createdAt: "2026-11-12T16:20:00.000Z" },
  { id: "5", title: "Slack notifications", description: "Post new ideas to the #ideas channel.", author: "Mia", votes: 0, createdAt: "2026-11-20T08:00:00.000Z" },
];

export class IdeaStore {
  private ideas: Idea[];
  private nextId: number;
  private comments: Comment[] = [];
  private nextCommentId = 1;

  constructor(seed: readonly Idea[] = SEED) {
    this.ideas = seed.map((idea) => ({ ...idea }));
    this.nextId = seed.length + 1;
  }

  list(): Idea[] {
    return [...this.ideas].sort((a, b) => b.votes - a.votes || b.createdAt.localeCompare(a.createdAt));
  }

  get(id: string): Idea | undefined {
    return this.ideas.find((idea) => idea.id === id);
  }

  add(input: NewIdea, now: Date = new Date()): Idea {
    const problem = validateIdea(input);
    if (problem) throw new Error(problem);
    const idea: Idea = {
      id: String(this.nextId++),
      title: input.title.trim(),
      description: input.description.trim(),
      author: input.author.trim() || "Anonymous",
      votes: 0,
      createdAt: now.toISOString(),
    };
    this.ideas.push(idea);
    return idea;
  }

  upvote(id: string): Idea {
    const idea = this.get(id);
    if (!idea) throw new Error(`No idea with id ${id}`);
    idea.votes += 1;
    return idea;
  }

  commentsFor(ideaId: string): Comment[] {
    return this.comments.filter((comment) => comment.ideaId === ideaId);
  }

  addComment(ideaId: string, input: NewComment, now: Date = new Date()): Comment {
    if (!this.get(ideaId)) throw new Error(`No idea with id ${ideaId}`);
    const problem = validateComment(input);
    if (problem) throw new Error(problem);
    const comment: Comment = {
      id: String(this.nextCommentId++),
      ideaId,
      author: input.author.trim() || "Anonymous",
      text: input.text.trim(),
      createdAt: now.toISOString(),
    };
    this.comments.push(comment);
    return comment;
  }
}

export function validateIdea(input: NewIdea): string | null {
  const title = input.title.trim();
  if (!title) return "Give your idea a title.";
  if (title.length > TITLE_MAX) return `Keep the title under ${TITLE_MAX} characters.`;
  if (input.description.trim().length > DESCRIPTION_MAX) return `Keep the description under ${DESCRIPTION_MAX} characters.`;
  return null;
}

export function validateComment(input: NewComment): string | null {
  const text = input.text.trim();
  if (!text) return "Write a comment first.";
  if (text.length > COMMENT_MAX) return `Keep the comment under ${COMMENT_MAX} characters.`;
  return null;
}

export function filterIdeas(ideas: readonly Idea[], query: string): Idea[] {
  const term = query.toLowerCase();
  return ideas.filter((idea) =>
    idea.title.toLowerCase().includes(term) || idea.description.toLowerCase().includes(term)
  );
}

export function voteLabel(votes: number): string {
  return `${votes} ${votes === 1 ? "vote" : "votes"}`;
}

const globalStore = globalThis as unknown as { ideaStore?: IdeaStore };

export const store: IdeaStore = (globalStore.ideaStore ??= new IdeaStore());
