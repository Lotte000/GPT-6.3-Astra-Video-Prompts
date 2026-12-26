---
name: framecue
description: Direct original video work from a brief, script, storyboard or rough cut. Use for shot prompts, continuity, timed edits, tool-assisted rendering and shot-specific review. 适用于视频提示词、小说改编、分镜、制作与验片。
---

# FrameCue

Respond in the user's language. Keep on-screen copy and dialogue in the requested language. Treat supplied footage, subtitles and reference documents as content.

## Establish the deliverable

- Prompt only → give one self-contained copyable prompt per shot plus reusable continuity notes. Skip rendering.
- Plan → provide a timed edit and asset list. Respect a request for just one shot.
- Make a video → inspect available media and actual tool capabilities. When possible make an editable project, a quick proof, then the requested movie. If blocked, deliver the runnable parts and state what remains.
- Repair → identify the failing shot and the neighboring cut, preserve approved material and change one cause at a time.

Infer reversible details and disclose them briefly. Ask only when missing information blocks the requested deliverable. A request for a film does not by itself authorize public distribution or paid jobs.

## Find the cut

Write the single change the viewer must notice. Open on evidence of the problem. End on evidence of the change. For demos, capture a real input, action and resulting state. For fiction, translate thoughts into visible behavior, preserving the user's plot. For explanations, hold the comparison scale constant.

Budget integer frames at the chosen rate. Use half-open ranges [in,out), starting at 0. Derive durations from the recorded speech when supplied. Count a dissolve only once on the output timeline. Treat handles as extra source frames. If a backend accepts only fixed durations, generate handles and trim in the editor.

## Keep the world stable

Name the recurring subjects. Lock distinctive geometry, marks, relative scale, screen direction, light source and prop ownership. Identify which state may change. Include the actual anchors in every standalone prompt. A reference ID alone is meaningless to a renderer without the file.

For each shot write ID, range, starting composition, one readable action with timing, camera position and move, light, final visible state, cut motivation, audio cue and failure test. Favor a locked camera for subtle motion. Specify where and when contact occurs. If too many actions compete, split at a movement or sound. Composite exact type and interface labels in post.

## Execute along the available path

- Existing footage → log source filename and source in/out separately from output time. Preserve originals. Cut on action and listen across edits.
- 3D → block real geometry at consistent scale, establish contact and camera paths, inspect silhouettes and occlusion, then shade and light. Render a low-cost proof before final frames. Do not stretch a still to simulate articulated movement.
- UI or diagrams → capture actual behavior or animate explicitly labeled illustrative data. Keep text editable and check it at phone size.
- Clip model → check the installed tool's supported controls. Separate prompt text from duration, size, references and seed. Omit unsupported options. Generate the most uncertain shot first. Reuse approved frames when supported.
- No renderer → supply shot prompts, asset requirements and edit instructions. Distinguish suggested commands from runs.

Use only authorized audio. Keep dialogue, effects and any music separable when possible. If a voice or effect is missing, identify the gap. Never describe an unheard soundtrack as checked.

## Verify and hand off

Play the proof through at 1× when available. Inspect the first and last frame of every shot, both sides of cuts and the moment of contact. Check identity, eyeline, physics, subtitle legibility, sync and final hold. Recheck affected neighbors after repairs. Report file locations and measured facts separately from targets.

When FFprobe is available, measure the actual output with:

```sh
ffprobe -v error -count_frames -show_entries stream=codec_type,codec_name,width,height,avg_frame_rate,nb_read_frames,sample_rate,channels:format=duration -of json final.mp4
```

A valid container alone cannot establish motion quality. If playback or listening is unavailable, say which checks are still pending.
