import { Conversations } from "./Conversations";

export function App() {
  return (
    <div className="app">
      <aside>
        <h1>Document assistant</h1>
        <Conversations />
      </aside>
      <main>
        {/* Step 4: the chat of the chosen conversation. */}
        <p className="empty">The chat comes here. See PLAN.md, step 4.</p>
      </main>
    </div>
  );
}
