const $=id=>document.getElementById(id);
// Curated from the four public repository READMEs, reviewed 2026-12-10.
const fallbackProjects=[
  {
    "title": "Spectra",
    "file": "Spectra",
    "video": "https://youtu.be/294eHxqn13Y",
    "desc": "From raw radio captures to readable signals. A Python platform for detecting, classifying and demodulating RF signals.",
    "tags": "PYTHON / NUMPY / PYSIDE6",
    "category": "RF & SIGNAL ANALYSIS",
    "notes": "THE IDEA\nMake complex radio captures easier to investigate through one signal-analysis workflow.\n\nWHAT IT DOES\nLoads IQ and WAV recordings, detects candidate signals, estimates signal parameters and identifies modulation types such as BPSK, QPSK and 16-QAM. The processing chain supports synchronization, demodulation and bit-error measurement against reference data.\n\nINSIDE THE BUILD\nA PySide6 desktop interface, command-line tools and a Python API expose the same processing pipeline. Visualizations, configurable error-correction decoding and JSON, CSV and HTML reports help inspect and document results.\n\nPROJECT STAGE\nAn engineering prototype tested primarily with synthetic signals. Real-world receiver validation remains a separate step.",
    "url": "https://github.com/sumehrashaikh/Spectra"
  },
  {
    "title": "EaseMe",
    "file": "easeme",
    "desc": "A space for students to pause and reflect, bringing conversational support, personal journaling and mood insights into one app.",
    "tags": "REACT / TYPESCRIPT / NODE.JS",
    "category": "STUDENT WELLBEING",
    "notes": "THE IDEA\nCreate an approachable wellbeing app where students can reflect on their day and explore their emotions.\n\nWHAT IT DOES\nCombines an interactive chatbot, journaling and mood analytics, with authentication for accessing the app. These features bring conversation and personal reflection into a single experience.\n\nMY WORK\nBuilt the full-stack application with React and TypeScript on the frontend, and Node.js, Express and Prisma ORM on the backend.",
    "url": "https://github.com/sumehrashaikh/easeme"
  },
  {
    "title": "Smart Roster",
    "file": "smartroster",
    "desc": "A team-planning dashboard that turns availability, leave and staffing rules into monthly rosters, with clear warnings when coverage falls short.",
    "tags": "PYTHON / FLASK / SQLITE",
    "category": "WORKFORCE PLANNING",
    "notes": "THE IDEA\nMake monthly staff planning easier to review across multiple brands, processes and teams.\n\nWHAT IT DOES\nGenerates schedules around weekly offs, holidays, approved leave and manager overrides. Validation flags understaffed days and overlapping assignments so managers can resolve problems before publishing a roster.\n\nBEYOND SCHEDULING\nIncludes an employee directory, calendar views, task assignment, progress tracking, roster approvals and CSV task exports. Managers, employees and company users have different workspaces.\n\nMY WORK\nBuilt the application with Flask and SQLite, connecting a relational data model to scheduling logic and the dashboard interface.",
    "url": "https://github.com/sumehrashaikh/smartroster"
  },
  {
    "title": "RAGify",
    "file": "RAGify",
    "desc": "Ask questions about PDF content through a conversational interface. My contribution focused on the React frontend for this document Q&A project.",
    "tags": "REACT / FRONTEND CONTRIBUTION",
    "category": "DOCUMENT Q&A",
    "notes": "THE IDEA\nHelp users find answers within PDF documents through a question-and-answer experience.\n\nHOW THE PROJECT WORKS\nThe retrieval pipeline splits a document into chunks, creates embeddings and searches a vector database for relevant passages. Those passages are sent with the question to a language model to generate an answer using the retrieved context.\n\nMY CONTRIBUTION\nContributed the React frontend for this collaborative project. The repository describes React and FastAPI integration; the retrieval and language-model pipeline belong to the wider project.\n\nCREDIT\nThis repository is a fork of sajidshaikhh007-cmyk/RAGify.",
    "url": "https://github.com/sumehrashaikh/RAGify"
  }
];
let tracks=fallbackProjects,index=0,timer;
function render(){
 const p=tracks[index];
 $('title').textContent=p.title;$('description').textContent=p.desc;$('tags').textContent=p.tags;$('filename').textContent=p.file;document.querySelector('.selected').textContent=p.category;
 $('counter').textContent=String(index+1).padStart(2,'0')+' / '+String(tracks.length).padStart(2,'0');
 $('trackno').textContent='TRACK '+String(index+1).padStart(2,'0');
 $('fill').style.width=((index+1)/tracks.length*100)+'%';$('knob').style.left=Math.min(97,(index+1)/tracks.length*100-1)+'%';
 $('project-video').hidden=!p.video;
 if(p.video)$('project-video').href=p.video;
 $('project-link').href=p.url;$('project-link').setAttribute('aria-label','View '+p.title+' on GitHub');
 $('art').style.filter='hue-rotate('+(index*45)+'deg)';
 ['prev','next','play'].forEach(id=>$(id).disabled=tracks.length<2);
}
function step(n){index=(index+n+tracks.length)%tracks.length;render()}
$('next').onclick=()=>step(1);$('prev').onclick=()=>step(-1);
const playArt=$('play').innerHTML;
$('play').onclick=()=>{if(timer){clearInterval(timer);timer=null;$('play').innerHTML=playArt;$('play').setAttribute('aria-label','Play project slideshow')}else{timer=setInterval(()=>step(1),6000);$('play').textContent='Ⅱ';$('play').setAttribute('aria-label','Pause project slideshow')}};
function modal(t,p){$('resume-options').hidden=true;$('dialog-title').textContent=t;$('dialog-copy').textContent=p;$('dialog').showModal()}
$('notes').onclick=()=>modal(tracks[index].title,tracks[index].notes);
$('close').onclick=()=>$('dialog').close();
$('info').onclick=()=>modal('PROJECT PLAYER','Browse my public GitHub repositories with the arrows. View code opens the selected repository. Play cycles through the collection.');
$('resume').onclick=()=>{modal('MY RESUME','Download a PDF copy or view my resume on Google Docs.');$('resume-options').hidden=false;};
// Keep reviewed portfolio copy available offline and independent of API limits.
render();
const flower='<svg viewBox="0 0 16 40"><path d="M7 11h2v29H7M3 22h4v2H3v-4H1v-2h2m6 9h4v-2h2v-2h-2v2H9" fill="#62856c"/><path d="M5 0h6v3h3v3h2v5h-3v3h-3v2H5v-3H2v-3H0V5h3V2h2" fill="COLOR"/><path d="M6 6h5v5H6" fill="#f4d58b"/><path d="M5 2h5v2H5M2 6h2v3H2" fill="#fff0e6" opacity=".55"/></svg>';for(let i=0;i<25;i++){const d=document.createElement('div');d.className='flower';d.style.left=(i*4.3-1)+'%';d.style.height=(60+(i*37%91))+'px';d.style.bottom=(i%3*9)+'px';d.innerHTML=flower.replace('COLOR',['#e998be','#f7c6d5','#e9b8ce','#f5e1b9'][i%4]);$('flowers').appendChild(d)}
// Fit the complete desktop composition inside the available browser viewport.
function fitPixelStage(){if(window.innerWidth<=1024){document.documentElement.style.removeProperty('--stage-scale');return;}const scale=Math.min((window.innerWidth-56)/1080,(window.innerHeight-36)/720,1.16);document.documentElement.style.setProperty('--stage-scale',Math.max(.1,scale));}
fitPixelStage();window.addEventListener('resize',fitPixelStage);
const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
document.querySelectorAll('.flower').forEach((flower,i)=>flower.style.setProperty('--flower-index',i));
for(let i=0;i<14;i++){const pixel=document.createElement('span');pixel.className='ambient-pixel';pixel.style.left=(4+i*7)+'%';pixel.style.bottom=(9+i%4*5)+'%';pixel.style.animationDelay=(-i*.63)+'s';pixel.style.animationDuration=(5+i%4)+'s';document.querySelector('.scenery').appendChild(pixel);}
document.addEventListener('click',event=>{if(reducedMotion.matches||!event.target.closest('button, a'))return;for(let i=0;i<7;i++){const pixel=document.createElement('i');pixel.className='pixel-particle';pixel.style.left=event.clientX+'px';pixel.style.top=event.clientY+'px';pixel.style.setProperty('--dx',(Math.cos(i*Math.PI*2/7)*(24+i%3*10))+'px');pixel.style.setProperty('--dy',(Math.sin(i*Math.PI*2/7)*35-12)+'px');pixel.style.setProperty('--particle-color',['#e04b9b','#7351b0','#ffce6a'][i%3]);document.body.appendChild(pixel);pixel.addEventListener('animationend',()=>pixel.remove(),{once:true});}});
const trackObserver=new MutationObserver(()=>{if(reducedMotion.matches)return;const track=document.querySelector('.track');track.classList.remove('track-switch');void track.offsetWidth;track.classList.add('track-switch');});trackObserver.observe(document.getElementById('title'),{childList:true});

