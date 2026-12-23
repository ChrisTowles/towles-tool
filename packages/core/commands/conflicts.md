---
# Source:
#   https://claude.dev/blog/the-new-rules-of-context-engineering-for-claude-5-generation-models/
description: Find instructions that contradict each other across everything loaded in this session, and settle each one
argument-hint: [optional topic or file]
---

Find the instructions I've given you that pull against each other. Look at what
is loaded together in this session, since most clashes are between layers that
each read fine alone: my user and project CLAUDE.md files, rules, memory, skill
and command descriptions, output style, plugin and MCP server instructions, and
hooks. Then read what only loads later: nested CLAUDE.md files, and the bodies
of this project's and my own skills, commands and agents.

A conflict is two instructions that one realistic request would trigger and
that you can't both follow. Name that request. A narrower rule that says it
overrides a broader one is not a conflict, and neither is the same rule stated
twice, though a duplicate whose wording has drifted is worth listing.

For each, most disruptive first, give me both quotes with where they live, which
one you'd follow today, and the edit that settles it: usually deleting one side,
or saying when each applies. Check the code, config and git history for which
side is still true before picking. If one side isn't mine to edit, such as the
system prompt or an installed plugin, propose the change on my side. Report a
rule that names a file, command or flag that no longer exists here too.

Finding none is a fine answer. Don't edit anything until I say which ones to
apply.

$ARGUMENTS
