---
# Sources:
#   https://claude.dev/blog/getting-the-most-out-of-opus-5-6/
#   https://claude.dev/blog/rethinking-claude-code-best-practices/
#   https://claude.dev/blog/unhobbling-agent-harnesses/
description: Sort every rule in my CLAUDE.md, skills and prompts into delete, enforce, move or keep, then cut what I approve
argument-hint: [optional file or directory]
---

Go through the rules in my instruction files and find the ones that no longer
earn their place. Cover the project's CLAUDE.md files, rules, skills, commands
and agents, plus my own under `~/.claude`, unless I name a narrower scope below.
Leave installed plugins alone.

Put each rule in one of four piles:

- **Delete**: you'd do it anyway, you can see it by reading the repo, it says
  how hard to try ("be thorough", "double-check"), or it patches a mistake an
  older model made. Use git blame to see what a rule was for. Old style rules
  that trade grammar for brevity go here too.
- **Enforce**: a tool can check it every time. Say which: a linter, a hook, a
  deny rule or CI. If it must never be broken it belongs here, because prose is
  only a request. Keep one plain sentence behind, and say if the check already
  exists.
- **Move**: true, but only for some tasks. A procedure goes in a skill, a rule
  about one directory goes in that directory's CLAUDE.md.
- **Keep**: only I could have told you. Where it shouts (IMPORTANT, MUST, NEVER)
  or gives no reason, rewrite it as a normal sentence that says when it applies
  and why.

Being short isn't the goal. Never put an approval step, a safety rule or a
guard on something irreversible in Delete, and if you can't tell why a rule
exists, ask me about it instead of cutting it.

Show me the first three piles with file:line, the reason and the proposed edit,
and only the rewrites from Keep, with the line count before and after. Don't
edit anything until I say which ones to apply. Then make those edits and nothing
else.

$ARGUMENTS
