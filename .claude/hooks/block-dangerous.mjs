// PreToolUse hook for Bash: exit 2 blocks the call and shows stderr to Claude.
// ponytail: guards against accidents, not evasion. Variables (`$CMD`), git aliases and
// commands inside script files aren't resolved; use a sandbox if that matters.
import { readFileSync } from "node:fs";
import { basename } from "node:path";

// Heredoc bodies are data (commit messages, files) unless a shell reads them.
const stripHeredocs = (src) =>
  src.replace(
    /^(.*)<<-?[ \t]*(['"]?)(\w+)\2(.*)\n(?:[\s\S]*?\n)??[ \t]*\3(?=[\s)]|$)/gm,
    (all, before, _quote, _tag, after) =>
      /\b(ba|z|da)?sh\b/.test(before + after) ? all : `${before} ${after}`,
  );

// Split shell text into simple commands, each a list of unquoted words.
function parse(src) {
  const commands = [[]];
  let word = null;
  let quote = null;
  const endWord = () => {
    if (word !== null) commands.at(-1).push(word);
    word = null;
  };
  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    if (quote) {
      if (c === quote) quote = null;
      else if (c === "\\" && quote === '"') word += src[++i] ?? "";
      else word += c;
    } else if (c === "\\") {
      if (src[++i] !== "\n") word = (word ?? "") + (src[i] ?? "");
    } else if (c === "'" || c === '"') {
      quote = c;
      word ??= "";
    } else if (c === "#" && word === null) {
      while (i + 1 < src.length && src[i + 1] !== "\n") i++;
    } else if (/[<>]/.test(c) || (c === "&" && /[<>]/.test(src[i - 1] + src[i + 1]))) {
      endWord(); // redirection, including 2>&1 and &>
    } else if (/[;&|\n()`]/.test(c)) {
      endWord();
      commands.push([]);
    } else if (/\s/.test(c)) endWord();
    else word = (word ?? "") + c;
  }
  endWord();
  return commands;
}

const hasFlag = (args, short, long) =>
  args.some((a) => long.test(a) || (/^-[a-zA-Z]+$/.test(a) && short.test(a)));

function findDanger(src) {
  for (const words of parse(stripHeredocs(src))) {
    const names = words.map((w) => basename(w));

    // Look anywhere in the command, to cover sudo, xargs and find -exec.
    const rm = names.indexOf("rm");
    if (rm >= 0) {
      const end = words.indexOf("--", rm);
      const args = words.slice(rm + 1, end < 0 ? undefined : end);
      if (hasFlag(args, /r/i, /^--recursive$/) && hasFlag(args, /f/, /^--force$/)) return "rm -rf";
    }

    const git = names.indexOf("git");
    if (git >= 0) {
      let sub = git + 1;
      while (words[sub]?.startsWith("-")) sub += /^(-[cC]|--git-dir|--work-tree)$/.test(words[sub]) ? 2 : 1;
      const args = words.slice(sub + 1);
      if (
        words[sub] === "push" &&
        (hasFlag(args, /f/, /^--(force|mirror)/) || args.some((a) => a.startsWith("+")))
      )
        return "git push --force";
    }

    // Quoted text that a shell will run: bash -c "...", eval "...", "$(...)".
    const runsText = names.some((n) => /^((ba|z|da)?sh|eval)$/.test(n));
    for (const w of words) {
      if (w === src || !(runsText ? /\s/ : /\$\(|`/).test(w)) continue;
      const inner = runsText ? w : w.slice(w.search(/\$\(|`/));
      const found = findDanger(inner);
      if (found) return found;
    }
  }
  return null;
}

const danger = findDanger(JSON.parse(readFileSync(0, "utf8")).tool_input?.command ?? "");
if (danger) {
  console.error(`Blocked: ${danger} is not allowed in this project. Don't work around it; ask the user to run it themselves.`);
  process.exit(2);
}
