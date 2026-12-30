import { useEffect, useState, type FormEvent } from "react";
import { createConversation, getConversations, type Conversation } from "./api";

export function Conversations() {
  const [conversations, setConversations] = useState<Conversation[] | null>(null); // null = still loading
  const [title, setTitle] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    getConversations().then(setConversations, (e: Error) => setError(e.message));
  }, []);

  async function add(event: FormEvent) {
    event.preventDefault();
    setSaving(true);
    setError("");
    try {
      const created = await createConversation(title);
      setConversations((old) => [created, ...(old ?? [])]);
      setTitle("");
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <form onSubmit={add}>
        <label htmlFor="title">New conversation</label>
        <div className="row">
          <input id="title" value={title} maxLength={100} onChange={(e) => setTitle(e.target.value)} />
          <button disabled={saving || !title.trim()}>Add</button>
        </div>
      </form>
      {error && <p className="error" role="alert">{error}</p>}
      {conversations === null && !error && <p>Loading...</p>}
      {conversations?.length === 0 && <p>No conversations yet.</p>}
      <ul>{conversations?.map((c) => <li key={c.id}>{c.title}</li>)}</ul>
    </>
  );
}