// Gentle camera movement follows a mouse; touch and reduced-motion stay still.
document.querySelectorAll('nav .social-link').forEach((link,i)=>link.style.setProperty('--link-order',i));
const cameraSurface=document.querySelector('.scenery');
let cameraX=0,cameraY=0,targetX=0,targetY=0,cameraFrame=0;
function moveCamera(){
 cameraX+=(targetX-cameraX)*.065;cameraY+=(targetY-cameraY)*.065;
 cameraSurface.style.setProperty('--camera-x',cameraX.toFixed(2)+'px');
 cameraSurface.style.setProperty('--camera-y',cameraY.toFixed(2)+'px');
 if(Math.abs(targetX-cameraX)+Math.abs(targetY-cameraY)>.05){cameraFrame=requestAnimationFrame(moveCamera)}else{cameraFrame=0}
}
function aimCamera(x,y){targetX=x;targetY=y;if(!cameraFrame)cameraFrame=requestAnimationFrame(moveCamera)}
window.addEventListener('pointermove',e=>{if(reducedMotion.matches||e.pointerType!=='mouse')return;aimCamera((e.clientX/innerWidth-.5)*-16,(e.clientY/innerHeight-.5)*-10)},{passive:true});
document.documentElement.addEventListener('pointerleave',()=>aimCamera(0,0));
reducedMotion.addEventListener('change',()=>{if(reducedMotion.matches){cancelAnimationFrame(cameraFrame);cameraFrame=0;cameraX=cameraY=targetX=targetY=0;cameraSurface.style.setProperty('--camera-x','0px');cameraSurface.style.setProperty('--camera-y','0px')}});
const petalLayer=$('sakura-rain');
for(let i=0;i<36;i++){
 const petal=document.createElement('i');petal.className='sakura-petal';
 const props={'--left':((i*43.7)%110-5)+'%','--size':(9+i%5*3)+'px','--duration':(12+i%9*1.4)+'s','--delay':(-i*1.73)+'s','--spin':(2.5+i%5*.6)+'s','--drift':(55+i%7*23)+'px','--opacity':(.35+i%4*.13)};
 Object.entries(props).forEach(([key,value])=>petal.style.setProperty(key,value));petalLayer.appendChild(petal);
}
let petalsPaused=false;
function syncPetals(){petalLayer.classList.toggle('paused',petalsPaused||document.hidden||reducedMotion.matches);$('sakura-toggle').textContent=petalsPaused?'SAKURA: OFF':'SAKURA: ON';$('sakura-toggle').setAttribute('aria-pressed',String(!petalsPaused))}
$('sakura-toggle').onclick=()=>{petalsPaused=!petalsPaused;syncPetals()};
document.addEventListener('visibilitychange',syncPetals);reducedMotion.addEventListener('change',syncPetals);syncPetals();

// Pause the slideshow when the page is not visible; resume requires user input.
document.addEventListener('visibilitychange',()=>{
 if(document.hidden&&timer){clearInterval(timer);timer=null;$('play').innerHTML=playArt;$('play').setAttribute('aria-label','Play project slideshow');}
});
