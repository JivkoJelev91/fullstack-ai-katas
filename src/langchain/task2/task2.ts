/**
 * LC-002: Your Own Retriever
 * Specification: ./task2.md (in this folder)
 * Run the tests: npm run test:langchain:2
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import { Document } from "@langchain/core/documents";
import { BaseRetriever } from "@langchain/core/retrievers";

export class NotesRetriever extends BaseRetriever {
  lc_namespace = ["notes"];
  notes: string[];

  constructor(notes: string[]) {
    super();
    this.notes = notes;
  }

  // ============================================================================
  // YOUR CODE: only inside this method.
  // this.notes: all notes. query: the text to look for.
  // new Document({ pageContent: "some text" }) makes a document.
  // ============================================================================

  override async _getRelevantDocuments(query: string): Promise<Document[]> {
    throw new Error("Not implemented: _getRelevantDocuments");
  }
}
