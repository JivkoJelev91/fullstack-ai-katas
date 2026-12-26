// Colours the code in the theory like an editor: highlight(code, lang) returns safe HTML.
// lang: "ts" (also for JSON), "sql" or "sh". The colours are the .tok-* classes in index.html.
{
  const esc = (text) => text.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const span = (kind, text) => `<span class="tok-${kind}">${esc(text)}</span>`;

  const FLOW = new Set("import export from return if else for of in while try catch finally throw await break continue switch case default as".split(" "));
  const WORD = new Set("const let var function async new class extends type interface typeof true false null undefined this void".split(" "));
  const BASIC = new Set("string number boolean unknown any never".split(" "));
  const SQL_TYPE = new Set("INT TEXT SERIAL TIMESTAMP".split(" "));

  // The order matters: a comment or a string is taken whole, so nothing inside it is coloured again.
  const RULES = {
    ts: /(?<comment>\/\/[^\n]*)|(?<template>`(?:\\[^]|[^`\\])*`)|(?<string>"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|(?<regex>(?<=[(,=]\s*)\/(?:\\.|\[(?:\\.|[^\]\\\n])*\]|[^\/\\\n\[])+\/[a-z]*)|(?<number>\b\d[\d_]*(?:\.\d+)?\b)|(?<name>[\p{L}_$][\p{L}\p{N}_$]*)/gu,
    sql: /(?<comment>--[^\n]*)|(?<string>'[^'\n]*'|"[^"\n]*")|(?<param>\$\d+)|(?<number>\b\d+\b)|(?<name>[\p{L}_][\p{L}\p{N}_]*)/gu,
    sh: /(?<comment>#[^\n]*)|(?<string>"[^"\n]*")|(?<option>(?<=\s)--?[a-z][\w-]*)|(?<command>^\w+)/gmu,
  };

  const nameKind = (word, code, end, lang) => {
    const call = /^\s*\(/.test(code.slice(end));
    if (lang === "sql") return SQL_TYPE.has(word) ? "type" : /^[A-Z]{2,}$/.test(word) ? "word" : call ? "call" : "name";
    if (code[end - word.length - 1] === "." && code[end - word.length - 2] !== ".") return call ? "call" : "name";
    if (/^\??:/.test(code.slice(end)) && !BASIC.has(word)) return "name"; // a key: { type: "text" }
    if (FLOW.has(word)) return "flow";
    if (WORD.has(word)) return "word";
    if (BASIC.has(word) || /^[A-Z][A-Za-z]*[a-z]/.test(word)) return "type";
    return call || /^\s*=\s*(async\s*)?(\([^)]*\)|\w+)\s*(:[^=]+)?=>/.test(code.slice(end)) ? "call" : "name";
  };

  // `text ${code} text`: the text is a string (or SQL, when it starts like a query), the code inside ${} is code.
  const template = (text) => {
    const inner = text.slice(1, -1);
    const plain = (part) => (/^\s*(SELECT|INSERT|CREATE)\b/.test(inner) ? highlight(part, "sql") : part && span("string", part));
    const parts = inner.split(/(\$\{[^}]*\})/).map((part) => (part.startsWith("${") ? span("word", "${") + highlight(part.slice(2, -1), "ts") + span("word", "}") : plain(part)));
    return span("string", "`") + parts.join("") + span("string", "`");
  };

  const highlight = (code, lang) => {
    let html = "", last = 0;
    for (const match of code.matchAll(RULES[lang])) {
      const [text] = match, end = match.index + text.length;
      const kind = Object.keys(match.groups).find((key) => match.groups[key] !== undefined);
      html += esc(code.slice(last, match.index));
      html += kind === "template" ? template(text) : span(kind === "name" ? nameKind(text, code, end, lang) : kind, text);
      last = end;
    }
    return html + esc(code.slice(last));
  };
  window.highlight = highlight;
}
