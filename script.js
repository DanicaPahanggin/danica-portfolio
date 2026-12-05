const P=[
{slug:'smart-screen',cat:'Web + Mobile System',title:'Smart Screen System',sub:'Real-Time Bus Information System',desc:'A transportation information system designed to provide commuters with real-time bus arrival, departure, and route information.',roles:['Project Manager','Research','Documentation','UI/UX','QA / Testing','Presentation / Pitching'],tags:[],url:'https://capstone-project1-kwpv.vercel.app/',problem:'Commuters face uncertainty and long waiting times because real-time bus information is hard to access.',features:['Commuter web interface','Admin web interface','Bus attendant mobile application','GPS-based bus tracking','Route and schedule information','Real-time bus information']},
{slug:'lunasync',cat:'Mobile Application',title:'LunaSync',sub:'Apartment management application',desc:'An apartment management application for tenants, rooms, payments, and announcements.',roles:['Project Manager','QA / Testing','UI Designer','Documentation'],tags:['Android Studio'],url:'https://dharzshiro.github.io/LunaSync',urlLabel:'Download LunaSync app',features:['Tenant management','Room management','Room availability','Payment notifications','Announcements','Problem reporting','Garbage collection scheduling'],tech:['Android Studio']},
{slug:'cakeland',cat:'UI/UX Design',title:'CakeLand Express',sub:'Collaborative UI/UX project',desc:'My first-year project. A collaborative design project, focused on visual design, interface, and user experience.',roles:['UI/UX Designer'],tags:['Figma'],tech:['Figma'],focus:['Visual design','User interface','User experience','Design decisions','Prototype screens']},
{slug:'museum-attendance',cat:'QA / Testing',title:'Museum Attendance Monitoring System',sub:'Bukidnon Studies Center · Bukidnon State University',desc:'An academic attendance monitoring project, where my contribution centered on testing.',contribution:'My contribution focused on QA and testing, including test-case organization, test execution documentation, defect identification, and exploratory testing.',testCases:'assets/Museum-Attendance-Test-Cases-Portfolio.xlsx',roles:['QA / Testing Lead','Test-case organization'],tags:[]},
{slug:'tesda',cat:'Web Project',title:'TESDA Training Center Web Project',sub:'Academic web project',desc:'An academic, web-based project for a training center.',roles:['Assessing the entire workflow of the project. Presented as a project manager for the project.'],tags:[]}
];

const IMG={
 'smart-screen':'assets/project-covers/smart-screen.webp',
 'lunasync':'assets/project-covers/lunasync.webp',
 'tesda':'assets/project-covers/tesda.webp',
 'museum-attendance':'assets/project-covers/museum-attendance.webp',
 'cakeland':'assets/project-covers/cakeland.webp'
};
const GALLERY_IMG={
 'smart-screen':IMG['smart-screen'],
 'lunasync':'assets/projects/lunasync/dashboard.png',
 'cakeland':IMG['cakeland'],
 'museum-attendance':'assets/projects/museum-attendance/dashboard.png',
 'tesda':'assets/projects/tesda/LandingPage.png'
};
const SHOTS={
 'smart-screen':[['home.png','Homepage'],['adminlogin.png','Admin login'],['gps.png','GPS showcase'],['ETA.png','ETA'],['commuter.png','Commuter dashboard'],['BusAttendant.png','Bus Attendant Downloadable App']],
 'lunasync':[['login.png','Login'],['addTenant.png','Admin Side'],['dashboard.png','Admin Dashboard'],['roomNav.png','Add Room'],['tenant.png','Tenant Side'],['tenantPorf.png','Tenant Profile']],
 'museum-attendance':[['login.png','Login'],['dashboard.png','Dashboard'],['attendanceLog.png','Attendance Log'],['calendarAPI.png','Calendar API']],
 'cakeland':[['login.png','Login'],['dashboard.png','Dashboard'],['profile.png','Profile'],['Screenshot 2026-09-30 131212.png','Check Out'],['searches.png','Searches']],
 'tesda':[['adminlogin.png','Admin Login'],['dashboard.png','Dashboard'],['LandingPage.png','Landing Page'],['register.png','Register'],['TraineeLogin.png','Trainee Login'],['registerTrainee.png','Register Trainee'],['traineeDashboard.png','Trainee Dashboard']]
};

const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

