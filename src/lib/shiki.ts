import { createHighlighter, type Highlighter } from "shiki";

let highlighter: Highlighter | null = null;

export async function getHighlighter(): Promise<Highlighter> {
  if (!highlighter) {
    highlighter = await createHighlighter({
      themes: ["github-dark"],
      langs: [
        "javascript",
        "typescript",
        "python",
        "sql",
        "yaml",
        "bash",
        "json",
        "tsx",
        "jsx",
        "shell",
        "markdown",
      ],
    });
  }
  return highlighter;
}

export async function highlightCode(
  code: string,
  lang: string
): Promise<string> {
  const hl = await getHighlighter();
  const language = hl.getLoadedLanguages().includes(lang as never)
    ? lang
    : "text";

  try {
    return hl.codeToHtml(code.trimEnd(), {
      lang: language,
      theme: "github-dark",
    });
  } catch {
    return hl.codeToHtml(code.trimEnd(), {
      lang: "text",
      theme: "github-dark",
    });
  }
}
