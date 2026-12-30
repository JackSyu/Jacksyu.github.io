    const publications = [
      {
        title: "Normalizing Flows are Capable Trajectory Planners",
        link: "https://neurips.cc/virtual/2026/poster/151040",
        image: "assets/papers/bidrive.jpg",
        authors: "Zhaohui Wang, <b>Bo Xu</b>, Yingzhi Tang, He Liu, Chen Bai",
        venue: "NeurIPS 2026", year: 2026, category: "Autonomous Driving",
        badge: "BiDrive",
        desc: "BiDrive uses normalizing flows to generate multiple driving trajectories in one forward pass and score them by exact likelihood."
      },
      {
        title: "Balancing Accuracy and Diversity: Evolving Anchor Matching for Video Temporal Grounding",
        link: "https://cmsworkshops.com/ICASSP2026/view_paper.php?PaperNum=16795",
        image: "assets/papers/eam-vtg.jpg",
        authors: "Xiaolong Sun, <b>Bo Xu</b>, Ziyi Liu, Cheng Lu",
        venue: "ICASSP 2026",
        year: 2026,
        category: "Temporal Grounding",
        badge: "VIDEO TEMPORAL GROUNDING",
        desc: "A matching strategy for video temporal grounding that balances localization accuracy and prediction diversity through evolving anchors."
      },
      {
        title: "NavigScene: Bridging Local Perception and Global Navigation for Beyond-Visual-Range Autonomous Driving",
        link: "https://arxiv.org/abs/2507.05227",
        image: "assets/papers/navigscene.jpg",
        authors: "Qucheng Peng, Chen Bai, Guoxiang Zhang, <b>Bo Xu</b>, Xiaotong Liu, Xiaoyin Zheng, Chen Chen, Cheng Lu",
        venue: "ACM Multimedia 2025",
        year: 2025,
        category: "Autonomous Driving",
        badge: "AUTONOMOUS DRIVING",
        desc: "Bridges local visual perception and global navigation context for beyond-visual-range autonomous driving intelligence."
      },
      {
        title: "Privileged Prior Information Distillation for Image Matting",
        link: "https://ojs.aaai.org/index.php/AAAI/article/view/28198",
        image: "assets/papers/ppid-im.jpg",
        authors: "Cheng Lyu, Jiake Xie, <b>Bo Xu</b>, Cheng Lu, Han Huang, Xin Huang, Ming Wu, Chuang Zhang, Yong Tang",
        venue: "AAAI 2024",
        year: 2024,
        category: "Matting",
        badge: "IMAGE MATTING",
        desc: "Transfers privileged prior information to improve trimap-free image matting on challenging foreground structures."
      },
      {
        title: "SDNet: An Extremely Efficient Portrait Matting Model via Self-Distillation",
        link: "https://openaccess.thecvf.com/content/WACV2024/html/Li_SDNet_An_Extremely_Efficient_Portrait_Matting_Model_via_Self-Distillation_WACV_2024_paper.html",
        image: "assets/papers/sdnet.jpg",
        authors: "Ziwen Li, <b>Bo Xu</b>, Jiake Xie, Yong Tang, Cheng Lu",
        venue: "WACV 2024",
        year: 2024,
        category: "Matting",
        badge: "IMAGE MATTING",
        desc: "An efficient portrait matting model emphasizing high-quality alpha prediction under limited compute budgets."
      },
      {
        title: "KD-Former: Transformer Knowledge Distillation for Image Matting",
        link: "https://ieeexplore.ieee.org/document/10447955/",
        image: "assets/papers/kdformer.jpg",
        authors: "Ziwen Li, <b>Bo Xu</b>, Cheng Lu",
        venue: "ICASSP 2024",
        year: 2024,
        category: "Matting",
        badge: "IMAGE MATTING",
        desc: "A transformer-specific knowledge distillation framework for lightweight yet accurate image matting."
      },
      {
        title: "Ultra Real-Time Portrait Matting via Parallel Semantic Guidance",
        link: "https://ieeexplore.ieee.org/document/10097034/",
        image: "assets/papers/urtpm.jpg",
        authors: "Xin Huang, Jiake Xie, <b>Bo Xu</b>, Han Huang, Ziwen Li, Cheng Lu, Yandong Guo, Yong Tang",
        venue: "ICASSP 2023",
        year: 2023,
        category: "Matting",
        badge: "IMAGE MATTING",
        desc: "An ultra-light portrait matting framework with parallel semantic guidance for real-time low-power deployment."
      },
      {
        title: "Video Object Matting via Hierarchical Space-Time Semantic Guidance",
        link: "https://openaccess.thecvf.com/content/WACV2023/html/Wang_Video_Object_Matting_via_Hierarchical_Space-Time_Semantic_Guidance_WACV_2023_paper.html",
        image: "assets/papers/vom-hst.jpg",
        authors: "Yumeng Wang, <b>Bo Xu</b>, Ziwen Li, Han Huang, Cheng Lu, Yandong Guo",
        venue: "WACV 2023",
        year: 2023,
        category: "Matting",
        badge: "VIDEO MATTING",
        desc: "Introduces hierarchical space-time semantic guidance for temporally robust video object matting."
      },
      {
        title: "Situational Perception Guided Image Matting",
        link: "https://dl.acm.org/doi/10.1145/3503161.3548036",
        image: "assets/papers/spg-im.jpg",
        authors: "<b>Bo Xu</b>, Jiake Xie, Han Huang, Ziwen Li, Cheng Lu, Yong Tang, Yandong Guo",
        venue: "ACM Multimedia 2022",
        year: 2022,
        category: "Matting",
        badge: "IMAGE MATTING",
        desc: "Mitigates annotation subjectivity and improves image matting through situational perception guidance."
      },
      {
        title: "SDETR: Attention-Guided Salient Object Detection with Transformer",
        link: "https://ieeexplore.ieee.org/document/9746367/",
        image: "assets/papers/sdetr.jpg",
        authors: "Guanze Liu, <b>Bo Xu</b>, Han Huang, Cheng Lu, Yandong Guo",
        venue: "ICASSP 2022",
        year: 2022,
        category: "Detection",
        badge: "SALIENT OBJECT DETECTION",
        desc: "A two-stage predict-refine transformer framework for salient object detection with improved boundary details."
      },
      {
        title: "Deep Two-Stream Video Inference for Human Body Pose and Shape Estimation",
        link: "https://openaccess.thecvf.com/content/WACV2022/html/Li_Deep_Two-Stream_Video_Inference_for_Human_Body_Pose_and_Shape_WACV_2022_paper.html",
        image: "assets/papers/dts-vibe.jpg",
        authors: "Ziwen Li, <b>Bo Xu</b>, Han Huang, Cheng Lu, Yandong Guo",
        venue: "WACV 2022",
        year: 2022,
        category: "Pose",
        badge: "3D HUMAN UNDERSTANDING",
        desc: "A two-stream video inference framework for stable human body pose and shape estimation from RGB videos."
      },
      {
        title: "Virtual Multi-Modality Self-Supervised Foreground Matting for Human-Object Interaction",
        link: "https://openaccess.thecvf.com/content/ICCV2021/html/Xu_Virtual_Multi-Modality_Self-Supervised_Foreground_Matting_for_Human-Object_Interaction_ICCV_2021_paper.html",
        image: "assets/papers/vmfm.jpg",
        authors: "<b>Bo Xu</b>, Han Huang, Cheng Lu, Ziwen Li, Yandong Guo",
        venue: "ICCV 2021",
        year: 2021,
        category: "Matting",
        badge: "FOREGROUND MATTING",
        desc: "Uses virtual multi-modality and self-supervised learning for human-object interaction foreground matting."
      },
      {
        title: "Discriminative Multi-Modality Speech Recognition",
        link: "https://openaccess.thecvf.com/content_CVPR_2020/html/Xu_Discriminative_Multi-Modality_Speech_Recognition_CVPR_2020_paper.html",
        image: "assets/papers/dmsr.jpg",
        authors: "<b>Bo Xu</b>, Cheng Lu, Yandong Guo, Jacob Wang",
        venue: "CVPR 2020",
        year: 2020,
        category: "Speech",
        badge: "AUDIO-VISUAL SPEECH",
        desc: "A discriminative audio-visual framework for robust multi-modality speech recognition under noisy conditions."
      },
      {
        title: "Watch to Listen Clearly: Visual Speech Enhancement Driven Multi-Modality Speech Recognition",
        link: "https://openaccess.thecvf.com/content_WACV_2020/html/Xu_Watch_to_Listen_Clearly_Visual_Speech_Enhancement_Driven_Multi-modality_Speech_WACV_2020_paper.html",
        image: "assets/papers/watch2listen.jpg",
        authors: "<b>Bo Xu</b>, Jacob Wang, Cheng Lu, Yandong Guo",
        venue: "WACV 2020",
        year: 2020,
        category: "Speech",
        badge: "AUDIO-VISUAL SPEECH",
        desc: "Uses visual speech enhancement to improve multimodal speech recognition in noisy acoustic environments."
      }
    ];

    const pubGrid = document.getElementById('pubGrid');
    const buttons = document.querySelectorAll('.filter-btn');
    const thumbnailVersion = '20260701-real-thumbnails';
    const citationKeys = {
      "Normalizing Flows are Capable Trajectory Planners": "wang2026bidrive",
      "Balancing Accuracy and Diversity: Evolving Anchor Matching for Video Temporal Grounding": "sun2026balancing",
      "NavigScene: Bridging Local Perception and Global Navigation for Beyond-Visual-Range Autonomous Driving": "peng2025navigscene",
      "Privileged Prior Information Distillation for Image Matting": "lyu2024privileged",
      "SDNet: An Extremely Efficient Portrait Matting Model via Self-Distillation": "li2024sdnet",
      "KD-Former: Transformer Knowledge Distillation for Image Matting": "li2024kdformer",
      "Ultra Real-Time Portrait Matting via Parallel Semantic Guidance": "huang2023ultra",
      "Video Object Matting via Hierarchical Space-Time Semantic Guidance": "wang2023video",
      "Situational Perception Guided Image Matting": "xu2022situational",
      "SDETR: Attention-Guided Salient Object Detection with Transformer": "liu2022sdetr",
      "Deep Two-Stream Video Inference for Human Body Pose and Shape Estimation": "li2022deep",
      "Virtual Multi-Modality Self-Supervised Foreground Matting for Human-Object Interaction": "xu2021virtual",
      "Discriminative Multi-Modality Speech Recognition": "xu2020discriminative",
      "Watch to Listen Clearly: Visual Speech Enhancement Driven Multi-Modality Speech Recognition": "xu2020watch"
    };

    function plainAuthors(authors) {
      return authors.replace(/<\/?b>/g, '').split(',').map(a => a.trim()).filter(Boolean).join(' and ');
    }

    function bibtexFor(p) {
      const venue = p.venue.replace(/\s+\d{4}$/, '');
      return `@inproceedings{${citationKeys[p.title]},\n` +
        `  title={${p.title}},\n` +
        `  author={${plainAuthors(p.authors)}},\n` +
        `  booktitle={${venue}},\n` +
        `  year={${p.year}},\n` +
        `  url={${p.link}}\n` +
        `}`;
    }

    function showToast(message) {
      let toast = document.querySelector('.bib-toast');
      if (!toast) {
        toast = document.createElement('div');
        toast.className = 'bib-toast';
        document.body.appendChild(toast);
      }
      toast.textContent = message;
      toast.classList.add('show');
      window.clearTimeout(showToast.timer);
      showToast.timer = window.setTimeout(() => toast.classList.remove('show'), 1800);
    }

    function copyText(text) {
      if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
      const el = document.createElement('textarea');
      el.value = text;
      el.setAttribute('readonly', '');
      el.style.position = 'fixed';
      el.style.opacity = '0';
      document.body.appendChild(el);
      el.select();
      const copied = document.execCommand('copy');
      document.body.removeChild(el);
      return copied ? Promise.resolve() : Promise.reject();
    }

    function render(filter = 'All') {
      buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===filter)));
      const items = filter === 'All' ? publications : publications.filter(p => p.category === filter);
      pubGrid.innerHTML = items.sort((a,b)=>b.year-a.year).map(p => `
        <article class="pub-card">
          <div class="thumb"><img src="${p.image}?v=${thumbnailVersion}" alt="${p.title} thumbnail" loading="lazy"></div>
          <div class="pub-content">
            <div class="pub-meta"><span class="badge">${p.badge}</span><span class="year">${p.year}</span></div>
            <h3 class="pub-title"><a href="${p.link}" target="_blank" rel="noopener noreferrer">${p.title}</a></h3>
            <div class="authors">${p.authors}</div>
            <div class="venue">${p.venue}</div>
            <div class="desc">${p.desc}</div>
            <div class="pub-links">
              <a class="pub-link" href="${p.link}" target="_blank" rel="noopener noreferrer">${p.badge==='BiDrive'?'NeurIPS ↗':'Paper ↗'}</a>
              <button class="pub-link" type="button" data-bibtex-key="${citationKeys[p.title]}">BibTeX</button>
            </div>
          </div>
        </article>
      `).join('');
    }
    pubGrid.addEventListener('click', event => {
      const btn = event.target.closest('button[data-bibtex-key]');
      if (!btn) return;
      const paper = publications.find(p => citationKeys[p.title] === btn.dataset.bibtexKey);
      if (!paper) return;
      copyText(bibtexFor(paper)).then(() => showToast('BibTeX copied')).catch(()=>prompt('BibTeX',bibtexFor(paper)));
    });
    buttons.forEach(btn => btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      render(btn.dataset.filter);
    }));
    render();

