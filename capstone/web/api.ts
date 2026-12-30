// The only file that talks to the server. The components call these functions and never use fetch themselves.
export interface Conversation {
  id: number;
  title: string;
  createdAt: string;
}

async function call<T>(path: string, method = "GET", body?: unknown): Promise<T> {
  const response = await fetch(`/api${path}`, {
    method,
    ...(body !== undefined && { headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }),
  });
  if (!response.ok) {
    const { error } = await response.json().catch(() => ({ error: "The server did not answer" }));
    throw new Error(error);
  }
  return response.status === 204 ? (undefined as T) : response.json();
}

export const getConversations = () => call<{ data: Conversation[] }>("/conversations").then(({ data }) => data);
export const createConversation = (title: string) => call<Conversation>("/conversations", "POST", { title });
