const notes = [
  {
    id:'rgb',project:'RGB2SIM',time:'0:39',source:'7541488885164548096',
    title:["RGB2SIM | How close can simulation get to reality?", "RGB2SIM｜仿真能有多接近真实世界？"],
    body:["From real-world RGB footage to a fully editable, simulation-ready 3D environment.\nThis time, I focused on the details that make a difference.\n\n💡 Dynamic headlights and volumetric lighting\n✨ Material fidelity and realistic reflections\n🎥 Multi-angle driving sequences\n📐 Quantitative reconstruction accuracy checks\n\nThe closer you look, the harder it gets to tell what's real.", "从实拍 RGB 视频出发，重建一个可自由编辑、能直接用于仿真的三维环境。\n这一次，我把精力放在了影响真实感的细节上。\n\n💡 动态车灯和体积光\n✨ 材质还原和逼真的反射\n🎥 多视角行车画面\n📐 重建精度的定量验证\n\n越仔细看，越难分清哪边是实拍。"],
    tags:"#rgb2sim #real2sim #autonomousdriving #simulation #3dreconstruction #digitaltwin",
  },
  {
    id:'city', project:'RGB2SIM', time:'0:31',
    title:['RGB2SIM | Reconstructing an urban street', 'RGB2SIM｜城区道路重建'],
    body:['What changes when the same street goes from sunshine to snow? I reconstructed this stretch of urban road from RGB footage, then varied the weather and lighting in the 3D scene.\n\nWatch the reflections under the cars in the rain, the overhead signs fading into fog, and the lane markings disappearing under snow. Reusing the road layout lets me design repeatable tests of how driving models respond to changes in visibility.', '同一条城区道路，从晴天到雨雪，哪些线索最先看不清？我用实拍 RGB 视频重建了这段城区道路，在同一个三维场景里切换天气和光照。\n\n留意雨天车底的倒影、雾中逐渐模糊的指路牌，以及被积雪覆盖的车道线。复用同一套路网，可以反复测试能见度变化如何影响驾驶模型的判断。']
  },
  {
    id:'weather', project:'Real2Sim · Weather', time:'0:11',
    title:['One road, seven simulated conditions', '同一条路，七种仿真天气与光照'],
    body:['I rebuilt this road as an editable 3D scene. The top left shows the original drive. In the other seven views I can switch between overcast skies, clear weather, daytime rain, dense fog, dusk, night and night rain without rebuilding the road.\n\nWatch the lane markings fade in fog and the tail lights reflect on wet pavement. I can replay the same route to test when a change in visibility starts to affect a driving decision.', '我把这段实拍道路重建为可编辑的三维场景。左上角是实拍，其余七格依次是阴天、晴天、白天大雨、浓雾、傍晚、夜间和夜间大雨。道路只需搭建一次，就能切换天气、时段和灯光。\n\n留意浓雾中逐渐消失的车道线，以及雨夜路面上的尾灯反光。同一条路线可以反复回放，不必等到下雨或起雾再采集，也能测试能见度变化会在什么时候影响模型决策。'],
    detail:['For an embodied navigation test, I would hold the floor plan, start and goal fixed, vary lighting or occlusion, and measure arrival rate, collisions and recovery attempts. The grid demonstrates scene control. It does not report policy performance.', '迁移到机器人导航时，我会固定室内布局、起点和目标，分别改变光照或遮挡，比较到达率、碰撞次数和恢复尝试次数。八宫格展示的是场景控制能力，尚未测量机器人策略的表现。']
  },
  {
    id:'sky', project:'SkyDive-Sim', time:'5:50', source:'7540076673044729856',
    title:["🚀 SkyDive-Sim | An AI-Native Simulation Platform with Full-Duplex Interaction", "🚀 SkyDive-Sim｜支持全双工交互的 AI 原生仿真平台"],
    body:["I'm currently developing SkyDive-Sim, an AI-powered simulation platform that enables real-time creation and manipulation of autonomous driving scenarios through natural conversation.\nThe agent can listen, observe, and execute actions while allowing users to interrupt and modify instructions on the fly.\n\n🎙️ Full-duplex voice interaction\n🚗 Dynamic traffic scenario generation and vehicle control\n🌍 AI-assisted scene editing and real-world map reconstruction\n👁️ Real-time multimodal perception and reasoning\n\nBuilt on CARLA, exploring how multimodal AI agents can accelerate simulation development and autonomous driving validation.\nStill a work in progress. More to come!", "我正在开发 SkyDive-Sim，一个由 AI 驱动的仿真平台。通过自然对话，就能实时创建和调整自动驾驶场景。\n智能体可以一边听、一边观察和执行操作，用户随时都能打断它、修改指令。\n\n🎙️ 全双工语音交互\n🚗 动态交通场景生成和车辆控制\n🌍 AI 辅助场景编辑与真实世界地图重建\n👁️ 实时多模态感知与推理\n\n我在 CARLA 上搭建了这个平台，探索多模态智能体如何加快仿真开发和自动驾驶验证。\n还在开发中，后续会继续分享！"],
    tags:"#skydivesim #fullduplexai #physicalai #autonomousdriving #multimodalai #aiagents #carla #simulation",
    detail:['I built the voice interface to edit a running simulation. For a controlled test, I hold the start pose and random seed fixed, remove one sign and compare the routes the vehicle actually takes.', '我做这套全双工语音接口，是为了在仿真运行时直接编辑场景。做对照实验时，我会固定起点和随机种子，只移除一块导向牌，再比较车辆实际走过的路线。']
  },
  {
    id:'harness',project:'VLA-Harness',time:'2:18',
    title:['Who takes control when the road is blocked?', '事故车挡住去路，谁来接管？'],
    body:['Two cars block the intersection. Watch the control indicator on the right as the vehicle stops. In this simulation, a cloud agent compares ways around the obstruction. An independent trajectory check gates each maneuver before the driving policy resumes.', '两辆车挡在路口。注意右侧的控制状态，车辆停下后，云端智能体开始比较绕行方案。在这段仿真里，每一段候选轨迹都要经过独立校验，车辆绕过障碍后再交还给驾驶模型。'],
    detail:['I designed the handoff between the onboard vision-language-action model and the cloud agent. Next I want to evaluate the whole recovery episode, including task completion, safety violations and the cost of tool calls.', '我设计了车端视觉语言动作模型（VLA）和云端智能体的控制权切换机制。下一步计划以一次完整的异常处置为单位，同时评估任务完成度、安全约束和工具调用成本。']
  },
  {
    id:'harness-garage',project:'VLA-Harness',time:'3:20',
    title:['When the garage aisle narrows, can the car back out?', '地库通道被占，车能沿原路退回来吗？'],
    body:['A yellow car sticks out into the aisle. At 1:30, the vehicle backs up along its recorded path. At 1:42, it follows the selected trajectory past the obstruction. Watch the control indicator at the top right and the white trace on the map below.', '黄色轿车占住了部分通道。看右上角的控制权和左下角的白色实驶轨迹。1:30，车辆沿刚走过的路线短距离倒车。1:42，车辆执行选定的轨迹，从障碍车旁绕过。'],
    detail:['I separated trajectory checks from execution so I could compare the agent’s proposed maneuver with the actual vehicle motion. This edited simulation replay combines multiple segments at different speeds. Navigation controls the final approach to elevator lobby 6 with the VLA bypassed.', '我把候选轨迹校验和实际执行分开记录，方便对照智能体的方案与车辆真正走过的路线。视频由多段仿真记录变速剪辑而成。最后驶向 6 号电梯厅时，由导航路线控车，VLA 处于旁路状态。']
  },
  {
    id:'reality',project:'Reality View',time:'0:31',
    title:['How does a street change as the camera rises?', '把相机从车后升到路口上空，会看见什么？'],
    body:['I’m developing Reality View, an offline prototype for reconstructing dynamic scenes from multi-camera driving footage. I’m studying how well it preserves the positions of moving vehicles as the virtual camera rises above traffic.\n\nHere I lift the camera from behind the car to seven meters above the avenue. At 0:17, watch the bus and the crosswalk from two heights and a moving orbit. The comparison shots pair each synthesized view with the 3D Gaussian splatting input and the real front camera.', '我正在开发 Reality View，用多路车载视频重建动态驾驶场景。目前我在用离线原型验证一个问题：当虚拟相机升到车流上方，画面中车辆的相对位置还能保持准确吗？\n\n这段演示从林荫道跟车开始，再把虚拟相机升到 7 米。第 17 秒开始，留意路口的公交车和斑马线，比较 7.5 米、12.5 米跟车视角和动态环绕下的遮挡变化。对照镜头里，左侧是合成视角，右侧是 3DGS 输入和实拍前视。'],
    detail:['I use calibrated cameras, depth and geometry to trace pixels back to the source views. I slowed the comparison shots to half speed to make changes along lane markings and vehicle edges easier to see.', '我结合相机标定、深度和几何先验，把像素追溯到实拍视角。对照片段以半速播放，方便观察车道线和车身边缘的变化。']
  },
  {
    id:'scan',project:'Real2Sim',time:'0:57',source:'7541006086938677248',
    title:["🚀 From v1 to v9.6 — Closing the Reality Gap", "🚀 从 v1 到 v9.6，缩小仿真与现实的差距"],
    body:["Remember the v1 reconstruction I shared earlier? Here’s how far it’s come.\nFrom real-world RGB footage to an editable, simulation-ready CARLA environment.\n\n✨ More realistic materials, reflections and dynamic headlights.\n📐 84.7% reduction in sign reprojection error (v9.5 → v9.6).\n📏 Ramp elevation drop: 4.43 m reconstructed vs. 4.41 m recorded.\n\n🎬 Watch the last few seconds. Can you still tell reality from simulation?", "还记得我之前分享的 v1 重建结果吗？来看看现在的效果。\n从实拍 RGB 视频出发，重建出可编辑、可直接用于仿真的 CARLA 环境。\n\n✨ 更逼真的材质、反射和动态车灯。\n📐 从 v9.5 到 v9.6，标牌重投影误差降低了 84.7%。\n📏 坡道落差，重建值 4.43 米，实测值 4.41 米。\n\n🎬 看看最后几秒，你还能分清实拍和仿真吗？"],
    tags:"#real2sim #carla #autonomousdriving #digitaltwin #physicalai",
  },
  {
    id:'garage',project:'Reality View',time:'0:28',
    title:['Inside a garage, what does the ceiling hide?', '拿掉地库顶板，能看清车与立柱的距离吗？'],
    body:['In Reality View, I’m also studying how occlusion affects reconstruction in tight spaces. When a pillar hides a parking line from one camera, can another view help recover its position?\n\nAt 0:12, I remove the ceiling in the reconstruction to look down from seven meters. Watch the pillars and parking lines in the side-by-side views. In the final shot I freeze the scene and move only the camera.', '我也在用 Reality View 研究狭窄空间里的遮挡问题。一根立柱挡住了某个镜头里的车位线，能否通过其他相机的画面还原它的位置？\n\n这段演示从低位跟车和车侧环绕开始，第 12 秒切到去顶后的 7 米俯视。对照实拍前视，看看立柱、车位线和车身的相对位置。最后一个镜头里，我固定了场景时间，只让相机绕车移动。'],
    detail:['The two half-speed comparisons show the synthesized view on the left, the 3D Gaussian splatting input above right and the original front camera below it. The front camera is a reference from a different viewpoint.', '两段半速对照中，左侧是合成视角，右上是 3DGS 输入，右下是同一时刻的实拍前视。实拍画面和合成画面的机位不同。']
  },
  {
    id:'earth', project:'The Wandering Earth 3 · Blender', time:'1:10', source:'7538594606503014401',
    title:['🚀 From a snowy mountain range to outer space, all in 70 seconds. 🌍','🚀 从雪山到太空，只用 70 秒。🌍'],
    body:[`Inspired by a Bilibili creator (偷偷成精的咸鱼) who recreated a sequence from The Wandering Earth 3 trailer using GPT-6.3-Astra and Blender, I decided to give it a try myself.
And it worked! 🎉

Using Codex and Blender, I successfully recreated the same 70-second sequence, combining procedural 3D modeling, camera trajectory reconstruction, texture reprojection, and cinematic compositing.
What fascinated me most was watching an AI agent autonomously write Blender scripts, render scenes, compare the results against the original footage, and iteratively refine them.

🎬 The video below shows four synchronized views:
🎞️ Reference — Original movie footage
🎨 Blender Composite — My recreation
🔷 Wireframe — Underlying 3D geometry
📹 Director’s View — Camera movement, trajectory, and field of view within the 3D scenes`,
    `看到 B 站 UP 主「偷偷成精的咸鱼」用 GPT-6.3-Astra 和 Blender 复现《流浪地球 3》预告片中的一段镜头，我也决定试一试。
还真做成了！🎉

我用 Codex 和 Blender 复现了同一段 70 秒的镜头，结合了程序化三维建模、相机轨迹重建、纹理重投影和影视合成。
最让我着迷的是，看着 AI 智能体自己编写 Blender 脚本、渲染场景，再把结果和原片逐一对比，反复调整。

🎬 下面四个视角同步播放
🎞️ 原片参考 — 预告片画面
🎨 Blender 合成 — 我的复现效果
🔷 线框 — 底层三维几何结构
📹 导演视角 — 三维场景中的相机运动、轨迹和取景范围`],
    detail:[`There’s still room for improvement, particularly in atmospheric effects, lighting, and geometric details. But seeing how far AI agents can take a complex 3D production workflow is genuinely exciting.
It makes me wonder how much of the traditional VFX production pipeline AI agents will be able to handle in the near future. 🤖
Huge credit to the original Bilibili creator for the inspiration! 🙌`,
    `大气效果、灯光和几何细节还有提升空间。看到 AI 智能体已经能完成这么复杂的三维制作流程，真的很兴奋。
这也让我好奇，未来几年，传统影视特效制作中的哪些环节能交给 AI 智能体？🤖
特别感谢 B 站 UP 主「偷偷成精的咸鱼」带来的灵感！🙌`],
    tags:'#ai #openai #codex #blender #aiagents #computergraphics #vfx #generativeai #thewanderingearth3'
  }
];
const avatar = 'assets/profile/bo-xu-avatar.jpeg';
const pair = ([en,cn],tag='p') => `<${tag} data-cn="${cn}">${en}</${tag}>`;
document.querySelector('#posts').innerHTML = notes.map(n=>`
  <article id="${n.id}">
    <div class="by"><img src="${avatar}" alt=""><div>Bo Xu<small>${n.project} · 2026</small></div>
      <button data-share="${n.id}" data-cn="复制链接">Copy link</button></div>
    ${pair(n.title,'h3')}${pair(n.body)}
    <div class="player">
      <video playsinline preload="none"  controls poster="assets/feed/${n.id}.jpg${n.project==="Reality View"?"?v=2":""}" src="assets/feed/${n.id}.mp4${n.project==="Reality View"?"?v=2":""}" aria-label="${n.project} demo"></video>
      <button aria-label="Play ${n.project}"><span>▶</span><small>${n.time}</small></button>
    </div>
    ${n.id==='city'?'<div><button class="source" data-seek="11" data-cn="0:11 夜景">0:11 Night</button><button class="source" data-seek="13" data-cn="0:13 雨天">0:13 Rain</button><button class="source" data-seek="19" data-cn="0:19 浓雾">0:19 Fog</button><button class="source" data-seek="25" data-cn="0:25 雪景">0:25 Snow</button></div>':''}
    ${n.id==='weather'?'<div class="weather-links"><a class="source" href="assets/feed/weather.jpg" target="_blank" rel="noopener" data-cn="放大查看八宫格 ↗">Full-resolution grid ↗</a><a class="source" href="#atlas" data-cn="Atlas 评测方法 ↑">Atlas evaluation ↑</a></div>':''}
    ${n.id==='reality'?'<div><button class="source" data-seek="6" data-cn="0:06 俯视对照">0:06 Overhead comparison</button><button class="source" data-seek="17" data-cn="0:17 路口多视角">0:17 Intersection views</button></div>':''}
    ${n.id==='garage'?'<div><button class="source" data-seek="12" data-cn="0:12 地库去顶">0:12 Cutaway</button><button class="source" data-seek="24" data-cn="0:24 定格环绕">0:24 Frozen orbit</button></div>':''}
    ${n.id==='sky'?'<div><button class="source" data-seek="174" data-cn="2:54 添加高架桥">2:54 Add an overpass</button><button class="source" data-seek="215" data-cn="3:35 切换地库">3:35 Garage</button><button class="source" data-seek="303" data-cn="5:03 行人突现">5:03 Pedestrian</button></div>':''}
    ${n.id==='harness'?'<button class="source" data-seek="78" data-cn="1:18 路口绕行决策">1:18 Detour planning</button>':''}
    ${n.id==='harness'?'<a class="source" href="#harness-garage" data-cn="看地库恢复案例 ↓">Garage recovery ↓</a>':''}
    ${n.id==='harness-garage'?'<button class="source" data-seek="90" data-cn="▶ 1:30 看历史回退">▶ 1:30 Watch the reverse maneuver</button>':''}
    ${n.id==='earth'?'<div><button class="source" data-seek="22" data-cn="0:22 查看导演机位">0:22 Camera path</button><a class="source" href="https://www.bilibili.com/video/BV1nryMzpEQA/" data-cn="灵感来源 · 偷偷成精的咸鱼 ↗">Inspiration · 偷偷成精的咸鱼 ↗</a></div>':''}
    ${n.tags? `<small class="tags">${n.tags}</small>`:''}
    ${n.detail?`<details><summary data-cn="实验笔记">Experiment notes</summary>${pair(n.detail)}</details>`:''}
    <a class="source" href="assets/feed/${n.id}.mp4${n.project==="Reality View"?"?v=2":""}" download="${n.id}.mp4" data-cn="下载完整视频 ↓">Download video ↓</a>
    ${n.source?`<a class="source" href="https://www.linkedin.com/feed/update/urn:li:activity:${n.source}/" data-cn="领英原帖 ↗">LinkedIn post ↗</a>`:''}
  </article>`).join('');
