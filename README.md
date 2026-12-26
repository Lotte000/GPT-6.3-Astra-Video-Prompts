# GPT-6.3 Astra Video Prompts · FrameCue

**Direct a video with GPT‑6.3 Astra and Codex, one cut at a time.**  
中英文视频导演工具包，输入创意，生成逐镜指令，检查成片。

[简体中文](README.zh-CN.md) · [Copy a prompt](PROMPTS.md) · [Download ZIP](https://github.com/Lotte000/GPT-6.3-Astra-Video-Prompts/archive/refs/heads/main.zip) · [Worked example](SHOTBOOK.md)

![A brass clock shown at three beats of the story](storyboard.svg)

*Two ticks back* — an 18-second suspense exercise. The illustration shows three dial states. [See the shot prompts, exact keyframes and repair notes.](SHOTBOOK.md)

## Use it in a minute

1. **In chat** · Copy the [director prompt](PROMPTS.md), replace its first line and attach your own assets. For a quick test, paste the example below.
2. **Offline builder** · [Save index.html](https://github.com/Lotte000/GPT-6.3-Astra-Video-Prompts/raw/refs/heads/main/index.html) or unzip the project and open it locally. Choose an example, click **Load & replace**, edit the beats and copy the output into chat. No installation or API key for the builder.
3. **In Codex** · Open the extracted repository as a workspace. Invoke `$framecue` from the [bundled skill](.agents/skills/framecue/SKILL.md). To use it in another project, copy the entire framecue folder to that project's `.agents/skills/`. [Codex skill discovery](https://developers.openai.com/codex/skills)

```text
$framecue Make a 12-second vertical product film at 24 fps.
A matte black shade rotates over an amber desk lamp. Show the glare vanish
from a page. Match the first and last camera positions. No voice or music.
Give me standalone shot prompts, frame numbers and one failure test per shot.
```

In ordinary chat, omit `$framecue` and include the director prompt. This project is an independent set of production instructions. The HTML builds text locally. Video rendering needs an available tool such as Blender, a footage editor or a clip generator. Tool access and cost vary. [OpenAI's Two Taps example](https://developers.openai.com/showcase/two-taps) illustrates a storyboard-to-Blender workflow.

## Pick the right handoff

| Goal | Select | What to check |
| --- | --- | --- |
| Generate individual clips elsewhere | Prompts only | Each shot repeats the visual anchors and specifies its last frame. |
| Make the edit with a tool-enabled agent | Make video | Inspect a proof, editable sources and the measured export. |
| Fix an existing movie | Review cut | Attach the cut. Ask for timecodes and a retest after each change. |

Six editable examples cover short fiction, product lighting, real software demos, explainers, footage edits and 3D animation. Shot lengths start equal, rounded at cumulative boundaries. A 25-frame sequence split in three gets 8, 9 and 8 frames. Adjust cuts for speech and action. The builder accepts integer seconds and the listed frame rates. Changing language preserves your custom text without translating it. Save TXT before closing or replacing a draft.

## Improve one shot

[Repair cards](PROMPTS.md) cover drift, contact, speech overruns, pacing and delivery. In an issue include the smallest invented brief that reproduces a problem, selected mode, expected cut and observed result. Leave private media out.

Run `node --test test.mjs` with Node 22+ for the offline builder's timing and preset checks. These tests do not evaluate rendered video quality.
