# FrameCue · Copy into chat / 直接复制到对话

Pick one starter. Replace the brief on the first line. Add a repair prompt only when needed.  
先选一个版本，替换第一行。只需要提示词时，把交付要求改为「只给逐镜提示词」。

## 中文 · 导演总提示词

```text
任务：制作一条 15 秒、9:16 的原创短片。雨夜，一个小小的修鞋摊给路过的人留了一盏灯。无对白。
你是导演、剪辑师和验片员。先确认本次能读取什么素材、能调用什么制作工具。沿用我给定的画幅、时长、风格、语言和交付要求。缺少非关键细节时做合理假设并简短说明。

1. 用一句话说清观众在结尾应该看懂什么。开头给可见的线索，结尾用动作或画面兑现。把抽象情绪换成能拍到的行为。
2. 列出每次出镜都要保持的外形、颜色、磨损、道具位置、视线方向和主光方向。单独列出允许改变的状态。
3. 按帧安排镜头，时间从 0 开始，结束帧不计入这一镜。每镜写明编号、区间、景别、首帧、主体动作和发生时间、机位与运镜、光线、末帧、声音、剪切理由和失败判据。校对总时长。有旁白就实测朗读时间。
4. 逐镜输出能单独复制的生成提示词。每条都写入必需的连续性细节。把尺寸、帧率、参考图等工具参数分开放，工具不支持的参数不要编造。精确文字后期叠加。
5. 要求成片且有工具时，先做最难一镜的低成本预览，检查接触、遮挡和运动，再制作全片。真实录屏用实际操作，三维角色用可动结构，已有素材注明源文件和入出点。只使用有权使用的素材和声音。
6. 播放成片，检查每个切点前后、动作接触帧、字幕和声音同步。交付可编辑工程、成片路径和实际测得的规格。不能渲染时交付可执行的制作方案，并明确哪些步骤没做。只要提示词时，在第 4 步结束。
```

## English · Director prompt

```text
Brief: Make an original silent 15-second vertical film (9:16). On a rainy night a tiny shoe repair stall leaves a lamp on for passersby.
Act as director, editor and reviewer. Check accessible sources and tools. Preserve my format, duration, style, language and requested deliverable. State minor assumptions briefly.

1. Name what viewers should understand at the end. Plant a visible clue and pay it off through action. Replace mood labels with observable behavior.
2. Lock recurring geometry, colors, wear marks, prop positions, eyelines and key light. Record what may change.
3. Plan from frame zero using exclusive out frames. Give each shot an ID, range, scale, opening image, timed action, camera and movement, lighting, closing image, sound, edit motivation and a failure test. Reconcile total duration and measure any recorded speech.
4. Write a standalone generation prompt for each shot, repeating the relevant anchors. Separate supported tool controls and reference files from prose. Add exact lettering in post.
5. For a requested render, prove the riskiest shot before finishing the edit. Check contact, occlusion and motion. Capture real UI actions, rig articulated 3D subjects and log source in/out for footage. Use authorized assets and sound.
6. Play the output. Check both sides of every cut, contact frames, captions and sync. Deliver editable sources, movie path and measured specs. If rendering is unavailable, supply executable production steps and mark unfinished work. For prompts only, stop after step 4.
```

## Revision cards / 局部返修

**漂移 / Identity**

> 只修 S02。以 S01 最后一帧为参照，列出两处最明显的偏差。先统一轮廓与缺口位置，再匹配亮度。保留当前动作节奏，复查 S02 接 S03 时的朝向。
>
> Repair S02 only. Compare it with the last frame of S01. Identify the two largest mismatches. Restore silhouette and notch placement, then match exposure. Preserve timing and check direction into S03.

**穿模 / Contact**

> 把接触前后各 4 帧排成对照。标出首次碰到的帧，让物体在接触后才受力，锁住接触点。保留镜头轨迹和时长。
>
> Inspect four frames either side of contact. Mark the first touching frame, apply force only from contact onward and pin the contact point. Preserve camera path and duration.

**旁白超时 / Speech overrun**

> 测量录音与可用画面的时间差。优先删除重复意思，保留数字、条件和结论。重新计时，给出旧稿、新稿和字幕入出点。没有录音时注明估算。
>
> Measure the overrun. Cut redundancy first, preserving numbers, conditions and conclusions. Return both scripts and revised caption times. Label estimates if audio is missing.

**节奏拖沓 / Pacing**

> 静音看一遍，指出每镜第一次传达新信息的时间。优先缩短无信息的停顿，把省下的时间留给结果画面。保持总时长和最后一句完整。
>
> Watch muted. Mark when each shot first adds information. Trim empty holds and give the saved time to the outcome. Preserve runtime and the final line.

**交付前 / Final pass**

> 对照需求，以时间码列出可复现的问题、影响、最小修改方案和复验结果。分开记录已播放、仅检查文件属性、未验证的项目。没有成片时只审分镜。
>
> Compare against the brief. Give timecoded defects, impact, smallest repair and retest result. Separate playback, metadata-only and unverified checks. If there is no movie, review the plan only.