// One primary topic per post. Paper topics come from the publication records.
const videoFields = [
  ['Simulation','仿真与场景重建',['rgb','city','weather','sky','scan']],
  ['Driving recovery','驾驶异常恢复',['harness','harness-garage']],
  ['Novel view synthesis','新视角合成',['reality','garage']],
  ['3D animation','三维动画',['earth']]
];
const videoNames = {
  rgb:['Garage','地库'], city:['Urban street','城区道路'],
  harness:['Road','道路'], 'harness-garage':['Garage','地库'],
  reality:['Street','街景'],garage:['Garage','地库']
};
const chart = document.querySelector('#bars');
const videoIndex = document.querySelector('#videos');
const modes = document.querySelectorAll('.switch button');
function renderFields(){
  const cn=document.documentElement.lang==='zh-CN';
  const skills=modes[2].getAttribute('aria-pressed')==='true';
  document.querySelector('#method').hidden=skills;
  if(skills){
    const evidence=[
      ['Closed-loop evaluation','闭环仿真评测','Atlas','atlas'],
      ['Weather variation','天气与光照控制','Real2Sim','weather'],
      ['Interactive simulation','交互式仿真','SkyDive-Sim','sky'],
      ['Scene reconstruction','场景重建','RGB2SIM','rgb'],
      ['Agent recovery','智能体异常恢复','VLA-Harness','harness-garage'],
      ['Novel view synthesis','新视角合成','Reality View','reality'],
      ['Trajectory planning','轨迹规划','BiDrive','publications'],
      ['Image & video matting','图像与视频抠图','ICCV · AAAI','Matting'],
      ['Audio-visual speech','视听语音识别','CVPR','Speech']
    ];
    chart.innerHTML=evidence.map(([en,zh,proof,key])=>{
      const filter=[...buttons].find(b=>b.dataset.filter===key);
      return `<a class="skill" href="#${filter?'publications':key}" data-key="${key}"><span>${cn?zh:en}</span><time>${proof} ↗</time></a>`;
    }).join('');
    chart.querySelectorAll('.skill').forEach(a=>a.onclick=()=>{
      if(a.dataset.key==='atlas') document.querySelector('#atlas').open=true;
      const filter=[...buttons].find(b=>b.dataset.filter===a.dataset.key);
      if(filter)filter.click();
      else if(a.dataset.key==='publications')buttons[0].click();
    });
    return;
  }
  const papers=modes[1].getAttribute('aria-pressed')==='true';
  const groups=papers ? [...buttons].slice(1).map(b=>[
    b.dataset.en,b.dataset.cn,publications.filter(p=>p.category===b.dataset.filter),b
  ]).sort((a,b)=>b[2].length-a[2].length) : videoFields;
  const total=papers?publications.length:notes.length;
  chart.replaceChildren();
  groups.forEach(([en,zh,items,filter])=>{
    const row=document.createElement('button');
    row.className='bar';
    row.innerHTML=`<span>${cn?zh:en}</span><strong>${items.length} / ${total}</strong><i><i style="width:${100*items.length/total}%"></i></i>`;
    const list=document.createElement('div');
    if(filter){
      row.onclick=()=>{
        filter.click();
        location.hash='publications';
        document.querySelector('#publications').scrollIntoView();
        filter.focus({preventScroll:true});
      };
    }else{
      list.hidden=true;
      row.setAttribute('aria-expanded','false');
      items.forEach(id=>list.append(videoIndex.querySelector('a[href="#'+id+'"]').cloneNode(true)));
      row.onclick=()=>{
        list.hidden=!list.hidden;
        row.setAttribute('aria-expanded',String(!list.hidden));
      };
    }
    chart.append(row,list);
  });
}
function updateSidebar(){
  const cn=document.documentElement.lang==='zh-CN';
  videoIndex.innerHTML=notes.map(n=>{
    const topic=videoNames[n.id];
    const name=n.id==='weather'&&cn?'Real2Sim · 天气':n.id==='earth'?(cn?'流浪地球 3':'The Wandering Earth 3'):n.project;
    return `<a href="#${n.id}">${name}${topic?' · '+topic[+cn]:''}<time>${n.time}</time></a>`;
  }).join('');
  modes[0].textContent=cn?notes.length+' 条视频':'Videos ('+notes.length+')';
  modes[1].textContent=cn?publications.length+' 篇论文':'Papers ('+publications.length+')';
  renderFields();
}
modes.forEach(mode=>mode.onclick=()=>{
  modes.forEach(b=>b.setAttribute('aria-pressed',String(mode===b)));
  renderFields();
});
document.querySelector('#lang').addEventListener('click',updateSidebar);
document.querySelectorAll('a[href="#publications"]').forEach(link=>link.addEventListener('click',()=>buttons[0].click()));
updateSidebar();
