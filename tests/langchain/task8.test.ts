import { END, START, StateGraph } from "@langchain/langgraph";
import { describe, expect, it } from "vitest";
import { State, graph } from "../../src/langchain/task8/task8";

describe("LC-008", () => {
  it("keeps the log of every node", async () => {
    expect(await graph.invoke({ question: "Hi" })).toEqual({ question: "Hi", log: ["checked: Hi", "answered: Hi"] });
  }, 20_000);

  it("adds to a log that was there at the start", async () => {
    expect(await graph.invoke({ question: "Hi", log: ["started"] })).toEqual({ question: "Hi", log: ["started", "checked: Hi", "answered: Hi"] });
  }, 20_000);

  it.each(["Where is my order?", "Bye"])("question %j", async (question) => {
    expect((await graph.invoke({ question })).log).toEqual([`checked: ${question}`, `answered: ${question}`]);
  }, 20_000);

  it("adds several items of one node in their order", async () => {
    const many = new StateGraph(State)
      .addNode("a", () => ({ log: ["1", "2"] }))
      .addNode("b", () => ({ log: ["3"] }))
      .addEdge(START, "a")
      .addEdge("a", "b")
      .addEdge("b", END)
      .compile();
    expect((await many.invoke({ question: "x" })).log).toEqual(["1", "2", "3"]);
  }, 20_000);

  it("starts with [] when nobody writes to the log", async () => {
    const quiet = new StateGraph(State)
      .addNode("nothing", () => ({}))
      .addEdge(START, "nothing")
      .addEdge("nothing", END)
      .compile();
    expect(await quiet.invoke({ question: "x" })).toEqual({ question: "x", log: [] });
  }, 20_000);

  it("replaces the question, because it has no reducer", async () => {
    const change = new StateGraph(State)
      .addNode("fix", () => ({ question: "fixed", log: ["fixed"] }))
      .addEdge(START, "fix")
      .addEdge("fix", END)
      .compile();
    expect(await change.invoke({ question: "old", log: ["a"] })).toEqual({ question: "fixed", log: ["a", "fixed"] });
  }, 20_000);
});
