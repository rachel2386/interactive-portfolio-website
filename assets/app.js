/* Portfolio content comes from Rachel's existing portfolio; links stay with each case study.
   All navigation works locally. External video loads only when the visitor chooses Play. */
'use strict';
const $ = s => document.querySelector(s);
const scene = window.portfolioScene;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const drawings = {
  deer: '<path d="M30 37 21 24 23 10M22 26 11 21 8 11M21 23 12 8M70 37 79 24 77 10M78 26 89 21 92 11M79 23 88 8" fill="none" stroke="#e6c5a1" stroke-width="5" stroke-linecap="round"/><path d="m30 37 20 6 20-6-8 33-12 17-12-17Z" fill="#b8a3c2"/><path d="m30 39-15-5 11 16 10 2m34-13 15-5-11 16-10 2" fill="#8e7a9f"/><path d="m40 49 3 11m17-11-3 11" stroke="#373040" stroke-width="3"/><path d="m44 73 6 7 6-7" fill="#373040"/>',
  pot: '<path d="M31 28q-12-10 0-21m19 21q-12-10 0-21m19 21q-12-10 0-21" fill="none" stroke="#f6ddbf" stroke-width="3" stroke-linecap="round"/><path d="M20 48H9v15h15m56-15h11v15H76" fill="none" stroke="#c66a54" stroke-width="5"/><path d="M18 46h64l-9 35H27Z" fill="#d48067"/><ellipse cx="50" cy="46" rx="33" ry="12" fill="#f1bc83"/><ellipse cx="50" cy="46" rx="27" ry="8" fill="#b9614f"/><path d="m32 44 10-5 5 6m13-3 7 6m-16-1 3 5" fill="none" stroke="#d5c39a" stroke-width="5" stroke-linecap="round"/><path d="m32 43 4 5m30-6-5 6" stroke="#84a782" stroke-width="3"/><path d="M31 68h38" stroke="#efbca2" stroke-width="2"/>',
  condom: '<g transform="rotate(-10 50 50)"><path d="m20 16 6 3 6-3 6 3 6-3 6 3 6-3 6 3 6-3 6 3 6-3v68l-6-3-6 3-6-3-6 3-6-3-6 3-6-3-6 3-6-3-6 3Z" fill="#f0dce1" stroke="#fff9f4" stroke-width="2"/><circle cx="50" cy="49" r="21" fill="none" stroke="#aa7b90" stroke-width="3"/><circle cx="50" cy="49" r="16" fill="none" stroke="#fff9f4" stroke-width="2"/><path d="M45 45q5-7 10 0v12H45Z" fill="#f8efe6"/><path d="M49 40v-3h3v3" stroke="#f8efe6" stroke-width="3"/><path d="M27 23h46M27 77h46" stroke="#aa7b90" stroke-width="1"/></g>',
  spark: '<rect x="22" y="24" width="56" height="60" rx="8" fill="#b6c8af"/><path d="M34 24v-9h32v9" fill="none" stroke="#e5cfad" stroke-width="4"/><path d="m50 32 5 16 16 5-16 5-5 16-5-16-16-5 16-5Z" fill="#f3e1b7"/><circle cx="50" cy="53" r="5" fill="#7d957e"/>'
};
const icon = (name, label='') => `<svg viewBox="0 0 100 100" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'} xmlns="http://www.w3.org/2000/svg">${drawings[name]}</svg>`;
const cloudShape='<svg class="project-cloud-outline" viewBox="0 0 280 170" preserveAspectRatio="none" aria-hidden="true"><path d="M42 153C15 153 3 135 8 115c3-14 13-23 28-26-5-28 11-49 36-49 8 0 15 2 21 6C100 10 139 4 161 24c10 9 15 20 16 31 24-17 55-7 61 20 27 0 40 19 36 42-3 23-22 36-45 36Z" fill="#fff3dc" stroke="#d4b997" stroke-width="2"/><path d="M16 130c23 13 53 10 79 12h129q27 0 42-13c-8 16-22 24-42 24H45q-20 0-29-23Z" fill="#e8d4bb"/></svg>';
const projects = [
  {id:'hotpot',title:'Hot Pot For One',short:'Hot Pot For One',date:'2019–2021',category:'Indie',route:'Emotion & intimate storytelling',routeNote:'Indie games · game feel · Unity / C#',icon:'pot',souvenir:'A little hot pot',slot:'dash',scene:'hotpot',art:'#925e67',role:'Co-Lead Designer & Gameplay Programmer',platform:'PC · Unity / C#',url:'https://rachelqxl.wixsite.com/home/hotpotforoneproject',
   intro:'A meal for one. A story about belonging.',quote:'“Sometimes the smallest interaction can carry the biggest feeling. Let me show you a game built around cooking, waiting, and remembering home.”',
   summary:'An intimate cooking game about spending Christmas away from home, and finding comfort in a meal. A BAFTA Student Awards finalist.',
   contributions:['Co-designed the concept, narrative, and emotional pacing in a two-person core team.','Programmed cooking, physics-based food handling, and a memory system in Unity / C#.','Refined prototypes into a focused loop of preparing, cooking, eating, and discarding.'],
   caseTitle:'Making room for stillness',caseText:'Early prototypes added cooking puzzles and movement between stations. Those activities distracted from the quiet mood. Bringing the meal within reach let small actions carry the experience. Eating different foods reveals memories, so the player sets the story’s pace through the same interaction that makes the meal feel personal.',mediaTitle:'A quiet Christmas dinner',mediaText:'Explore the cooking interactions, illustrated memories, and design process in the original case study.'},
  {id:'nothing',title:'Nothing to See Here!',short:'Nothing to See Here!',date:'2020–2022',category:'Tabletop',route:'Playful systems & social play',routeNote:'Published tabletop · playtesting · narrative',icon:'condom',souvenir:'A cheeky souvenir',slot:'visor',scene:'nothing',art:'#775886',role:'Game Designer & Co-Founder · Eat Melon Studio',platform:'Physical card game · 3–8 players',url:'https://rachelqxl.wixsite.com/home/nothingtoseehere',
   intro:'A little awkwardness. A lot of imagination.',quote:'“What if the best story wins? This one is about giving people permission to be playful, ridiculous, and creative together.”',
   summary:'A sex-positive party card game about improvising your way out of compromising situations. Published by Clarkson Potter / Penguin Random House in 2022.',
   contributions:['Helped develop a student prototype into a commercial game as a designer and co-founder.','Co-designed three scenarios and over 100 cards, and refined the rules.','Led 40+ playtests to improve pacing, clarity, and accessibility for new improvisers.'],
   caseTitle:'Rewarding the behavior that makes play fun',caseText:'A hidden-identity ending put the focus on finding a correct answer. An award phase redirected attention toward creativity and collaborative storytelling. Remote playtests helped us refine the rules and discover whether new groups could play without a designer explaining every step.',mediaTitle:'From prototype to published play',mediaText:'See the physical cards, iteration photos, and case studies in the original project.'},
  {id:'behemoth',title:'Skydance’s BEHEMOTH',short:'BEHEMOTH',date:'2022–2026',category:'AAA / VR',route:'AAA, VR & boss encounters',routeNote:'BEHEMOTH · encounter design · Unreal Engine',icon:'deer',souvenir:'The Dredstag deer head',slot:'hood',scene:'behemoth',art:'#42445f',role:'Game Designer → Senior Game Designer',platform:'PCVR · PSVR2 · Quest',url:'https://rachelqxl.wixsite.com/home/behemoth',video:'hY-qxma1iBU',
   intro:'Big creatures. Carefully crafted moments.',quote:'“Let’s start with a giant. My work on Dredstag was about making a massive, moving boss encounter readable, tactile, and satisfying in VR.”',
   summary:'A fantasy VR action RPG. I worked on boss encounters, tactile interactions, weapon forging, and cinematic implementation.',
   contributions:['Owned the three-phase Dredstag encounter from alpha through ship, refining flow and player guidance.','Designed the weapon-forging interaction across three weapons and twelve recipes.','Collaborated across disciplines on cinematic implementation and tactile lore collectibles.'],
   caseTitle:'Teaching through a familiar interaction',caseText:'In Dredstag’s final phase, the wrist needed to read as the next destination. Reusing the ankle-bracelet design gave players a familiar cue: remove it to reveal a grapple point. An existing interaction helped communicate the next step without another tutorial.',mediaTitle:'BEHEMOTH · project video',mediaText:'Gameplay trailer — Future Games Show, Gamescom 2024. Watch the creature entrance from 00:05.'},
  {id:'experiments',title:'The Experimental Detours',short:'Experiments',date:'Ongoing',category:'Experiments',route:'Prototypes & unusual interactions',routeNote:'Creative coding · alternative controllers · VR',icon:'spark',souvenir:'A pocket of possibilities',slot:'hang',scene:'experiments',art:'#5b796d',role:'Designer & Prototyper · varies by project',platform:'Unity · VR · physical computing',url:'https://rachelqxl.wixsite.com/home',
   intro:'Follow a question. See where it goes.',quote:'“The detours are part of the journey. I use small prototypes to explore new feelings, unfamiliar inputs, and unexpected ways to play.”',
   summary:'A collection of explorations into game feel, emotional systems, real-time graphics, and alternative interfaces.',
   contributions:['Uprooted — co-designed and prototyped interactions about immigrant workers.','Vampire Simulation — co-designed and prototyped experimental VR mechanics.','Realistic Plant-Growing Simulator — a solo exploration of observation and waiting.'],
   caseTitle:'A space for questions',caseText:'These experiments explore what interactions can express. The full archive also includes alternative-controller games, visual puzzles, and real-time graphics explorations. This stop groups those smaller projects into one detour; the archive contains their individual pages.',mediaTitle:'Explore the experiment archive',mediaText:'Browse prototypes, technical explorations, and emotion-driven systems on the existing portfolio.'}
];
const experimentDetails={
 plant:{id:'plant',stationId:'experiments',title:'Realistic Plant-Growing Simulator',short:'Plant-Growing Simulator',date:'2020',category:'Experiments',icon:'spark',souvenir:'A growing idea',art:'#607862',role:'Solo designer & developer',platform:'Web · Unity',url:'https://rachelqxl.wixsite.com/home/realisticplantgrowingsim',summary:'A real-time growing sim about reading a plant’s subtle signals, waiting, and wondering whether you are doing the right thing.',contributions:['Designed a solo plant-growing experience during the Babycastles Residency.','Explored delayed feedback and uncertainty as the core of the interaction.'],caseTitle:'Learning to notice',caseText:'The full game unfolds over a week in real time. Rather than instant rewards, small changes ask the player to observe and interpret. The quick growth here is a playful introduction to that project.',mediaTitle:'A plant with a life of its own',mediaText:'Read the development story and watch the residency presentation.'},
 secretbase:{id:'secretbase',stationId:'experiments',title:'Come On Into My Secret Base',short:'Secret Base',date:'2022',category:'Experiments',icon:'spark',souvenir:'A hidden signal',art:'#495b60',role:'Game jam collaborator',platform:'Unity · HTML5 / PC',url:'https://helixngc7293.itch.io/come-on-in-to-my-secret-base-in-the-woods-with-ink-answersle-freak',summary:'A visual narrative puzzle made in 48 hours. Adjusting image exposure reveals hidden worlds and clues.',contributions:['Collaborated on a Global Game Jam 2022 project exploring the theme Duality.','Used brightness and greyscale imagery as the central discovery mechanic.'],caseTitle:'An image is more than it appears',caseText:'The original game asks players to uncover four hidden numbers. Changing the exposure changes what the player can perceive, turning a familiar image control into a puzzle.',mediaTitle:'Find the hidden numbers',mediaText:'Open the original playable game and project credits.'},
 controllers:{id:'controllers',stationId:'experiments',title:'Alt-Controller Games',short:'Alt-Controller Games',date:'Selected experiments',category:'Experiments',icon:'spark',souvenir:'An unusual input',art:'#795e72',role:'Designer · contributions vary by project',platform:'Physical computing · alternative inputs',url:'https://rachelqxl.wixsite.com/home/alt-controllers',summary:'Experiments that invite players to shout, collaborate, and interact with games through unfamiliar inputs.',contributions:['Co-designed the player controller and built the level layout for Moving Out.','Co-designed the concept and blocked out the level for the voice-controlled I Hate You.'],caseTitle:'Start with a different verb',caseText:'Changing the input can change how players relate to one another. These projects explore voice, physical actions, and shared control as starting points for play.',mediaTitle:'Explore alternative ways to play',mediaText:'See the individual games, interactions, and project descriptions.'}
};
// Small-project pool follows the Prototypes and Experiments section of Rachel's site.
const moreExperiments=[
 ['uprooted','Uprooted','Interactive prototypes about immigrant workers building a city that gradually erases them.','Co-designer & prototyper','PCVR · Unity / C# · Blender','https://rachelqxl.wixsite.com/home/uprooted-1','Co-designed and prototyped interactions around immigrant workers’ emotional experiences.','Work, repetition, and a promise that remains out of reach.','plant'],
 ['vampire','Vampire Simulation','A VR experiment about becoming a vampire and discovering a different way to perceive and move.','Concept, narrative & level design · 3D art','Unreal Engine · Oculus VR','https://rachelqxl.wixsite.com/home/vampire-simulation','Explored VR-specific perception and embodied stealth through design and prototyping.','Different images for each eye and physical stealth actions make the transformation something the player experiences.','relic'],
 ['realtime','Real-Time Experiments','Graphics and tool experiments exploring procedural generation, shaders, AI, and render textures.','Real-time graphics & tools experiments','Unity / C# · Oculus Rift experiments','https://rachelqxl.wixsite.com/home/real-time-experiments','Explored rendering and procedural techniques in game engines.','A collection of technical studies in how worlds are generated, rendered, and made interactive.','crt'],
 ['grind','A Grind Named Life','A short life simulation about juggling everyday demands and the pursuit of happiness.','Co-designer · narrative & level layout','Web / PC · Unity · CiGA Game Jam 2020','https://rachelqxl.wixsite.com/home/a-grind-named-life','Co-designed the concept and narrative, and built the level layout.','Balancing competing demands becomes the subject of a small life simulation.','controller'],
 ['cleanup','Clean Your Shit Up','A 3D game-jam experiment inspired by people who like to keep their space clean.','Co-designer · gameplay scripting & shaders','Web / PC · Unity · Shader Graph','https://rachelqxl.wixsite.com/home/clean-your-shit-up','Co-designed the concept, scripted object behavior, and created shaders.','Everyday tidying provided a playful starting point for the jam’s Repair theme.','controller'],
 ['double','Double R.','A walking simulator exploring the awkwardness and social anxiety of introverted life.','Co-designer · level & dialogue implementation','Unity','https://rachelqxl.wixsite.com/home/double-r','Co-designed and implemented the high-school level, dialogue, and crowd behavior.','A familiar social space becomes a setting for awkward encounters and internal tension.','crt'],
 ['goodday','Good Day 好日子','A strange adventure through a rice-field-themed casino, made for a seven-day game jam.','Co-designer · environment, characters & props','Unity · Windows · 7dfps 2021','https://rachelqxl.itch.io/good-day','Co-designed the game and developed the level, environment, characters, and props.','Explore an unusual casino and encounter the fears hiding within it.','relic'],
 ['museum','A Day in the Museum','Follow a friend’s text messages through the exhibits of a natural history museum.','Level designer, programmer & artist · Forest Hall','Unreal Engine 4 · Blueprints · PC','https://rachelqxl.wixsite.com/home/a-day-in-the-museum','Designed the narrative sequence and built the Forest Hall, one of three museum rooms.','Spatial navigation, exhibit landmarks, and messages from a friend guide the visit.','relic'],
 ['oceanside','Oceanside','A walking simulator about a robot recycling an island’s trash to power the city overhead.','Co-designer · player controller & level blockout','Unity','https://rachelqxl.wixsite.com/home/oceanside','Co-designed the concept, programmed player-controller logic, and blocked out the level.','A robot’s routine connects a deserted island to the human city above.','relic']
];
for(const [id,title,summary,role,platform,url,contribution,caseText,pictureType] of moreExperiments){
 experimentDetails[id]={id,stationId:'experiments',title,short:title,date:'Prototype / experiment',category:'Experiments',icon:'spark',souvenir:'A found idea',art:'#263f49',role,platform,url,summary,contributions:[contribution],caseTitle:'The interaction',caseText,mediaTitle:'Explore the original project',mediaText:'Project information and links from my existing portfolio.',pictureType};
}
window.experimentCatalog=Object.values(experimentDetails).map(p=>({id:p.id,title:p.title,text:p.summary,pictureType:p.pictureType||({plant:'plant',secretbase:'crt',controllers:'controller'}[p.id])}));
const previewTags={
 hotpot:['Cooking game','PC','Unity','C#'],nothing:['Party card game','Tabletop','3–8 players'],
 behemoth:['VR action RPG','PCVR / PSVR2 / Quest','UE5','Blueprints'],
 plant:['Simulation game','Web','Unity','Blender'],secretbase:['Narrative puzzle game','HTML5 / PC','Unity'],
 controllers:['Alt-controller games','Physical inputs','Voice / co-op'],uprooted:['VR experience','PCVR','Unity','C#'],
 vampire:['VR game prototype','PC / Oculus','Unreal Engine','Blender'],realtime:['Graphics & tools','Unity','C#','Procedural generation'],
 grind:['Narrative life-sim','Web / PC','Unity'],cleanup:['3D game','Web / PC','Unity','Shader Graph'],
 double:['Walking simulator','Unity'],goodday:['Adventure game','Windows','Unity'],
 museum:['Exploration game','PC','UE4','Blueprints'],oceanside:['Walking simulator','Unity']
};
window.portfolioPreviewData=Object.fromEntries([...projects,...Object.values(experimentDetails)].map(p=>[p.id,{tags:previewTags[p.id]||[],text:p.summary}]));
window.portfolioPreviewData.plant.text='A real-time plant-growing game: nurture a seed over a week by observing subtle changes and deciding when to water.';
window.portfolioPreviewData.museum.text='A short exploration game following a friend’s text messages through a natural history museum.';
window.portfolioPreviewData.grind.text='A short life-simulation game about juggling everyday demands and the pursuit of happiness.';
window.portfolioPreviewData.uprooted.text='An interactive VR experience using unfamiliar hand interactions to explore displacement as Shenzhen’s urban villages are transformed.';
let visited = new Set();
let mode='journey', screen='welcome', current=null, motion=!reducedMotion, travelTimer=null, travelToken=0, toastTimer=null, lastFocus=null;
let junctionOffset=0, turnPair=[], carPosition=0, departureId=null, hasKey=false;
let itinerary=[], skyCommitted=false, directionsFolded=false;
const places={
 hotpot:{name:'City',weather:'Snowing',icon:'▥',sky:'❄'},
 nothing:{name:'Suburbs',weather:'Clear',icon:'⌂',sky:'☀'},
 behemoth:{name:'Swamp',weather:'Foggy',icon:'♧',sky:'≋'},
 experiments:{name:'Junkyard',weather:'Dusty',icon:'⚒',sky:'〰'}
};
const dialog=$('#project-dialog');
const getProject=id=>projects.find(p=>p.id===id)||experimentDetails[id];
function hideDirections(){const sign=$('#route-signpost');sign.hidden=true;sign.innerHTML='';delete sign.dataset.stateKey;sign.classList.remove('yard-directions','kitchen-directions','swamp-directions','house-directions','stop-complete','is-folded');if(sign.parentElement!==$('#journey'))$('#journey').insertBefore(sign,$('#car-scene'));}
function cancelTravel(keepInk=false){if(!keepInk)window.portfolioInkTransition?.cancel();directionsFolded=false;hideDirections();window.portfolioStations?.destroy();clearTimeout(travelTimer);travelToken++;$('#journey').classList.remove('flying');}
function focusContent(){const heading=$('#journey-content h1');if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true});}}
function renderProgress(){
 $('#progress').textContent=`${visited.size} / 4`;
 $('#route-stops').innerHTML=Array.from({length:5},(_,i)=>{
  const id=itinerary[i];if(!id)return '<span class="unwritten-stop" aria-hidden="true"></span>';
  if(id==='sky')return `<span class="route-stop sky-landmark" data-landmark="sky" ${screen==='gallery'?'aria-current="step"':''}><span class="node">☁</span><span>Sky Road</span></span>`;
  const p=getProject(id),discovered=visited.has(id);
  return `<button class="route-stop ${discovered?'visited':''}" data-landmark="${id}" ${discovered?`data-project="${id}"`:'disabled'} ${current===id&&screen==='station'?'aria-current="step"':''} aria-label="${discovered?'Read notes from':'On the way to'} ${p.title}"><span class="node">${discovered?'●':'○'}</span><span>${p.short}</span></button>`;
 }).join('');
 $('#souvenirs').innerHTML=projects.map((p,i)=>visited.has(p.id)?`<button class="souvenir" data-project="${p.id}" data-label="${p.title}" aria-label="Revisit ${p.title}: ${p.souvenir}">${icon(p.icon)}</button>`:`<div class="empty-compartment" aria-label="Empty keepsake compartment ${i+1}"><span>${String(i+1).padStart(2,'0')}</span></div>`).join('');
 $('#souvenirs').hidden=false;
 updateDashboard();
}
function updateClock(){
 const now=new Date();
 const date=new Intl.DateTimeFormat('en-US',{weekday:'short',month:'short',day:'numeric'}).format(now);
 const time=new Intl.DateTimeFormat('en-US',{hour:'2-digit',minute:'2-digit',hour12:false}).format(now);
 $('#dash-clock').dateTime=now.toISOString();$('#dash-clock').innerHTML=`<span>${date}</span><strong>${time}</strong>`;
 $('#dash-clock').title='Your device’s local date and time';
}
function getTurnPair(){
 const options=projects.filter(p=>!itinerary.includes(p.id));
 return options.length?Array.from({length:Math.min(2,options.length)},(_,i)=>options[(junctionOffset+i)%options.length]):[];
}
function positionReadyPrompt(){
 const sign=$('#route-signpost'),wheel=$('.steering-wheel');
 if(wheel)sign.style.setProperty('--ready-bottom',`${Math.max(24,$('#journey').getBoundingClientRect().bottom-wheel.getBoundingClientRect().top+14)}px`);
}
window.addEventListener('resize',positionReadyPrompt);
function showDirections(){
 positionReadyPrompt();
 if(skyCommitted||mode!=='journey'||dialog.open||$('.station-popover:not([hidden])'))return;
 const completed=screen==='station'&&visited.has(current);
 if(screen!=='routes'&&!completed)return;
 const sign=$('#route-signpost');
 const stateKey=`${screen}:${current}:${visited.size}:${junctionOffset}:${directionsFolded}`;
 if(!sign.hidden&&sign.dataset.stateKey===stateKey)return;
 sign.dataset.stateKey=stateKey;
 sign.classList.toggle('stop-complete',completed);
 sign.classList.toggle('is-folded',directionsFolded);
 sign.dataset.station=current||'';
 if(directionsFolded){
  sign.innerHTML=`<div class="stop-return-controls"><button class="folded-directions" data-action="resume-directions">Ready for next stop →</button><button class="reopen-stop" data-project="${current}">Read this project again ↗</button></div>`;
  sign.hidden=false;return;
 }
 turnPair=getTurnPair();const final=visited.size===projects.length;
 if(!final&&!turnPair.length)return;
 const options=final?[{id:'sky',short:'Sky Road',route:'A sunrise. The next chapter.'}]:turnPair;
 sign.classList.toggle('one-way',options.length===1);sign.classList.toggle('sky-sign',final);
 const arrows=`<div class="signpost-arms">${options.map((p,i)=>`<button class="direction-arm ${i?'points-right':'points-left'}" data-route-choice="${p.id}" data-direction="${options.length===1?'straight':i?'right':'left'}"><span class="sign-arrow" aria-hidden="true">${final?'↑':options.length===1?'→':i?'→':'←'}</span><span><small>${final?'ONE WAY · CLOUD LOOKOUT':options.length===1?'NEXT STOP':i?'TURN RIGHT':'TURN LEFT'}</small><strong>${p.short}</strong><em>${p.route}</em></span></button>`).join('')}</div>${projects.length-itinerary.length>2?'<button id="change-directions" data-action="other-turns">More destinations ⟳</button>':''}`;
 if(completed){
  const p=getProject(current),art=window.portfolioStations.previewArtwork(current);
  sign.innerHTML=`<section class="stop-summary" aria-label="${p.short}: project and next destinations"><div class="stop-project"><p class="stop-kicker">COLLECTED ALONG THE WAY</p><button class="stop-thumbnail" data-project="${p.id}" aria-label="Reopen ${p.title}">${art}<span>Read project ↗</span></button><h2>${p.title}</h2><p class="stop-description">${p.summary}</p></div><div class="stop-next"><p class="stop-kicker">WHEN YOU’RE READY</p><h2>Next up</h2>${arrows}<button class="sign-linger" data-action="linger">Stay here a little while</button></div></section>`;
 }else{
  sign.innerHTML=`<div class="signpost-header">CHOOSE YOUR FIRST STOP</div>${arrows}<div class="signpost-stem" aria-hidden="true"></div>`;
 }
 sign.hidden=false;
}
function updateDashboard(){
 $('#route-bar').dataset.state=screen;
 const place=screen==='gallery'||screen==='flying'?{name:'Above the road',weather:'Clear',icon:'↗',sky:'☁'}:
  places[screen==='travel'?departureId:current]||{name:'Driveway',weather:'Clear',icon:'⌂',sky:'☀'};
 $('#dash-location').textContent=place.name;$('#dash-weather').textContent=place.weather;
 $('#location-icon').textContent=place.icon;$('#weather-icon').textContent=place.sky;
}
function moveRouteCar(id,duration=0){
 const car=$('#route-car');
 const index=itinerary.indexOf(id);
 const next=id&&index>=0?10+20*index:0;
 car.style.transition=duration?`left ${duration}ms cubic-bezier(.42,0,.58,1)`:'none';
 car.classList.remove('facing-left');
 car.style.left=next+'%';carPosition=next;
 car.setAttribute('aria-label',id?`${duration?'Driving to':'Parked at'} ${id==='sky'?'Sky Road':getProject(id).title}`:'Parked at the starting point');
}
function collect(p){
 const fresh=!visited.has(p.id);visited.add(p.id);scene.collect(p.slot,visited.size);renderProgress();
 if(fresh){$('#souvenirs').classList.remove('new-keepsake');void $('#souvenirs').offsetWidth;$('#souvenirs').classList.add('new-keepsake');}
 showDirections();
}
function setMode(value){
 if(value===mode)return;
 // Opening the guide preserves the parked scene and all its interactions.
 // If opened in transit, pull in at the destination before unfolding it.
 if(value==='work'&&screen==='travel')arrive(current);
 if(value==='work'&&screen==='flying')renderGallery();
 mode=value;$('#journey').hidden=mode!=='journey';$('#work').hidden=mode!=='work';$('#route-bar').hidden=mode!=='journey';
 $('#journey-view').setAttribute('aria-pressed',String(mode==='journey'));$('#work-view').setAttribute('aria-pressed',String(mode==='work'));scene.active(mode==='journey');
 if(mode==='work'){hideDirections();renderWork('All');$('#work').scrollTop=0;$('#journey-view').textContent=skyCommitted?'Close guide · return to the clouds ↩':'Close guide · back to the car ↩';$('#back-road').textContent=skyCommitted?'Return to the clouds →':'Close guide · back to the car →';$('#journey-view').focus({preventScroll:true});}else{const target=screen==='welcome'?($('#welcome-letter').hidden?$('#open-letter'):$('#fold-letter')):$('#work-view');if(!target.closest('[inert]'))target.focus({preventScroll:true});else focusContent();showDirections();}
}
function setCabin(visible){
 $('#journey').classList.toggle('on-foot',!visible);
 $('#route-bar').inert=!visible;
 $('#route-bar').setAttribute('aria-hidden',String(!visible));
}
function revealInvitation(){
 const letter=$('#welcome-letter');if(screen!=='welcome'||!letter||letter.hidden)return;
 hasKey=true;letter.hidden=true;$('#open-letter').hidden=false;
 $('#open-letter').setAttribute('aria-expanded','false');
 $('#open-letter small').textContent='Read the letter again';
 $('#start-drive').hidden=false;
 $('.glovebox-scene').classList.add('invitation-ready');
 $('#start-drive').focus({preventScroll:true});
}
function stowGuide(){
 const guide=$('#work-view');
 $('#route-bar').insertBefore(guide,$('.dashboard-route'));
 guide.hidden=false;
 $('#journey').classList.remove('at-glovebox');
 setCabin(true);
}
function welcome(){
 const guide=$('#work-view');guide.remove();guide.hidden=true;
 cancelTravel();visited.clear();itinerary=[];skyCommitted=false;junctionOffset=0;departureId=null;hasKey=false;scene.reset?.();$('#journey').dataset.station='';screen='welcome';current=null;scene.sky(false);scene.scene('park');scene.stop();moveRouteCar(null);
 $('#journey').classList.add('at-glovebox');
 setCabin(false);
 radio('ENGINE OFF','A ROAD WAITING TO BE FOUND');$('#drive-note').hidden=true;
 $('#journey-content').innerHTML=`<section class="departure-scene glovebox-scene" aria-label="From the driver’s seat, an open glove compartment holds a sealed envelope">
 <div class="glovebox-interior" aria-hidden="true">
  <div class="windshield-sliver"><svg viewBox="0 0 1200 180" preserveAspectRatio="none"><path d="M0 180V110l64-55 65 68 56-90 80 96 53-67 73 74 80-81 59 70 66-94 66 94 83-56 45 65 76-95 74 85 72-32 68 88Z" fill="#17292e"/><path d="M480 180 598 128 715 180" fill="#16252a" stroke="#738c803b"/><circle cx="940" cy="44" r="15" fill="#a2b29b"/></svg></div>
  <div class="cabin-fascia"><div class="cabin-vent"></div><span class="fascia-trim"></span></div>
  <div class="glovebox-shell"><div class="glovebox-cavity"><span class="glovebox-lamp"></span><span class="box-stitch"></span></div><i class="glove-hinge hinge-left"></i><i class="glove-hinge hinge-right"></i></div>
  <div class="glovebox-lid"><span class="glove-lock"></span><span class="glove-plate">LET CURIOSITY LEAD</span></div>
 </div>
 <div class="glovebox-contents">
  <button class="envelope" id="open-letter" aria-expanded="false" aria-controls="welcome-letter"><span class="envelope-flap"></span><span class="wax-seal">r</span><span class="envelope-address">To the next traveller.<small>Break the seal</small></span></button>
  <article class="welcome-letter" id="welcome-letter" hidden><button id="fold-letter" aria-label="Fold the letter">×</button><p class="letter-date">FOUND IN THE GLOVE COMPARTMENT</p><h1>She left a road behind.</h1><p>Someone named Rachel made the worlds waiting beyond this windshield. A dinner for one. A house full of alibis. Footsteps too large to belong to anything ordinary.</p><p>Follow what draws you in. Collect what she left behind. Somewhere along the way, you may discover what connects it all.</p><p>A key was tucked inside. It opens the road ahead.</p><p class="signature">If you’re ready, turn the key.<br>Let the engine wake.</p></article>
  <button class="ignition-key" id="start-drive" hidden aria-label="Turn the car key and ignite the engine"><svg viewBox="0 0 180 90" aria-hidden="true"><ellipse cx="21" cy="45" rx="15" ry="19" fill="none" stroke="#a8a99a" stroke-width="4"/><path d="M82 35h81l10 10-9 10h-12v-7h-11v7h-13v-7h-13v7H82Z" fill="#b6b9ad" stroke="#62685c" stroke-width="2"/><path d="M94 40h61" stroke="#e4e1cb" stroke-width="3"/><rect x="29" y="15" width="64" height="62" rx="16" fill="#242c26" stroke="#777a62" stroke-width="3"/><rect x="38" y="24" width="45" height="42" rx="9" fill="#414a3a"/><path d="M55 40v-6a6 6 0 0 1 12 0v6m-14 0h16v12H53Z" fill="none" stroke="#d6cba7" stroke-width="2"/><circle cx="61" cy="46" r="2" fill="#d6cba7"/><circle cx="78" cy="24" r="2" fill="#b2735f"/></svg><span>Ignite the engine<small>Begin the journey ↗</small></span></button>
 </div><button id="skip-journey" class="glovebox-skip">Skip the journey and browse the portfolio ↗</button></section>`;
 $('#route-bar').insertBefore(guide,$('.dashboard-route'));
 $('#skip-journey').onclick=e=>{e.stopPropagation();setMode('work');};
 $('#open-letter').onclick=()=>{
  $('.glovebox-scene').classList.add('envelope-open');
  $('#welcome-letter').hidden=false;$('#open-letter').hidden=true;$('#open-letter').setAttribute('aria-expanded','true');
  $('#start-drive').hidden=true;guide.hidden=true;$('#fold-letter').focus({preventScroll:true});
 };
 $('#fold-letter').onclick=revealInvitation;
 $('#start-drive').onclick=showRoutes;renderProgress();
}
function radio(status,message){$('#radio-status').textContent=status;$('#radio-line').textContent=message;}
function showRoutes(){
 if(skyCommitted)return;
 stowGuide();
 cancelTravel();screen='routes';scene.sky(false);scene.depart?.();$('#journey').dataset.station='';$('#drive-note').hidden=true;
 radio('CROSSROADS','INDICATE YOUR NEXT TURN');
 $('#journey-content').innerHTML='';
 renderProgress();showDirections();
}
function travel(id,direction){
 const p=projects.find(p=>p.id===id);if(!p||skyCommitted||screen==='travel'||itinerary.includes(id))return;
 if(mode!=='journey')setMode('journey');stowGuide();cancelTravel();const token=travelToken;
 itinerary.push(id);junctionOffset=0;
 departureId=current;screen='travel';current=p.id;$('#journey').dataset.station='';scene.travel?.(p.scene,5600,direction||'straight');$('#drive-note').hidden=true;radio('DRIVING','→ '+places[id].name);
 $('#route-bar').dataset.turn=direction||'straight';moveRouteCar(id,motion?5600:0);
 $('#journey-content').innerHTML=`<div class="driving-caption"><span>${p.short} · ahead</span><button class="text-button" data-arrive="${id}">Skip drive →</button></div>`;
 renderProgress();focusContent();travelTimer=setTimeout(()=>{if(token===travelToken)arrive(id)},motion?5600:0);
}
const travelLines={hotpot:'The city lights come on. Somewhere above the traffic, a single kitchen window is warm.',nothing:'The towers give way to front lawns. A pink house. A forgotten wallet. What could possibly go wrong?',behemoth:'The road disappears into reeds. Fog rolls over the windshield. Something is moving out there.',experiments:'Past the last house, the road turns to gravel. Someone’s discarded idea might be your next discovery.'};
function arrive(id,illustrated=false){
 if(skyCommitted)return;
 cancelTravel(illustrated);const p=getProject(id);if(!p)return;screen='station';current=id;$('#journey').dataset.station=id;scene.arrive?.(p.scene);scene.stop();
 $('#drive-note').hidden=true;$('#toast').classList.remove('show');radio('PARKED','ENGINE IDLING');moveRouteCar(id);$('#route-bar').dataset.turn='';
 window.portfolioStations.mount(id,$('#journey-content'),{onDetails:key=>openProject(key||id),onNext:showRoutes,onMessage:()=>{},onDiscover:()=>collect(p),onPopupChange:open=>{if(open){if(id==='experiments')directionsFolded=true;hideDirections();}else showDirections();},motion});
 renderProgress();focusContent();
}
function gallery(){
 if(skyCommitted||visited.size!==projects.length)return;
 skyCommitted=true;itinerary.push('sky');
 $('#journey').dataset.station='';radio('CLIMBING','THE SKY ROAD');
 if(mode!=='journey')setMode('journey');setCabin(true);cancelTravel();screen='flying';$('#journey').classList.add('flying');$('#drive-note').hidden=true;renderProgress();moveRouteCar('sky',motion?14000:0);
 scene.fly?.(motion?14000:0);
 $('#journey-content').innerHTML=`<div class="sky-caption"><p>A new day. A road still unwritten.</p><button class="text-button" data-action="gallery-now">Arrive now →</button></div><div class="flight-memories" aria-hidden="true">${itinerary.filter(id=>id!=='sky').map((id,i)=>{const p=getProject(id);return `<div class="flight-memory flight-memory-${i}" style="--appear:${6.5+i*.85}s">${cloudShape}<div class="cloud-body">${icon(p.icon)}<strong>${p.short}</strong></div></div>`;}).join('')}</div>`;
 const token=travelToken;travelTimer=setTimeout(()=>{if(token===travelToken)renderGallery()},motion?14000:0);
}
function renderGallery(){
 if(!skyCommitted)return;
 cancelTravel();screen='gallery';scene.sky(true);moveRouteCar('sky');radio('A NEW DAY','WHERE TO NEXT?');$('#drive-note').hidden=true;$('#toast').classList.remove('show');
 $('#journey-content').innerHTML=`<section class="cloud-gallery"><p class="eyebrow">SKY ROAD · THE NEXT CHAPTER</p><h1>Where do we go <em>from here?</em></h1><p>These are the worlds I’ve helped make.<br>The next one could be ours.</p><div class="clouds">${itinerary.filter(id=>id!=='sky').map(id=>{const p=getProject(id);return `<button class="cloud-card" data-project="${p.id}">${cloudShape}<span class="cloud-body">${icon(p.icon)}<strong>${p.short}</strong><small>Revisit this world ↗</small></span></button>`;}).join('')}</div><div class="hero-actions"><a class="primary sky-invite" href="https://rachelqxl.wixsite.com/home#comp-mrti55j3" target="_blank" rel="noopener noreferrer">Let’s work together <span>↗</span></a><a class="text-button sky-portfolio" href="https://rachelqxl.wixsite.com/home" target="_blank" rel="noopener noreferrer">Browse all my work ↗</a><button class="text-button" data-action="restart">Start a new journey ↻</button></div></section>`;
 renderProgress();focusContent();
}
function renderWork(filter){
 const filters=['All','AAA / VR','Indie','Tabletop','Experiments'];
 $('#filters').innerHTML=filters.map(f=>`<button data-filter="${f}" aria-pressed="${f===filter}">${f}</button>`).join('');
 const list=[...projects.filter(p=>p.id!=='experiments'),...Object.values(experimentDetails)].filter(p=>filter==='All'||p.category===filter).sort((a,b)=>(a.id==='behemoth'?-1:b.id==='behemoth'?1:0));
 $('#project-grid').innerHTML=list.map(p=>`<button class="project-card" data-project="${p.id}" aria-label="View ${p.title}"><div class="project-art" style="--art:${p.art}">${icon(p.icon)}<span class="art-caption">${p.category.toUpperCase()} / ${p.date}</span><span class="art-arrow">↗</span></div><div class="card-info"><small>${p.role}</small><h2>${p.title}</h2><p>${p.intro||p.summary}</p></div></button>`).join('');
}
const guideDialog=$('#guide-dialog');
function openGuide(){
 const fieldNotes={hotpot:['City · snowy evenings','A small pot, still warm. Best found beside a quiet kitchen window.'],nothing:['Suburbs · suspiciously quiet','A blush-pink packet. Often found wherever the excuses are least convincing.'],behemoth:['Swamp · low visibility','An antlered silhouette. Look for enormous tracks, and listen before you step.'],experiments:['Junkyard · curious signals','A pocket of possibilities. Turn over a discarded idea; it may still be alive.']};
 $('#guide-entries').innerHTML=projects.map((p,i)=>`<section><div class="guide-specimen">${icon(p.icon)}<span class="guide-specimen-number">${String(i+1).padStart(2,'0')}</span></div><div class="guide-observation"><span class="guide-stop-number">${fieldNotes[p.id][0]}</span><h3>${p.short}</h3><p>${fieldNotes[p.id][1]}</p><span class="guide-collectible">KEEPSAKE · ${p.souvenir}</span></div></section>`).join('');
 guideDialog.showModal();$('#close-guide').focus({preventScroll:true});
}
$('#close-guide').onclick=()=>guideDialog.close();
$('#guide-browse').onclick=()=>{guideDialog.close();setMode('work');};
guideDialog.addEventListener('click',e=>{if(e.target===guideDialog){const r=guideDialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)guideDialog.close();}});
function openProject(id){
 const p=getProject(id);if(!p)return;lastFocus=document.activeElement;if(mode==='journey'&&!visited.has(p.stationId||p.id))collect(getProject(p.stationId||p.id));
 hideDirections();
 $('#detail-body').innerHTML=`<article class="detail-content"><div class="detail-heading"><div><p class="eyebrow">${p.category.toUpperCase()} / ${p.date}</p><h1 id="detail-title">${p.title}</h1></div>${icon(p.icon,p.souvenir)}</div><p class="detail-summary">${p.summary}</p><div class="detail-meta"><div><span>MY ROLE</span>${p.role}</div><div><span>PLATFORM & TOOLS</span>${p.platform}</div><div><span>PROJECT PERIOD</span>${p.date}</div></div><div class="detail-columns"><section><h2>What I brought to the project</h2><ul>${p.contributions.map(t=>`<li>${t}</li>`).join('')}</ul></section><section><h2>${p.caseTitle}</h2><p>${p.caseText}</p></section></div><div class="detail-media" style="--art:${p.art}">${icon(p.icon)}<div><h2>${p.mediaTitle}</h2><p>${p.mediaText}</p>${p.video?`<button class="play-video" data-video="${p.video}">▶ Play project video</button>`:`<a href="${p.url}" target="_blank" rel="noopener noreferrer">View project imagery & full case study ↗</a>`}</div></div>${p.video?`<p class="media-fallback">Video needs an internet connection. <a href="https://www.youtube.com/watch?v=${p.video}" target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a></p>`:''}<div class="detail-bottom"><a href="${p.url}" target="_blank" rel="noopener noreferrer">Source & full case study: my existing portfolio ↗</a><button class="primary dark" data-action="detail-next">${mode==='work'?'Back to the Travel Guide':skyCommitted?'Back to the clouds':'Back to the roadside'} <span>→</span></button></div></article>`;
 dialog.showModal();dialog.scrollTop=0;document.body.style.overflow='hidden';$('#close-detail').focus();
}
function closeProject(){dialog.close();}
dialog.addEventListener('close',()=>{document.body.style.overflow='';$('#detail-body').innerHTML='';window.portfolioStations?.closePreview?.();if(lastFocus?.isConnected&&!lastFocus.closest('[hidden]'))lastFocus.focus({preventScroll:true});else if(mode==='journey')focusContent();else $('#journey-view').focus();showDirections();});
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeProject();}});
$('#close-detail').onclick=closeProject;
$('#home').onclick=()=>{setMode('journey');welcome();focusContent();};
$('#journey-view').onclick=()=>setMode('journey');$('#work-view').onclick=openGuide;$('#back-road').onclick=()=>setMode('journey');
function syncMotion(){$('#journey').dataset.motion=String(motion);scene.motion(motion);window.portfolioStations?.setMotion?.(motion);$('#motion').setAttribute('aria-pressed',String(!motion));$('#motion').setAttribute('aria-label',motion?'Pause scenery animation':'Resume scenery animation');$('#motion').innerHTML=motion?'Ⅱ <span>Pause scenery</span>':'▷ <span>Resume scenery</span>';if(!motion&&screen==='flying')renderGallery();else if(!motion&&screen==='travel')arrive(current);}
$('#motion').onclick=()=>{motion=!motion;syncMotion();};
document.addEventListener('click',e=>{
 if(mode==='journey'&&screen==='welcome'&&e.target.closest('#journey')&&!e.target.closest('#welcome-letter,#open-letter,#home'))revealInvitation();
 const el=e.target.closest('button');if(!el)return;
 if(el.dataset.routeChoice){if(el.dataset.routeChoice==='sky')gallery();else travel(el.dataset.routeChoice,el.dataset.direction);}
 else if(el.dataset.arrive)arrive(el.dataset.arrive);
 else if(el.dataset.project){
  if(el.classList.contains('cloud-card')&&motion&&el.animate){
   if(el.dataset.bouncing)return;el.dataset.bouncing='true';
   el.animate([{translate:'0 0',scale:1},{translate:'0 -12px',scale:1.05,offset:.38},{translate:'0 3px',scale:.98,offset:.7},{translate:'0 0',scale:1}],{duration:420,easing:'ease-out'}).finished.then(()=>{delete el.dataset.bouncing;if(el.isConnected&&screen==='gallery')openProject(el.dataset.project);},()=>{delete el.dataset.bouncing;});
  }else openProject(el.dataset.project);
 }
 else if(el.dataset.filter){const f=el.dataset.filter;renderWork(f);[...$('#filters').children].find(b=>b.dataset.filter===f).focus();}
 else if(el.dataset.video){const id=el.dataset.video;if(!/^[\w-]{11}$/.test(id))return;$('.detail-media').innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&start=5" title="BEHEMOTH project video" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;}
 else switch(el.dataset.action){case'linger':directionsFolded=true;hideDirections();showDirections();$('#route-signpost button')?.focus({preventScroll:true});break;case'resume-directions':directionsFolded=false;hideDirections();showDirections();$('#route-signpost button')?.focus({preventScroll:true});break;case'other-turns':junctionOffset++;hideDirections();showDirections();break;case'work':openGuide();break;case'restart':setMode('journey');welcome();focusContent();break;case'gallery-now':renderGallery();break;case'detail-next':closeProject();break;}
});
document.addEventListener('visibilitychange',()=>scene.active(!document.hidden&&mode==='journey'));
document.addEventListener('portfolio-yard-ready',()=>showDirections());
document.addEventListener('portfolio-on-foot',()=>{if(screen==='station')setCabin(false);});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&screen==='welcome'&&!dialog.open&&mode==='journey')revealInvitation();});
updateClock();setInterval(updateClock,1000);welcome();syncMotion();
