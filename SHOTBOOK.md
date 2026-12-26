# Two ticks back · 倒走两格

**Worked production plan / 完整制作示例** · 18 s · 24 fps · 432 frames · 1080 × 1920 · 9:16  
Original story. This is an edit plan and prompt set. No generated footage is bundled.  
原创故事。以下是分镜和制作指令，仓库未附渲染影片。

## 01 / Brief · 创意

> 停电后，独居的钟表匠听见有人在门外上发条。屋里唯一一只钟，倒走了两格。
>
> During a blackout a watchmaker hears winding outside the door. The only clock in his room ticks twice, backward.

The audience must see that nobody touches the clock when it moves. Keep the door closed. No score, dialogue, narration, lettering or extra characters. Use room tone, a dry ratchet and two ticks.  
让观众亲眼确认钟动时无人触碰。门始终关着。无配乐、对白、旁白、文字和其他角色。声音只用房间底噪、棘轮和两声滴答。

## 02 / Continuity · 连续性

| Lock / 固定项 | State / 设定 |
| --- | --- |
| Clock / 钟 | Palm-sized brass clock, scratch at 2 o’clock, twelve plain tick marks, red second hand, no digits. 巴掌大的黄铜钟，两点位划痕，十二根刻度，红秒针，无数字。 |
| Space / 空间 | Clock lower center, closed green door in right background, cold window light from left. 钟在中下，绿门在右后方，冷窗光从左来。 |
| Person / 人物 | Adult in a navy cuff. Only a right hand enters from screen left. 成年人，藏蓝袖口，只有右手从画左入镜。 |
| Motion / 状态 | Start one second before twelve. Stop upright. End two seconds before twelve. 从整点前一秒开始，停在正上，结束在整点前两秒。 |

## 03 / Edit · 剪辑表

Ranges exclude the end frame. The builder initially splits 432 frames equally. Move the first cut earlier to give the reveal room.  
结束帧不计入本镜。生成器初始均分为三段；下表把第一刀提前，让观众多看一会儿空着的钟面。

| Shot | Frames | Seconds | Cut / 剪切依据 |
| --- | --- | --- | --- |
| S01 | [0,96) | 0–4 | Cut on the winding sound / 听见上弦声才切 |
| S02 | [96,240) | 4–10 | Cut after the hand clears the dial / 手完全撤离再切 |
| S03 | [240,432) | 10–18 | Hold the evidence, then black / 停留看清后切黑 |

## 04 / Standalone shots · 可分别复制

### S01 · Stop / 停

> 竖画幅，固定中近景，平视工作台。中下方黄铜小钟，两点位划痕，十二根刻度无数字，红秒针在整点前一秒。右后绿门紧闭，冷窗光从左照入。第 1 秒暖台灯熄灭，红针跳到正上方停住。藏蓝袖口的右手从左侧伸入，指尖悬停在钟左侧，不碰钟。最后四帧先听见画外右侧的棘轮声。保持曝光，别让暗处自动变亮。
>
> Locked vertical medium close-up at bench height. Small brass clock low center, scratch at two, twelve plain marks, no digits. Red second hand starts one second before twelve. Closed green door rear right, cool window light from left. At one second the warm lamp dies. The hand ticks upright and stops. A right hand in a navy cuff enters from left, hovering just left of the case without contact. Prelap an offscreen ratchet from the right by four frames. Lock exposure.

### S02 · Withdraw / 撤手

> 竖画幅，固定近景，仍从工作台正面拍。冷窗光自左，绿门在右后。黄铜钟两点位划痕，十二根刻度无数字，红秒针朝上静止。藏蓝袖口的右手悬在钟左。门外传来上弦声，手指先蜷起，再向画左撤出。最后一秒，手已出画，门仍关闭，秒针不动。不能出现第二只手。
>
> Vertical locked close-up from the same front side. Cool window light from left, green door rear right. Brass clock scratched at two, twelve marks, no digits, red hand upright and still. A navy-cuffed right hand hovers left of the case. At the winding sound behind the door, curl fingers and pull back to screen left. Leave the final second clear. Door stays closed, needle motionless. No second hand enters the frame.

### S03 · Reverse / 倒走

> 竖画幅，正对钟面的固定微距，完整保留表盘边缘和周围空隙。左侧冷窗光，黄铜钟两点位划痕，十二根刻度无数字，红针垂直向上。没有人手。先静止两秒，红针绕中心逆时针跳六度，一秒后再逆时针跳六度。每次一声短促滴答。外壳、划痕和刻度绝对不动。末尾半秒切黑。
>
> Locked vertical macro square to the dial. Keep the entire rim and clear space around it. Cold window light from left. Brass clock scratched at two, twelve unnumbered marks, red needle upright. No human hands. Hold two seconds. Snap the needle six degrees counterclockwise around its center. One second later repeat once. One dry tick per move. Case, scratch and marks stay immobile. Cut to black for the last half second.

## 05 / Build and inspect · 制作与验片

**Blender / compositing** — Separate the needle from the dial. Put its pivot at the axle. With screen-clockwise positive, set angles at frames 0, 24, 288 and 312 to −6°, 0°, −6° and −12°. Use stepped interpolation. For a 1-based timeline add one to each frame index. Switch to black at frame 420. Use one clock asset in all shots.  
针与盘分层，轴心对准中心。以画面顺时针为正，帧 0、24、288、312 依次设为 −6°、0°、−6°、−12°，使用常量插值。软件从第 1 帧开始时，所有帧号加一。第 420 帧转黑。三个镜头复用同一个钟模型。

**Clip generation / 生成式片段** — If the model redraws the dial or turns the whole clock, render a clean plate without the needle. Composite a separate red needle with the keyframes above. Keep the camera locked. Trim generated handles in the edit.  
如果表盘花纹漂移或整个钟跟着旋转，生成无针底片，按上述关键帧另叠红针。锁定相机，剪掉额外首尾帧。

| Inspect / 检查 | Pass / 通过条件 |
| --- | --- |
| 92 → 96 | Ratchet leads picture by 4 frames, no duplicate onset / 声音提前四帧，只响一次起音 |
| 239 → 240 | No hand on either side of cut, scratch stays at two / 两侧无手，划痕仍在两点位 |
| 287 → 288, 311 → 312 | Needle alone jumps left, tick aligned within one frame / 只有秒针向左跳，音效误差不超过一帧 |
| 420 → 431 | Twelve black frames; no stray title / 黑场十二帧，无额外标题 |

**Repair prompt / 返修指令**

> S03 的第二跳方向错了。仅替换第 312 至 419 帧的指针层，锁定轴心和底片。检查 311、312、313 三帧的红针角度依次为 −6°、−12°、−12°。音效不动。
>
> S03 reverses direction on the second tick. Replace only the needle layer at frames 312–419 inclusive. Lock the pivot and plate. Verify angles −6°, −12°, −12° at frames 311, 312 and 313. Leave audio untouched.
