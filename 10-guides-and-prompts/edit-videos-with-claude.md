# Edit videos with Claude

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

   Claude saves the skill in the `videos` folder, for example in `.claude/skills/my-video-editor/SKILL.md`.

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
- Add a whoosh sound to each transition.
- End the video on a hook.

Download only videos that you have permission to use.

[Back to guides](README.md)