function projectFeature(p){
 return `<a class="project-feature" href="#/projects/${p.slug}" aria-label="View ${esc(p.title)} case study">
 <div class="project-feature__media"><img src="${IMG[p.slug]}" alt="${esc(p.title)} project cover"><span class="project-feature__media-label eyebrow">Featured project</span></div>
 <div class="project-feature__copy"><div class="project-feature__topline"><span class="eyebrow">${esc(p.cat)}</span></div><div class="project-feature__main"><p class="eyebrow project-feature__sub">${esc(p.sub)}</p><h3>${esc(p.title)}</h3><p class="project-feature__description">${esc(p.desc)}</p><p class="project-contribution"><span class="eyebrow">Contribution</span><span>${esc(p.roles.join(' · '))}</span></p></div><span class="project-feature__cta"><span class="eyebrow">View project</span><span class="project-arrow" aria-hidden="true">↗</span></span></div></a>`;
}
function projectCard(p){
 const contribution=p.contribution||p.roles.join(' · ');
 return `<a class="project-card" href="#/projects/${p.slug}" aria-label="View ${esc(p.title)} case study">
 <div class="project-card__media" data-project="${p.slug}"><img src="${GALLERY_IMG[p.slug]}" alt="${esc(p.title)} project preview" loading="lazy" decoding="async"><span class="project-card__media-index eyebrow">${esc(p.cat)}</span><span class="project-arrow" aria-hidden="true">↗</span></div>
 <div class="project-card__details"><div class="project-card__heading"><h3>${esc(p.title)}</h3><span class="project-card__direction" aria-hidden="true">↗</span></div><p class="project-card__contribution"><span class="eyebrow">Contribution</span><span>${esc(contribution)}</span></p></div></a>`;
}
document.querySelector('#featured-project').innerHTML=projectFeature(P[0]);
document.querySelector('#project-grid').innerHTML=P.slice(1).map(projectCard).join('');

