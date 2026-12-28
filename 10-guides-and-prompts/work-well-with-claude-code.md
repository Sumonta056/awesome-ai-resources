# Work well with Claude Code

These practices follow the [Claude Code best practices](https://code.claude.com/docs/en/best-practices) page.

1. **Let Claude verify its work.** Give it test cases, or let it look at the user interface. Ask it to correct the root cause, not the symptom.
2. **Explore, plan, then code.** Let Claude read the code first. Approve the plan before Claude changes files.
3. **Give exact context.** Name the files, describe the symptoms, and add images. Use `@` to point to a file with a good example.

More habits:

- Set permissions and hooks before you start long work.
- When a command-line tool exists, use it before an MCP server.
- Turn work that you repeat into a small skill.
- Ask Claude to question you when the task is not clear.
- Press `Esc` two times, or use `/rewind`, to go back to an earlier state.
- Use subagents to investigate, so that the main conversation stays short.

## What to write in CLAUDE.md

| Keep | Leave out |
| --- | --- |
| Style rules that are different from the defaults | Conventions that Claude knows already |
| Common traps and surprising behavior | Facts that Claude can read in the code |
| Rules for branch names and pull requests | A description of each file |
| Architecture decisions of this project | General advice, such as "write clean code" |
| Commands that Claude cannot guess | Long API documentation. Add a link to it |

[Back to guides](README.md)
