/**
 * BASIC-006: Collect a Stream
 * Specification: ./task6.md (in this folder)
 * Run the tests: npm run test:basics:6
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
// An AsyncIterable is read with: for await (const piece of pieces) { ... }
export async function collectStream(pieces: AsyncIterable<string>): Promise<string[]> {
  let str = '';
  const output = [];
  for await(const piece of pieces){
    str += piece;
    output.push(str);
  }
  return output;
}
