# Set up AI code review

Write a short `REVIEW.md` for each important part of the code, next to a short `CLAUDE.md`. The people who own the code write it. Then test that the reviewer follows it.

A good `REVIEW.md` does these things:

- It says what a failure looks like in this part of the code. For documentation, a failure is a false statement.
- It limits the number of small style comments.
- It lists the paths that the reviewer skips.
- It asks for a file and a line as evidence for each finding.
- It asks for a summary that starts with the number of findings. If there is nothing to fix, the summary says so.

Template:

```markdown
# Review

## Failures

## What to ignore

## How to report

## How to test

## Learned rules
```

[Back to guides](README.md)
