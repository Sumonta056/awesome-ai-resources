# Guides and Prompts

Short guides, templates and prompts that you can copy.

## Edit videos with Claude

This guide teaches Claude your video style, and then Claude edits your recordings. You find the tools in [Video and Audio](../06-video-and-audio/README.md).

1. Install the Claude desktop app.
2. Make a folder with the name `videos`, and open it in Claude Code. Make a folder `projects` in it for your recordings.
3. Ask Claude to set up the tools. Read each install step before you approve it.

   ```text
   Install and set up yt-dlp, Whisper and FFmpeg, so that you can
   download, transcribe and analyze reference videos.
   Test each tool when it is ready.
   ```

4. Select 3 to 5 videos that you like. Ask Claude to make a skill from their style.

   ```text
   Study these reference videos: [PASTE VIDEO LINKS].
   Analyze the cuts, pacing, captions, zooms, animations and transitions.
   Use these resources to select the editing tools: [PASTE TOOL LINKS].
   Create a reusable video editing skill that follows this style.
   ```

5. Put your recording in `projects`. Ask Claude to edit it with the new skill.

   ```text
   Edit my raw video with my new video editing skill.
   Remove retakes and pauses. Add captions and animations that fit.
   Show me the edit plan before you render the video.
   ```

Good style rules are exact. Examples:

- Make a jump cut every 2.4 seconds.
- Use 3 words or fewer in each caption.
- Zoom in on the important lines.
- Show other footage during long explanations.

Download only videos that you have permission to use.

## Set up AI code review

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

## Prompt for parallel agents

Use this prompt when a task has many files and each file needs the same work.

```text
You are the manager. Split the files into 10 batches.
Run 10 subagents in parallel, one for each batch.
Then review their work and correct any mistakes.
```

## Template for an intent document

Write one page about the goal before an agent plans the work.

```markdown
# Intent: [short name]

Author: [name and team]. Status: draft.

## Problem

Who has the problem, and what does it cost them?

## Proposed outcome

What can the user do when the work is finished?

## Affected users and systems

## Constraints

What must not change?

## Open questions
```

## Six skills for the AI era

1. **Judgment.** Check AI answers, compare the risks, and explain your decision.
2. **Problem framing.** Find the root cause, and separate facts from assumptions.
3. **Taste.** Study good work, and do not accept the first result.
4. **Human connection.** Listen first, communicate clearly, and take responsibility.
5. **Curiosity and initiative.** Look for problems, and run small experiments.
6. **AI fluency.** Learn where AI helps, give it good context, and verify its work.

Questions for each morning:

- Do I make my own decisions, or do I only accept AI suggestions?
- Do I solve the real problem, or do I only finish a task?
- Does the quality of my work improve?
- Do I build good relationships?
- Do I take initiative, or do I wait for instructions?
- Do I use AI with care, or do I depend on it?

[Back to contents](../README.md)
