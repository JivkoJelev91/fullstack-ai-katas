/**
 * BASIC-023: Fill a Prompt Template
 * Specification: ./task23.md (in this folder)
 * Run the tests: npm run test:basics:23
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */

// Finds every {name}: the part in ( ) is the name.
const PLACEHOLDER = /\{(\w+)\}/g;

export function fillTemplate(template: string, values: Record<string, string>): string {
  return template.replace(PLACEHOLDER, (match, name) => {
    if(values[name] === undefined) throw new Error(`Missing value: ${name}`);
    return values[name];
  })
}
