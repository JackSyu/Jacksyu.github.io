const notes = [
  {
    id:'sky', project:'SkyDive-Sim', time:'5:50', source:'7540624771714031616',
    title:['Can I interrupt the simulator mid-sentence?', '智能体说到一半，能打断它吗？'],
    body:['I asked the agent to describe the road, then cut in at 0:13 to switch cameras. A few seconds later, I added three signs and changed just the second one. The agent has to keep track of what “the second one” means as the scene changes.', '我先让智能体描述路况，在第 13 秒打断它，切到跟车视角。接着，我让它加三块路牌，再把「第二块」改成限速 30。场景在变，智能体得记住我说的「第二块」指的是哪个对象。'],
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
    id:'reality',project:'Reality View',time:'0:03',loop:true,
    title:['What would the intersection look like from above?', '如果把相机移到路口上方，会看到什么？'],
    body:['I reconstructed a moving intersection from onboard cameras and rendered this orbit. Watch the edges of the bus as the viewpoint shifts. A moving camera reveals surfaces that were hidden in the original views.', '我用多路车载影像重建了这个有车流的路口，再从空中绕拍。留意公交车边缘，随着虚拟相机移动，原来被挡住的区域逐渐露出来。'],
    detail:['In my offline prototype I combine camera calibration, depth and geometry to trace rendered pixels back to source views. The question is where the cameras supply evidence and where the renderer has to fill a gap.', '在离线原型中，我结合相机标定、深度和几何先验，把渲染像素追溯到实拍视角，检查哪些区域有观测依据，哪些区域只能靠推断补全。']
  },
  {
    id:'scan',project:'Real2Sim',time:'0:57',source:'7541006086938677248',
    title:['A garage ramp measured 4.41 m. My reconstruction gave 4.43 m.', '坡道实测落差 4.41 米，重建结果是 4.43 米'],
    body:['A convincing render can still be the wrong size. I rebuilt a garage from RGB video in CARLA, then checked the drop from B3 to B4 against the recorded vehicle poses. On this ramp the difference was two centimeters.', '画面看着像，尺寸也对吗？我从 RGB 视频重建了一个可在 CARLA 中驾驶的地库，用实车位姿记录核对 B3 到 B4 的落差。这一段坡道相差两厘米。']
  },
  {
    id:'garage',project:'Reality View',time:'0:03',loop:true,
    title:['Freeze the car. Move the camera.', '定住车，只移动相机'],
    body:['I held one moment in the garage and moved the viewpoint around the car. Watch the parking lines beside the pillars. Holding time fixed helps isolate what changes with viewpoint alone.', '我固定了地库里的一个时刻，让视点绕车移动。可以盯着立柱旁的车位线看。把时间固定下来，就能单独检查视角变化带来的遮挡和几何偏差。']
  },
  {
    id:'rgb',project:'RGB2SIM',time:'0:39',source:'7541488885164548096',
    title:['Headlights put the reconstruction to the test', '打开车灯，看看重建经不经得起推敲'],
    body:['I drove through the reconstructed garage with the headlights on. Follow the light across the concrete and the reflections on the car as the viewing angle changes. These are details I can miss in a still frame.', '我让车开着灯驶过重建的地库。注意光束扫过混凝土墙面的过程，再看车身反光如何随视角变化。这些细节在单帧里很容易被忽略。']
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
      <video playsinline preload="none" ${n.loop?'loop muted':''} controls poster="assets/feed/${n.id}.jpg" src="assets/feed/${n.id}.mp4" aria-label="${n.project} demo"></video>
      <button aria-label="Play ${n.project}"><span>▶</span><small>${n.time}</small></button>
    </div>
    ${n.id==='sky'?'<div><button class="source" data-seek="174" data-cn="2:54 添加高架桥">2:54 Add an overpass</button><button class="source" data-seek="215" data-cn="3:35 切换地库">3:35 Garage</button><button class="source" data-seek="303" data-cn="5:03 行人突现">5:03 Pedestrian</button></div>':''}
    ${n.id==='harness'?'<button class="source" data-seek="78" data-cn="1:18 路口绕行决策">1:18 Detour planning</button>':''}
    ${n.id==='harness'?'<a class="source" href="#harness-garage" data-cn="看地库恢复案例 ↓">Garage recovery ↓</a>':''}
    ${n.id==='harness-garage'?'<button class="source" data-seek="90" data-cn="▶ 1:30 看历史回退">▶ 1:30 Watch the reverse maneuver</button>':''}
    ${n.detail?`<details><summary data-cn="实验笔记">Experiment notes</summary>${pair(n.detail)}</details>`:''}
    <a class="source" href="assets/feed/${n.id}.mp4" download="${n.id}.mp4" data-cn="下载完整视频 ↓">Download video ↓</a>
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