const ul=a=>a&&a.length?`<ul>${a.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:'';
const sec=(title,body)=>body?`<section class="case-section"><h2 class="eyebrow">${title}</h2><div>${body}</div></section>`:'';
function samples(p){
 const shots=SHOTS[p.slug]||[];
 return shots.length?`<section class="case-section"><h2 class="eyebrow">Samples</h2><div class="samples-grid">${shots.map(([file,label])=>`<figure class="sample-shot"><img src="assets/projects/${p.slug}/${encodeURIComponent(file)}" alt="${esc(p.title)} - ${esc(label)}" loading="lazy"><figcaption>${esc(label)}</figcaption></figure>`).join('')}</div></section>`:'';
}
let workScrollY=0;
function renderCase(slug){
 const p=P.find(x=>x.slug===slug);
 if(!p){show(false);return}
 const c=document.querySelector('#case-body');
 c.innerHTML=`<a class="back-link eyebrow" href="#/work">← Back to work</a>
 <header class="case-hero"><div><p class="eyebrow">${esc(p.cat)}</p><h1>${esc(p.title)}</h1></div><div class="case-hero__side"><p>${esc(p.sub)}</p>${p.url?`<a class="project-link" href="${p.url}" target="_blank" rel="noopener">${esc(p.urlLabel||'Visit live website')} ↗</a>`:''}</div></header>
 <div class="case-cover"><img src="${IMG[p.slug]}" alt="${esc(p.title)} project cover"></div>
 ${sec('Overview',`<p>${esc(p.desc)}</p>`)}
 ${sec('Problem',p.problem?`<p>${esc(p.problem)}</p>`:'')}
 ${sec('My role',ul(p.roles))}
 ${p.contribution?sec('My contribution',`<p>${esc(p.contribution)}</p><p><a class="project-link" href="${p.testCases}" download>Download test cases ↗</a></p>`):''}
 ${sec('Features',ul(p.features))}
 ${sec('Design focus',ul(p.focus))}
 ${sec('Technologies',ul(p.tech))}
 ${samples(p)}`;
 show(true);
 window.scrollTo(0,0);
 document.title=p.title+' — Danica M. Pahanggin';
}
function show(caseOpen){
 document.querySelector('#home').hidden=caseOpen;
 document.querySelector('#case').hidden=!caseOpen;
 if(!caseOpen)document.title='Danica M. Pahanggin — BSIT Portfolio';
}
function route(){
 closePreview();
 const hash=location.hash;
 const match=hash.match(/^#\/projects\/([\w-]+)/);
 if(match){workScrollY=window.scrollY;updateNav('work');renderCase(match[1]);return}
 show(false);
 const target=hash.replace(/^#\/?/,'');
 if(target&&document.getElementById(target))setTimeout(()=>document.getElementById(target).scrollIntoView({behavior:'smooth'}),20);
 else if(hash==='#/'||!hash)window.scrollTo({top:workScrollY,behavior:'smooth'});
 updateNav(target||'home');
}
addEventListener('hashchange',route);

function updateNav(target){
 document.querySelectorAll('.nav a').forEach(link=>{
  link.classList.toggle('active',link.dataset.preview===target||(target==='projects'&&link.dataset.preview==='work'));
 });
}
const navSections=[
 ['home',document.querySelector('#home .hero')],
 ['work',document.getElementById('work')],
 ['skills',document.getElementById('skills')],
 ['about',document.getElementById('about')],
 ['contact',document.getElementById('contact')]
].filter(([,section])=>section);
let navFrame=0;
function syncNavWithScroll(){
 if(navFrame)return;
 navFrame=requestAnimationFrame(()=>{
  navFrame=0;
  if(document.querySelector('#home').hidden)return;
  const marker=window.innerHeight*.45;
  let active='home';
  navSections.forEach(([target,section])=>{
   if(section.getBoundingClientRect().top<=marker)active=target;
  });
  updateNav(active);
 });
}
addEventListener('scroll',syncNavWithScroll,{passive:true});
addEventListener('resize',syncNavWithScroll,{passive:true});

const menuButton=document.querySelector('.menu-button');
const mobileMenu=document.querySelector('#mobile-menu');
const mobileMenuLinks=[...mobileMenu.querySelectorAll('a')];
const mobileMenuFocusables=[...mobileMenu.querySelectorAll('a,button')];
function setMobileMenu(open,restoreFocus=false){
 menuButton.setAttribute('aria-expanded',String(open));
 menuButton.querySelector('span').textContent=open?'Close':'Menu';
 mobileMenu.hidden=!open;
 document.body.classList.toggle('menu-open',open);
 if(open)mobileMenuLinks[0].focus({preventScroll:true});
 else if(restoreFocus)menuButton.focus({preventScroll:true});
}
menuButton.addEventListener('click',()=>setMobileMenu(menuButton.getAttribute('aria-expanded')!=='true'));
mobileMenuLinks.forEach(link=>link.addEventListener('click',()=>setMobileMenu(false,true)));
document.addEventListener('keydown',event=>{
 if(mobileMenu.hidden)return;
 if(event.key==='Escape'){event.preventDefault();setMobileMenu(false,true);return}
 if(event.key!=='Tab')return;
 const first=mobileMenuFocusables[0],last=mobileMenuFocusables[mobileMenuFocusables.length-1];
 if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus()}
 else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus()}
});

const revealObserver='IntersectionObserver' in window?new IntersectionObserver(entries=>{
 entries.forEach(entry=>entry.target.classList.toggle('in',entry.isIntersecting))
},{threshold:.12}):null;
document.querySelectorAll('.reveal').forEach(el=>revealObserver?revealObserver.observe(el):el.classList.add('in'));

const navPreview=document.querySelector('.nav-preview');
const previewContent=navPreview.querySelector('.nav-preview__content');
const navLinks=[...document.querySelectorAll('.nav a[data-preview]')];
let previewTimer;
const previewHeading=(title,detail)=>`<header class="preview-heading"><p class="eyebrow">${detail}</p><h2>${title}</h2></header>`;
function previewMarkup(key){
 if(key==='work'){
  return `${previewHeading('Selected work','Five academic projects')}<div class="preview-projects">${P.map(p=>`<a class="preview-project" data-project="${p.slug}" href="#/projects/${p.slug}" aria-label="View ${esc(p.title)} case study"><img src="${GALLERY_IMG[p.slug]}" alt="" loading="lazy" decoding="async"><span class="preview-project__text"><span class="eyebrow">${esc(p.cat)}</span><strong>${esc(p.title)}</strong></span></a>`).join('')}</div>`;
 }
 if(key==='about'){
  return `<div class="preview-profile"><div class="preview-profile__image"><img src="assets/images/profile.jpg" alt="Danica holding her 2nd Runner-Up award"></div><div class="preview-profile__copy"><span class="eyebrow">A little about me</span><h2>Danica M. Pahanggin</h2><p>Studying for a Bachelor of Science in Information Technology at Bukidnon State University, I turn everyday problems into practical digital tools across design, development, and QA.</p></div></div>`;
 }
 if(key==='skills'){
  const categories=['Design & Research','Development','Quality & Delivery','Communication','Networking'];
  return `${previewHeading('How I work','Skills & capabilities')}<div class="preview-skills">${categories.map(category=>`<div class="preview-skill"><strong>${category}</strong></div>`).join('')}</div>`;
 }
 if(key==='contact'){
  return `${previewHeading('Let’s connect','Contact & social')}<div class="preview-contact"><div class="preview-contact__email"><span class="eyebrow">Email</span><a href="mailto:danicamangalospahanggin@gmail.com">danicamangalospahanggin@gmail.com</a></div><div class="preview-contact__socials"><a href="https://linkedin.com/in/danica-pahanggin-bbaab8436" target="_blank" rel="noopener"><strong>LinkedIn</strong><span aria-hidden="true">↗</span></a><a href="https://github.com/DanicaPahanggin" target="_blank" rel="noopener"><strong>GitHub</strong><span aria-hidden="true">↗</span></a></div></div>`;
 }
 return '';
}
function closePreview(){
 clearTimeout(previewTimer);
 navPreview.classList.remove('visible');
 navPreview.setAttribute('aria-hidden','true');
 navPreview.inert=true;
 navLinks.forEach(link=>link.setAttribute('aria-expanded','false'));
}
function schedulePreviewClose(){
 clearTimeout(previewTimer);
 previewTimer=setTimeout(()=>{
  const focused=document.activeElement;
  if(!navPreview.contains(focused)&&!document.querySelector('.nav')?.contains(focused))closePreview();
 },130);
}
function openPreview(link){
 const key=link.dataset.preview;
 if(!['work','about','skills','contact'].includes(key)){closePreview();return}
 clearTimeout(previewTimer);
 if(previewContent.dataset.preview!==key){
  previewContent.innerHTML=previewMarkup(key);
  previewContent.dataset.preview=key;
 }
 navPreview.setAttribute('aria-hidden','false');
 navPreview.inert=false;
 navPreview.classList.add('visible');
 navLinks.forEach(item=>item.setAttribute('aria-expanded',String(item===link)));
}
navLinks.forEach(link=>{
 link.setAttribute('aria-controls','nav-preview');
 link.setAttribute('aria-expanded','false');
 link.addEventListener('mouseenter',()=>openPreview(link));
 link.addEventListener('focus',()=>openPreview(link));
 link.addEventListener('mouseleave',schedulePreviewClose);
 link.addEventListener('blur',schedulePreviewClose);
});
navPreview.addEventListener('mouseenter',()=>clearTimeout(previewTimer));
navPreview.addEventListener('mouseleave',schedulePreviewClose);
navPreview.addEventListener('focusout',schedulePreviewClose);
document.addEventListener('keydown',event=>{
 if(event.key==='Escape'&&navPreview.classList.contains('visible'))closePreview();
});

function initCursor(){
 const cursor=document.querySelector('.cursor');
 const dot=document.querySelector('.cursor-dot');
 if(!cursor||!dot)return;
 const media=matchMedia('(hover: hover) and (pointer: fine) and (min-width: 901px)');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let x=0,y=0,cursorX=0,cursorY=0,frame=0,positioned=false;
 const placeCursor=()=>{cursor.style.transform=`translate3d(${cursorX}px,${cursorY}px,0) translate(-50%,-50%)`};
 function setAvailability(){
  document.documentElement.classList.toggle('custom-cursor-enabled',media.matches);
  if(!media.matches)cursor.classList.remove('is-visible','is-interactive','is-pressed');
 }
 function animate(){
  cursorX+=(x-cursorX)*.22;
  cursorY+=(y-cursorY)*.22;
  placeCursor();
  if(Math.abs(x-cursorX)+Math.abs(y-cursorY)>.2)frame=requestAnimationFrame(animate);
  else frame=0;
 }
 function move(event){
  if(!media.matches)return;
  x=event.clientX;y=event.clientY;
  if(!positioned){cursorX=x;cursorY=y;positioned=true;placeCursor()}
  dot.style.transform=`translate3d(${x}px,${y}px,0) translate(-50%,-50%)`;
  cursor.classList.add('is-visible');
  dot.classList.add('is-visible');
  if(reduced){cursorX=x;cursorY=y;placeCursor();return}
  if(!frame)frame=requestAnimationFrame(animate);
 }
 function hide(){
  cursor.classList.remove('is-visible','is-interactive','is-pressed');
  dot.classList.remove('is-visible');
 }
 setAvailability();
 media.addEventListener('change',setAvailability);
 document.addEventListener('pointermove',move,{passive:true});
 document.addEventListener('pointerover',event=>{
  if(!media.matches)return;
  const target=event.target instanceof Element?event.target:null;
  cursor.classList.toggle('is-interactive',Boolean(target&&target.closest('a,button,[role="button"],input,select,textarea')));
 });
 document.addEventListener('pointerdown',()=>cursor.classList.add('is-pressed'));
 document.addEventListener('pointerup',()=>cursor.classList.remove('is-pressed'));
 document.addEventListener('pointerout',event=>{if(!event.relatedTarget)hide()});
 window.addEventListener('blur',hide);
}

function initPortrait(){
 const canvas=document.querySelector('#portrait-canvas');
 if(!canvas)return;
 let ctx;
 try{ctx=canvas.getContext('2d',{alpha:true})}catch(error){document.documentElement.classList.add('canvas-unavailable');return}
 if(!ctx){document.documentElement.classList.add('canvas-unavailable');return}
 const image=new Image();
 image.src='assets/images/profile2.png';
 image.onload=()=>{
  const dpr=Math.min(window.devicePixelRatio||1,1.5);
  const mosaic=document.createElement('canvas');
  const mosaicCtx=mosaic.getContext('2d');
  const scattered=document.createElement('canvas');
  const scatteredCtx=scattered.getContext('2d');
  const floatLayer=document.createElement('div');
  floatLayer.className='hero__pixels';
  floatLayer.setAttribute('aria-hidden','true');
  canvas.parentElement.append(floatLayer);
  let width=0,height=0,portrait={x:0,y:0,w:0,h:0},targetX=0,targetY=0,offsetX=0,offsetY=0,frame=0,tiles=[],formProgress=0,targetProgress=0;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;

  function makeFloaters(){
   floatLayer.replaceChildren();
   for(let i=0;i<14;i++){
    const angle=(i/14)*Math.PI*2+(Math.random()-.5)*.24;
    const radius=1.04+Math.random()*.22;
    const x=portrait.x+portrait.w*(.5+Math.cos(angle)*.5*radius);
    const y=portrait.y+portrait.h*(.5+Math.sin(angle)*.5*radius);
    const particle=document.createElement('i');
    particle.style.setProperty('--x',`${x}px`);
    particle.style.setProperty('--y',`${y}px`);
    particle.style.setProperty('--size',`${1+Math.random()*2.2}px`);
    particle.style.setProperty('--delay',`${-Math.random()*8}s`);
    particle.style.setProperty('--duration',`${5+Math.random()*5}s`);
    floatLayer.append(particle);
   }
  }

  function resize(){
   if(matchMedia('(max-width: 620px)').matches){
    width=height=0;
    canvas.width=canvas.height=0;
    targetX=targetY=offsetX=offsetY=0;
    if(frame)cancelAnimationFrame(frame);
    frame=0;
    tiles=[];
    floatLayer.replaceChildren();
    return;
   }
   const r=canvas.getBoundingClientRect();
   if(r.width<1||r.height<1)return;
   canvas.width=Math.round(r.width*dpr);canvas.height=Math.round(r.height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);width=r.width;height=r.height;
   const boxWidth=Math.min(width*.48,430),boxHeight=height*.86;
   const scale=Math.min(boxWidth/image.width,boxHeight/image.height);
   const iw=image.width*scale,ih=image.height*scale,ix=(width-iw)/2,iy=(height-ih)/2+height*.015;
   portrait={x:ix,y:iy,w:iw,h:ih};
   mosaic.width=canvas.width;mosaic.height=canvas.height;
   scattered.width=canvas.width;scattered.height=canvas.height;
   mosaicCtx.setTransform(dpr,0,0,dpr,0,0);
   scatteredCtx.setTransform(dpr,0,0,dpr,0,0);
   mosaicCtx.clearRect(0,0,width,height);
   scatteredCtx.clearRect(0,0,width,height);
   const sample=document.createElement('canvas'),sampleCtx=sample.getContext('2d',{willReadFrequently:true});
   sample.width=Math.max(1,Math.ceil(iw*dpr));sample.height=Math.max(1,Math.ceil(ih*dpr));
   sampleCtx.drawImage(image,0,0,sample.width,sample.height);
   const pixels=sampleCtx.getImageData(0,0,sample.width,sample.height).data;
   tiles=[];
   scatteredCtx.globalAlpha=.78;
   let step=5.2;
   const estimated=(iw/step)*(ih/step);
   if(estimated>10500)step*=Math.sqrt(estimated/10500);
   const cell=Math.max(1,Math.round(step*dpr));
   let index=0;
   for(let py=0;py<sample.height;py+=cell){
    for(let px=0;px<sample.width;px+=cell){
     const pixel=(py*sample.width+px)*4;
     const luminance=(pixels[pixel]*.2126+pixels[pixel+1]*.7152+pixels[pixel+2]*.0722);
     const shade=Math.max(0,Math.min(255,(luminance-10)*1.12));
     const variation=((index++%7)-3)*.035;
     const opacity=Math.max(.34,Math.min(.96,.48+shade/510+variation));
     const size=step*(.76+((index*17)%9)/45);
     const gray=Math.round(shade);
     const color=`rgba(${gray},${Math.min(255,Math.round(gray*1.015))},${Math.min(255,Math.round(gray*1.035))},${opacity})`;
     const x=ix+px/dpr,y=iy+py/dpr;
     const angle=Math.atan2(y+size/2-(iy+ih/2),x+size/2-(ix+iw/2))+(Math.random()-.5)*.72;
     const distance=32+Math.random()*104;
     const scatterX=Math.cos(angle)*distance,scatterY=Math.sin(angle)*distance;
     tiles.push({x,y,size,color,scatterX,scatterY});
     mosaicCtx.fillStyle=color;
     mosaicCtx.fillRect(x,y,size,size);
     scatteredCtx.fillStyle=color;
     scatteredCtx.fillRect(x+scatterX,y+scatterY,size,size);
    }
   }
   scatteredCtx.globalAlpha=1;
   makeFloaters();
   formProgress=targetProgress=reduced?1:0;
   targetX=targetY=offsetX=offsetY=0;
   if(frame)cancelAnimationFrame(frame);
   frame=0;
   paint();
  }

  function paint(){
   if(!width||!height)return;
   const difference=targetProgress-formProgress;
   formProgress+=difference*.075;
   if(Math.abs(difference)<.012)formProgress=targetProgress;
   const progress=formProgress*formProgress*(3-2*formProgress);
   const dx=targetX-offsetX,dy=targetY-offsetY;
   offsetX+=dx*.14;offsetY+=dy*.14;
   ctx.clearRect(0,0,width,height);
   if(formProgress===targetProgress){
    ctx.drawImage(formProgress?mosaic:scattered,offsetX,offsetY,width,height);
   }else{
    ctx.globalAlpha=.78+.22*progress;
    tiles.forEach(tile=>{
     ctx.fillStyle=tile.color;
     ctx.fillRect(tile.x+tile.scatterX*(1-progress)+offsetX,tile.y+tile.scatterY*(1-progress)+offsetY,tile.size,tile.size);
    });
    ctx.globalAlpha=1;
   }
   if(Math.abs(targetProgress-formProgress)>.012||Math.abs(dx)+Math.abs(dy)>.08)frame=requestAnimationFrame(paint);
   else frame=0;
  }
  function move(e){
   const r=canvas.getBoundingClientRect();
   const localX=(e.clientX-r.left)/r.width*width,localY=(e.clientY-r.top)/r.height*height;
   const x=localX/width-.5,y=localY/height-.5;
   const overPortrait=localX>=portrait.x&&localX<=portrait.x+portrait.w&&localY>=portrait.y&&localY<=portrait.y+portrait.h;
   targetProgress=reduced||overPortrait?1:0;
   targetX=reduced?0:-x*7;
   targetY=reduced?0:-y*5;
   if(!frame)frame=requestAnimationFrame(paint);
  }
  function leave(){
   targetProgress=reduced?1:0;
   targetX=0;targetY=0;
   if(!frame)frame=requestAnimationFrame(paint);
  }
  try{
   resize();
   canvas.addEventListener('pointermove',move,{passive:true});
   canvas.addEventListener('pointerdown',move,{passive:true});
   canvas.addEventListener('pointerleave',leave,{passive:true});
   canvas.addEventListener('pointerup',e=>{if(e.pointerType==='touch')leave()},{passive:true});
   canvas.addEventListener('pointercancel',leave,{passive:true});
   let resizeTimer;
   addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(resize,120)},{passive:true});
  }catch(error){
   floatLayer.remove();
   document.documentElement.classList.add('canvas-unavailable');
  }
 };
 image.onerror=()=>document.documentElement.classList.add('canvas-unavailable');
}
initCursor();
initPortrait();
route();
syncNavWithScroll();