document.querySelectorAll('video').forEach(v=>{
  const overlay=v.nextElementSibling;
  overlay.onclick=()=>v.play().catch(()=>overlay.hidden=true);
  v.onplay=()=>{
    overlay.hidden=true;
    document.querySelectorAll('video').forEach(other=>{if(other!==v)other.pause()});
  };
  v.onended=()=>overlay.hidden=false;
});
document.querySelectorAll('[data-share]').forEach(btn=>btn.onclick=()=>{
  const url=new URL('#'+btn.dataset.share,location.href);
  copyText(url.href).then(()=>showToast(document.documentElement.lang==='en'?'Link copied':'链接已复制')).catch(()=>prompt('URL',url.href));
});
function setLanguage(cn){
  document.documentElement.lang=cn?'zh-CN':'en';
  document.querySelectorAll('[data-cn]').forEach(el=>{
    el.dataset.en??=el.textContent;
    el.textContent=cn?el.dataset.cn:el.dataset.en;
  });
  document.querySelector('#lang').textContent=cn?'EN':'中文';
}
document.querySelector('#lang').onclick=()=>{
  const cn=document.documentElement.lang==='en';
  setLanguage(cn);
  const url=new URL(location.href);
  url.searchParams.set('lang',cn?'zh':'en');
  history.replaceState(null,'',url);
};
setLanguage(new URLSearchParams(location.search).get('lang')==='zh');

document.querySelectorAll('[data-seek]').forEach(btn=>btn.onclick=()=>{
  const video=btn.closest('article').querySelector('video');
  const seek=()=>{video.currentTime=Number(btn.dataset.seek)};
  if(video.readyState) seek();
  else video.addEventListener('loadedmetadata',seek,{once:true});
  video.play().catch(()=>video.nextElementSibling.hidden=true);
});

function revealAtlas(){
  if(location.hash==='#atlas') document.getElementById('atlas').open=true;
}
addEventListener('hashchange',revealAtlas);
document.querySelectorAll('a[href="#atlas"]').forEach(a=>a.addEventListener('click',()=>document.getElementById('atlas').open=true));
revealAtlas();
