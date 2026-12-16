/* Portfolio content comes from Rachel's existing portfolio; links stay with each case study.
   Project pages load their native video players directly; playback uses YouTube's controls. */
'use strict';
const $ = s => document.querySelector(s);
const scene = window.portfolioScene;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
let envelopeCluePlayed = false;
let welcomeAmbienceTimer = 0;
window.portfolioAudio?.preload?.('MUS_Clue_Sting_01');
const drawings = {
  deer: '<path d="M30 37 21 24 23 10M22 26 11 21 8 11M21 23 12 8M70 37 79 24 77 10M78 26 89 21 92 11M79 23 88 8" fill="none" stroke="#d7c59c" stroke-width="5" stroke-linecap="round"/><path d="m30 37 20 6 20-6-8 33-12 17-12-17Z" fill="#9b8967"/><path d="m30 39-15-5 11 16 10 2m34-13 15-5-11 16-10 2" fill="#697052"/><path d="m40 49 3 11m17-11-3 11" stroke="#35392a" stroke-width="3"/><path d="m44 73 6 7 6-7" fill="#35392a"/>',
  pot: '<path d="M31 28q-12-10 0-21m19 21q-12-10 0-21m19 21q-12-10 0-21" fill="none" stroke="#f6ddbf" stroke-width="3" stroke-linecap="round"/><path d="M20 48H9v15h15m56-15h11v15H76" fill="none" stroke="#c66a54" stroke-width="5"/><path d="M18 46h64l-9 35H27Z" fill="#d48067"/><ellipse cx="50" cy="46" rx="33" ry="12" fill="#f1bc83"/><ellipse cx="50" cy="46" rx="27" ry="8" fill="#b9614f"/><path d="m32 44 10-5 5 6m13-3 7 6m-16-1 3 5" fill="none" stroke="#d5c39a" stroke-width="5" stroke-linecap="round"/><path d="m32 43 4 5m30-6-5 6" stroke="#84a782" stroke-width="3"/><path d="M31 68h38" stroke="#efbca2" stroke-width="2"/>',
  condom: '<g transform="rotate(-10 50 50)"><path d="m20 16 6 3 6-3 6 3 6-3 6 3 6-3 6 3 6-3 6 3 6-3v68l-6-3-6 3-6-3-6 3-6-3-6 3-6-3-6 3-6-3-6 3Z" fill="#f0dce1" stroke="#fff9f4" stroke-width="2"/><circle cx="50" cy="49" r="21" fill="none" stroke="#aa7b90" stroke-width="3"/><circle cx="50" cy="49" r="16" fill="none" stroke="#fff9f4" stroke-width="2"/><path d="M45 45q5-7 10 0v12H45Z" fill="#f8efe6"/><path d="M49 40v-3h3v3" stroke="#f8efe6" stroke-width="3"/><path d="M27 23h46M27 77h46" stroke="#aa7b90" stroke-width="1"/></g>',
  spark: '<rect x="22" y="24" width="56" height="60" rx="8" fill="#b6c8af"/><path d="M34 24v-9h32v9" fill="none" stroke="#e5cfad" stroke-width="4"/><path d="m50 32 5 16 16 5-16 5-5 16-5-16-16-5 16-5Z" fill="#f3e1b7"/><circle cx="50" cy="53" r="5" fill="#7d957e"/>'
};
const icon = (name, label='') => `<svg viewBox="0 0 100 100" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'} xmlns="http://www.w3.org/2000/svg">${drawings[name]}</svg>`;
const escapeMarkup = value => String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function projectPicture(p,index=0,single=false){
 if(p.coverProjects&&!single)return `<div class="experiment-cover">${p.coverProjects.map(item=>`<figure>${projectPicture(item,0,true)}<figcaption>${escapeMarkup(item.title)}</figcaption></figure>`).join('')}</div>`;
 if(p.collection&&!single)return `<div class="collection-mosaic">${p.collection.map((item,i)=>{
  const photoIndex=p.images.findIndex(photo=>photo.originalUrl===item.imageUrl);
  return `<div class="collection-tile ${photoIndex<0?'collection-note':''}">${photoIndex>=0?projectPicture(p,photoIndex,true):`<small>EXPERIMENT ${String(i+1).padStart(2,'0')}</small>`}<span>${escapeMarkup(item.title)}</span></div>`;
 }).join('')}</div>`;
 const photo=p.images?.[index];return photo?`<img class="real-project-image" src="${escapeMarkup(photo.src)}" alt="${escapeMarkup(photo.alt||p.title+' — project image')}" decoding="async">`:icon(p.icon);
}
function projectPhotos(p){
 if(p.coverProjects)return `<section class="detail-photo-lead" aria-label="Project images"><figure class="project-photo experiment-cover-full">${projectPicture(p)}<figcaption>Selected experiments · games, VR, installations and alternative controllers</figcaption></figure></section>`;
 const photos=p.collection?`<figure class="project-photo collection-full">${projectPicture(p)}<figcaption>Seven experiments · rendering, procedural tools and playful interaction</figcaption></figure>`:(p.images||[]).map((photo,i)=>`<figure class="project-photo">${projectPicture(p,i)}<figcaption>${escapeMarkup(photo.alt||p.title)}</figcaption></figure>`).join('');
 return photos?`<section class="detail-photo-lead" aria-label="Project images"><div class="project-photo-grid">${photos}</div></section>`:'';
}
function projectMedia(p){
 const films=(p.videos||[]).filter(v=>/^[\w-]{11}$/.test(v.id)).map(video=>`<article class="project-film"><div class="film-screen"><iframe src="https://www.youtube-nocookie.com/embed/${escapeMarkup(video.id)}?start=${Math.max(0,Number(video.start)||0)}" title="${escapeMarkup(video.title||p.title)}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div><div class="film-caption"><div><span class="media-type">${video.kind==='talk'?'TALK / PROCESS':'PROJECT VIDEO'}</span><h3>${escapeMarkup(video.title||p.title)}</h3></div><a class="watch-youtube" href="${escapeMarkup(video.url||'https://www.youtube.com/watch?v='+video.id)}" target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a></div></article>`).join('');
 return `<section class="detail-real-media" aria-label="Project videos">${films}${p.sourceNote?`<p class="media-source-note">${escapeMarkup(p.sourceNote)}</p>`:''}<p class="media-source"><a href="${escapeMarkup(p.url)}" target="_blank" rel="noopener noreferrer">${p.playUrl?'Full project notes':'Original project page'} ↗</a>${p.playUrl?` · <a href="${escapeMarkup(p.playUrl)}" target="_blank" rel="noopener noreferrer">Play the game ↗</a>`:''}</p></section>`;
}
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
  {id:'experiments',title:'The Experimental Detours',short:'Experiments',date:'Ongoing',category:'Experiments',route:'Prototypes & unusual interactions',routeNote:'Creative coding · alternative controllers · VR',icon:'spark',souvenir:'A pocket of possibilities',slot:'hang',scene:'experiments',art:'#5b796d',role:'Designer & Prototyper · varies by project',platform:'Unity · VR · physical computing',url:'https://rachelqxl.wixsite.com/home#prototypes',
   intro:'Follow a question. See where it goes.',quote:'“The detours are part of the journey. I use small prototypes to explore new feelings, unfamiliar inputs, and unexpected ways to play.”',
   summary:'A collection of explorations into game feel, emotional systems, real-time graphics, and alternative interfaces.',
   contributions:[],
   caseTitle:'A space for questions',caseText:'These experiments explore what interactions can express. The full archive also includes alternative-controller games, visual puzzles, and real-time graphics explorations. This stop groups those smaller projects into one detour; the archive contains their individual pages.',mediaTitle:'Explore the experiment archive',mediaText:'Browse prototypes, technical explorations, and emotion-driven systems on the existing portfolio.'}
];
const experimentDetails={
 plant:{id:'plant',stationId:'experiments',title:'Realistic Plant-Growing Simulator',short:'Plant-Growing Simulator',date:'2020',category:'Experiments',icon:'spark',souvenir:'A growing idea',art:'#607862',role:'Solo designer & developer',platform:'Web · Unity',url:'https://rachelqxl.wixsite.com/home/realisticplantgrowingsim',summary:'A real-time growing sim about reading a plant’s subtle signals, waiting, and wondering whether you are doing the right thing.',contributions:['Designed a solo plant-growing experience during the Babycastles Residency.','Explored delayed feedback and uncertainty as the core of the interaction.'],caseTitle:'Learning to notice',caseText:'The full game unfolds over a week in real time. Rather than instant rewards, small changes ask the player to observe and interpret. The quick growth here is a playful introduction to that project.',mediaTitle:'A plant with a life of its own',mediaText:'Read the development story and watch the residency presentation.'},
 secretbase:{id:'secretbase',stationId:'experiments',title:'Come On Into My Secret Base',short:'Secret Base',date:'2022',category:'Experiments',icon:'spark',souvenir:'A hidden signal',art:'#495b60',role:'Game jam collaborator',platform:'Web · Windows · macOS · Unity',url:'https://rachelqxl.wixsite.com/home/real-time-experiments#comp-mxdpehed',playUrl:'https://helixngc7293.itch.io/come-on-in-to-my-secret-base-in-the-woods-with-ink-answersle-freak',summary:'A visual narrative puzzle made in 48 hours. Adjusting image exposure reveals hidden worlds and clues.',contributions:['Collaborated on a Global Game Jam 2022 project exploring the theme Duality.','Used brightness and greyscale imagery as the central discovery mechanic.'],sourceLabel:'Secret Base on my portfolio',caseTitle:'An image is more than it appears',caseText:'The original game asks players to uncover four hidden numbers. Changing the exposure changes what the player can perceive, turning a familiar image control into a puzzle.',mediaTitle:'Find the hidden numbers',mediaText:'Play the original game and see the team credits on itch.io.'},
};
// Small-project pool follows the Prototypes and Experiments section of Rachel's site.
const moreExperiments=[
 ['shield','Motion-Controlled Shield','A wearable foam shield lets players raise and angle it to deflect an incoming energy beam.','Co-designer & programmer','PC · Unity / C# · Adafruit FLORA','https://rachelqxl.wixsite.com/home/motion-controlled-shield','Co-designed the shield and blocking interaction, connected motion-sensor data to Unity, and helped fabricate the foam shield.','A sensor behind the shield’s glowing core sends its orientation to the game, making blocking a full-body gesture.','relic','2018–2019'],
 ['movingout','Moving Out','Two players carry a cardboard mattress around obstacles as they move into a new apartment.','Level designer & 3D artist','PC · Unity / C# · Blender · phone gyroscope','https://rachelqxl.wixsite.com/home/moving-out','Co-designed the player controller, designed the level, and blocked out its geometry.','A phone gyroscope tracks the cardboard mattress’s orientation. Players coordinate their movements to keep it from getting dirty.','relic','2019'],
 ['ihateyou','I Hate You','A two-player LAN game in which spoken commands control a race between a virus and a white blood cell.','Game & level designer','Unity · microphone · local network','https://rachelqxl.wixsite.com/home/i-hate-you','Co-designed the concept and blocked out the level using existing models.','Voice recognition turns two shouted phrases into movement commands.','relic','2018'],
 ['myecho','My Echo','An interactive mountain simulation that plays your voice back with a delayed echo.','Installation creator','Windows · macOS · Unity · microphone','https://rachelqxl.wixsite.com/home/myecho','Created a Unity installation that captures a visitor’s voice and plays it back with reverb.','Made during pandemic isolation, the installation recreates the experience of calling out across a mountain landscape.','relic','2021'],
 ['uprooted','Uprooted','An interactive VR experience about displacement as Shenzhen’s urban villages are transformed.','Concept, narrative & gameplay prototyping','PCVR · Unity / C# · Blender','https://rachelqxl.wixsite.com/home/uprooted-1','Co-designed hand interactions that let players act out work and demolition in VR.','Players relearn how to use their hands as the world around them changes.','plant'],
 ['vampire','Vampire Simulation','A VR experiment about becoming a vampire and discovering a different way to perceive and move.','Concept, narrative & level design · 3D art','PC · Oculus VR · Unreal Engine · Blender','https://rachelqxl.wixsite.com/home/vampire-simulation','Co-designed and prototyped VR mechanics for perception and physical stealth.','Different images for each eye and physical stealth actions make the transformation something the player experiences.','relic'],
 ['realtime','Real-Time Experiments','Unity experiments spanning render-texture portals, procedural generation, flocking, and VR interaction.','Real-time graphics & tools experiments','Unity / C# · Oculus Rift experiments','https://rachelqxl.wixsite.com/home/real-time-experiments','Explored rendering and procedural techniques in game engines.','The collection includes portals in Cabin, a configurable cabinet generator, and terrain that generates as the player moves.','crt'],
 ['grind','A Grind Named Life 磨你人生','A short life simulation about juggling everyday demands and the pursuit of happiness.','Co-designer · narrative, level design & environment art','Web / PC · Unity · CiGA Game Jam 2020','https://rachelqxl.wixsite.com/home/a-grind-named-life','Co-designed the concept and narrative, built the level layout, and created 3D environment art.','The game uses competing numerical goals to explore overwork and consumerism in urban China.','controller'],
 ['cleanup','Clean Your Shit Up','A 3D game-jam experiment inspired by people who like to keep their space clean.','Concept & technical art','Web / PC · Unity · Shader Graph · Blender','https://rachelqxl.wixsite.com/home/clean-your-shit-up','Co-designed the concept, scripted object behavior, and created shaders.','Everyday tidying provided a playful starting point for the jam’s Repair theme.','controller'],
 ['double','Double R.','A walking simulator exploring the awkwardness and social anxiety of introverted life.','Co-designer · level & gameplay programming','PC · Unity / C#','https://rachelqxl.wixsite.com/home/double-r','Co-designed and implemented the high-school level, dialogue, and crowd behavior.','A familiar social space becomes a setting for awkward encounters and internal tension.','crt'],
 ['goodday','Good Day 好日子','A strange adventure through a rice-field-themed casino, made for a seven-day game jam.','Co-designer · environment, characters & props','Unity · Windows · 7dfps 2021','https://rachelqxl.itch.io/good-day','Co-designed the game and developed the level, environment, characters, and props.','Explore an unusual casino and encounter the fears hiding within it.','relic'],
 ['museum','A Day in the Museum','Follow a friend’s text messages through the exhibits of a natural history museum.','Level designer, programmer & artist · Forest Hall','Unreal Engine 4 · Blueprints · PC','https://rachelqxl.wixsite.com/home/a-day-in-the-museum','Designed the narrative sequence and built the Forest Hall, one of three museum rooms.','Spatial navigation, exhibit landmarks, and messages from a friend guide the visit.','relic'],
 ['oceanside','Oceanside','A walking simulator about a robot recycling an island’s trash to power the city overhead.','Co-designer · player controller & level blockout','PC · macOS · Unity / C#','https://rachelqxl.wixsite.com/home/oceanside','Co-designed the concept, programmed player-controller logic, and blocked out the level.','A robot’s routine connects a deserted island to the human city above.','relic']
];
for(const [id,title,summary,role,platform,url,contribution,caseText,pictureType,date='Prototype / experiment'] of moreExperiments){
 experimentDetails[id]={id,stationId:'experiments',title,short:title,date,category:'Experiments',icon:'spark',souvenir:'A found idea',art:'#263f49',role,platform,url,summary,contributions:[contribution],caseTitle:'The interaction',caseText,mediaTitle:'Explore the original project',mediaText:'Project information and links from my existing portfolio.',pictureType};
}
// Verified portfolio material is shared by the guide, object previews and detail pages.
for(const p of [...projects,...Object.values(experimentDetails)]){
 const source=window.portfolioSources?.[p.id];
 if(source){Object.assign(p,source);delete p.video;}
}
// Keep the stop overview in sync with the complete, source-verified experiment pool.
projects.find(p=>p.id==='experiments').coverProjects=['uprooted','museum','plant','myecho','oceanside','shield'].map(id=>experimentDetails[id]).filter(p=>p?.images?.length);
const experimentBriefs={
 secretbase:'A short visual narrative puzzle made in 48 hours, where changing image exposure reveals hidden clues.',
 myecho:'An interactive mountain simulation that echoes the visitor’s voice, expressing a longing for escape during isolation.',
 double:'A walking simulator exploring the awkwardness and social anxiety of introverted life.',
 ihateyou:'A voice-controlled, two-player LAN chase between a virus and a white blood cell.',
 realtime:'A collection of real-time graphics experiments exploring portals, procedural generation, shaders, flocking, and VR interaction.',
 cleanup:'A 3D game-jam experiment that turns the urge to keep a space clean into playful interactions.',
 goodday:'A short adventure about meeting your sugar daddy in a Vietnamese rice-field-themed casino.'
};
projects.find(p=>p.id==='experiments').projectOverviews=Object.values(experimentDetails).map(p=>({
 id:p.id,title:p.title,brief:experimentBriefs[p.id]||p.summary,platform:p.platform
}));
function contributionList(p){
 if(p.projectOverviews)return `<ul class="experiment-overviews">${p.projectOverviews.map(item=>`<li data-overview-project="${item.id}"><strong>${item.title}</strong> — ${item.brief}<span class="overview-tools">${item.platform}</span></li>`).join('')}</ul>`;
 return `<ul>${p.contributions.map(t=>`<li>${t}</li>`).join('')}</ul>`;
}
window.experimentCatalog=Object.values(experimentDetails).map(p=>({id:p.id,title:p.title,text:p.summary,pictureType:p.pictureType||({plant:'plant',secretbase:'crt'}[p.id])}));
const previewTags={
 hotpot:['Cooking game','PC','Unity','C#'],nothing:['Party card game','Tabletop','3–8 players'],
 behemoth:['VR action RPG','PCVR / PSVR2 / Quest','UE5','Blueprints'],
 plant:['Simulation game','Web','Unity','Blender'],secretbase:['Narrative puzzle game','Web / Windows / macOS','Unity'],
 shield:['Wearable controller','Adafruit FLORA','Unity','C#'],movingout:['Local co-op','Phone gyroscope','Unity'],
 ihateyou:['Voice control','LAN multiplayer','Unity'],myecho:['Interactive installation','Microphone','Unity'],uprooted:['VR experience','PCVR','Unity','C#'],
 vampire:['VR game prototype','PC / Oculus','Unreal Engine','Blender'],realtime:['Graphics & tools','Unity','C#','Procedural generation'],
 grind:['Narrative life-sim','Web / PC','Unity'],cleanup:['3D game','Web / PC','Unity','Shader Graph'],
 double:['Walking simulator','PC','Unity','C#'],goodday:['Adventure game','Windows','Unity'],
 museum:['Exploration game','PC','UE4','Blueprints'],oceanside:['Walking simulator','PC / macOS','Unity','C#']
};
window.portfolioPreviewData=Object.fromEntries([...projects,...Object.values(experimentDetails)].map(p=>[p.id,{tags:previewTags[p.id]||[],text:p.summary,picture:p.images?.length?projectPicture(p):null}]));
const chapters={
 hotpot:{name:'Where Small Things Matter',short:'Small things',hint:'A warm window. A quiet evening.',note:'I keep coming back to small moments: a little warmth, a familiar gesture, the things that make us feel less alone.'},
 nothing:{name:'Everyone Has a Story',short:'Everyone Has a Story',hint:'An ordinary house. Unlikely explanations.',note:'What if one ridiculous excuse became a story we could only tell together? I learned to leave room for players’ creativity: improvising, building on each other’s ideas, and finding humor in intimacy, at their own pace.'},
 behemoth:{name:'Learning to Face Giants',short:'Facing giants',hint:'Deep woods. Something larger than me.',note:'I chase that epic, impossible scale. VR taught me to build immersion through tactile moments: reaching, gripping, and feeling a world respond. Even facing a giant, I want you to feel truly there.'},
 experiments:{name:'Room to Wonder',short:'Room to wonder',hint:'Follow the signal beyond the last streetlight.',note:'I need somewhere to ask: what happens if I try this? Some experiments become something. Others change how I see.'}
};
window.portfolioChapters=chapters;
let visited = new Set();
let mode='journey', screen='welcome', current=null, motion=!reducedMotion, travelTimer=null, travelToken=0, toastTimer=null, lastFocus=null;
let junctionOffset=0, turnPair=[], carPosition=0, departureId=null, hasKey=false;
let itinerary=[], skyCommitted=false, directionsFolded=false;
let keepsakeReveal=null;
const places={
 hotpot:{name:'City',weather:'Snowing',icon:'▥',sky:'❄'},
 nothing:{name:'Suburbs',weather:'Clear',icon:'⌂',sky:'☀'},
 behemoth:{name:'Swamp',weather:'Foggy',icon:'♧',sky:'≋'},
 experiments:{name:'Junkyard',weather:'Dusty',icon:'⚒',sky:'〰'}
};
const dialog=$('#project-dialog');
const getProject=id=>projects.find(p=>p.id===id)||experimentDetails[id];
const exteriorAmbiences={hotpot:'AMB_EXT_Bed_Winter_01',nothing:'AMB_EXT_Bed_Neighborhood_01',behemoth:'AMB_EXT_Bed_Swamp_01',experiments:'AMB_EXT_Bed_Junkyard_01'};
const interiorAmbiences={hotpot:'AMB_INT_Bed_Winter_01',nothing:'AMB_INT_Bed_Neighborhood_01'};
function exteriorAmbience(id){return exteriorAmbiences[id]||'AMB_EXT_Bed_Winter_01';}
function interiorAmbience(id){return interiorAmbiences[id]||exteriorAmbience(id);}
function randomTravelMusic(){return ['MUS_Travel_01','MUS_Travel_02','MUS_Travel_03'][Math.floor(Math.random()*3)];}
function hideDirections(){const sign=$('#route-signpost');sign.hidden=true;sign.innerHTML='';delete sign.dataset.stateKey;sign.classList.remove('yard-directions','kitchen-directions','swamp-directions','house-directions','stop-complete','is-folded');if(sign.parentElement!==$('#journey'))$('#journey').insertBefore(sign,$('#car-scene'));}
function cancelTravel(keepInk=false){keepsakeReveal?.cancel();if(!keepInk)window.portfolioInkTransition?.cancel();directionsFolded=false;hideDirections();window.portfolioStations?.destroy();clearTimeout(travelTimer);travelToken++;$('#journey').classList.remove('flying');}
function focusContent(){const heading=$('#journey-content h1');if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true});}}
function renderProgress(){
 $('#progress').textContent=`${visited.size} / 4`;
 $('#route-stops').innerHTML=Array.from({length:5},(_,i)=>{
  const id=itinerary[i];if(!id)return '<span class="unwritten-stop" aria-hidden="true"></span>';
  if(id==='sky')return `<span class="route-stop sky-landmark" data-landmark="sky" ${screen==='gallery'?'aria-current="step"':''}><span class="node">☁</span><span>Sky Road</span></span>`;
  const p=getProject(id),discovered=visited.has(id);
  return `<button class="route-stop ${discovered?'visited':''}" data-landmark="${id}" ${discovered?`data-project="${id}"`:'disabled'} ${current===id&&screen==='station'?'aria-current="step"':''} aria-label="${discovered?'Read notes from '+p.title:'On the way to '+chapters[id].name}"><span class="node">${discovered?'●':'○'}</span><span>${chapters[id].short}</span></button>`;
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
 if(keepsakeReveal||skyCommitted||mode!=='journey'||dialog.open||$('.station-popover:not([hidden])'))return;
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
 if(final)window.portfolioAudio?.preload?.(['MUS_Outro_01','AMB_EXT_Bed_Outro_01','SFX_Car_Ascend_01']);
 if(!final&&!turnPair.length)return;
 const options=final?[{id:'sky',short:'Sky Road',route:'Up the mountain. Beyond the horizon.'}]:turnPair;
 sign.classList.toggle('one-way',options.length===1);sign.classList.toggle('sky-sign',final);
 const arrows=`<div class="signpost-arms">${options.map((p,i)=>`<button class="direction-arm ${i?'points-right':'points-left'}" data-route-choice="${p.id}" data-direction="${options.length===1?'straight':i?'right':'left'}"><span class="sign-arrow" aria-hidden="true">${final?'↑':options.length===1?'→':i?'→':'←'}</span><span><small>${final?'ONE WAY · CLOUD LOOKOUT':options.length===1?'NEXT STOP':i?'TURN RIGHT':'TURN LEFT'}</small><strong>${chapters[p.id]?.name||p.short}</strong><em>${chapters[p.id]?.hint||p.route}</em></span></button>`).join('')}</div>${projects.length-itinerary.length>2?'<button id="change-directions" data-action="other-turns">More destinations ⟳</button>':''}`;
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
 const place=screen==='gallery'?{name:'Above the road',weather:'Clear',icon:'↗',sky:'☁'}:screen==='flying'?{name:'Mountain road',weather:'Dawn',icon:'↗',sky:'☀'}:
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
 car.setAttribute('aria-label',id?`${duration?'Driving to':'Parked at'} ${id==='sky'?'Sky Road':chapters[id].name}`:'Parked at the starting point');
}
function collect(p){
 const fresh=!visited.has(p.id);visited.add(p.id);scene.collect(p.slot,visited.size);renderProgress();
 if(fresh){window.portfolioAudio?.play('SFX_Achievement_Added_01',{volume:1});window.portfolioAudio?.play('SFX_Pouch_Close_01',{volume:1});$('#souvenirs').classList.remove('new-keepsake');void $('#souvenirs').offsetWidth;$('#souvenirs').classList.add('new-keepsake');}
 showDirections();
}
async function revealKeepsake(p){
 if(visited.has(p.id))return;
 if(keepsakeReveal)return keepsakeReveal.promise;
 window.portfolioAudio?.preload?.('SFX_Achievement_Whoosh_01');
 window.portfolioAudio?.preload?.('MUS_Clue_Sting_03');
 hideDirections();
 const layer=document.createElement('div');layer.className='keepsake-reveal';
 layer.innerHTML=`<div class="keepsake-announcement" role="status"><small>NEW KEEPSAKE UNLOCKED</small><strong>${p.id==='behemoth'?'An antlered reminder':p.souvenir}</strong><p>Something to carry from here.</p></div><div class="keepsake-flight" aria-hidden="true">${icon(p.icon)}</div><button class="keepsake-continue">Continue →</button>`;
 document.body.append(layer);
 window.portfolioAudio?.play('MUS_Clue_Sting_03',{bus:'music',volume:0.7});
 const token={canceled:false,animations:[],cancel(){this.canceled=true;this.animations.forEach(a=>a.cancel());layer.remove();}};
 keepsakeReveal=token;
 token.promise=(async()=>{
  const sprite=layer.querySelector('.keepsake-flight'),message=layer.querySelector('.keepsake-announcement');
  const oldFocus=document.activeElement;
  const proceed=layer.querySelector('button');proceed.focus({preventScroll:true});
  let skip=false;
  proceed.onclick=()=>{skip=true;token.animations.forEach(a=>{try{a.finish();}catch{}});};
  layer.onkeydown=e=>{if(e.key==='Escape'){e.preventDefault();proceed.click();}if(e.key==='Tab'){e.preventDefault();proceed.focus();}};
  const animate=async(el,frames,opts)=>{if(token.canceled)return;const a=el.animate(frames,{fill:'forwards',...opts,duration:skip?1:opts.duration});token.animations.push(a);await a.finished.catch(()=>{});};
  try{
   // Reveal the collection itself on foot, without bringing back the whole cabin.
   let destination=$('#souvenirs').children[projects.indexOf(p)];
   if($('#journey').classList.contains('on-foot')){
    const tray=document.createElement('div');tray.className='keepsake-pocket';
    tray.innerHTML=`<small>KEEPSAKES · BACK IN THE CAR</small><div class="keepsake-pocket-slots">${$('#souvenirs').innerHTML}</div>`;
    tray.querySelectorAll('button').forEach(b=>{b.tabIndex=-1;b.removeAttribute('data-project');});
    layer.append(tray);destination=tray.querySelector('.keepsake-pocket-slots').children[projects.indexOf(p)];
   }
   await animate(sprite,[{opacity:0,transform:'translate(-50%,-50%) scale(.8)'},{opacity:1,transform:'translate(-50%,-50%) scale(1)',offset:.25},{opacity:1}],{duration:1100,easing:'ease-out'});
   if(token.canceled)return;
   const from=sprite.getBoundingClientRect(),to=destination.getBoundingClientRect();
   const dx=to.left+to.width/2-from.left-from.width/2,dy=to.top+to.height/2-from.top-from.height/2;
   message.style.opacity='0';proceed.style.visibility='hidden';
   if(motion){
    window.portfolioAudio?.play('SFX_Achievement_Whoosh_01',{volume:1});
    await animate(sprite,[{transform:'translate(-50%,-50%) scale(1)'},{transform:`translate(calc(-50% + ${dx*.42}px),calc(-50% + ${Math.min(-55,dy*.15)}px)) scale(.8)`,offset:.45},{transform:`translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) scale(${Math.min(to.width,to.height)/96})`}],{duration:850,easing:'cubic-bezier(.45,0,.25,1)'});
   }else await animate(sprite,[{opacity:1},{opacity:0}],{duration:180});
   if(token.canceled)return;
   collect(p);
   if(destination.isConnected&&destination.closest('.keepsake-pocket'))destination.innerHTML=icon(p.icon);
   sprite.style.visibility='hidden';
   const landed=$(`#souvenirs [data-project="${p.id}"]`);
   await animate(destination.isConnected?destination:landed,[{background:'#799184'},{background:'#111f27'}],{duration:350});
  }finally{
   layer.remove();if(keepsakeReveal===token)keepsakeReveal=null;
   if(!token.canceled&&oldFocus?.isConnected)oldFocus.focus({preventScroll:true});
  }
 })();
 return token.promise;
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
 const returningFromFinale=skyCommitted||screen==='gallery'||screen==='flying';
 window.portfolioAudio?.setWinterAltitude(false);
 window.portfolioAudio?.setWinterTrainEnabled(false);
 if(welcomeAmbienceTimer)window.clearTimeout(welcomeAmbienceTimer);
 welcomeAmbienceTimer=0;
 envelopeCluePlayed=false;
 const guide=$('#work-view');guide.remove();guide.hidden=true;
 window.portfolioAudio?.fadeMusic(.25);window.portfolioAudio?.stopCar();
 if(returningFromFinale){window.portfolioAudio?.setAmbience(null,.8);welcomeAmbienceTimer=window.setTimeout(()=>{welcomeAmbienceTimer=0;if(screen==='welcome')window.portfolioAudio?.setAmbience('AMB_EXT_Bed_Winter_01',.8);},800);}
 else window.portfolioAudio?.setAmbience('AMB_EXT_Bed_Winter_01');
 cancelTravel();visited.clear();itinerary=[];skyCommitted=false;junctionOffset=0;departureId=null;hasKey=false;scene.reset?.();$('#journey').dataset.station='';screen='welcome';current=null;scene.sky(false);scene.scene('park');scene.stop();moveRouteCar(null);
 $('#journey').classList.add('at-glovebox');
 setCabin(false);
 radio('ENGINE OFF','A ROAD WAITING TO BE FOUND');$('#drive-note').hidden=true;
 $('#journey-content').innerHTML=`<section class="departure-scene glovebox-scene" aria-label="From the driver’s seat, an open glove compartment holds a sealed envelope">
 <div class="glovebox-interior" aria-hidden="true">
  <div class="windshield-sliver"><svg viewBox="0 0 1200 180" preserveAspectRatio="none"><path d="M0 96 150 76 310 104 491 81 665 95 850 67 1030 93 1200 73v107H0Z" fill="#29434a"/><path d="M0 134 236 108 429 131 647 103 894 128 1200 109v71H0Z" fill="#1a3039"/><path d="M513 180 603 115h13l117 65Z" fill="#344c4c"/><path d="m589 143 20-28h4l-12 28Z" fill="#718075"/><path d="M49 0h16l-3 119 16 35H42l7-35ZM176 0h12l9 125 14 31h-35l6-31ZM310 0h9l-4 131-15 29h29l-6-28ZM975 0h21l-5 116 15 44h-45l15-44ZM1126 0h23l-8 117 17 47h-49l18-47Z" fill="#101f29"/><path d="m58 51-39-24 43 13m122 31 36-25-34 36m795-24-49-33 53 21m147 19 47-39-43 53" fill="none" stroke="#101f29" stroke-width="6"/><circle cx="827" cy="39" r="12" fill="#a7b2a0"/></svg></div>
  <div class="cabin-fascia"><div class="cabin-vent"></div><span class="fascia-trim"></span></div>
  <div class="glovebox-shell"><div class="glovebox-cavity"><span class="glovebox-backwall"></span><span class="glovebox-shelf"></span><span class="glovebox-lamp"></span><span class="box-stitch"></span></div><i class="glove-hinge hinge-left"></i><i class="glove-hinge hinge-right"></i></div>
  <div class="glovebox-lid"><span class="glove-lock"></span><span class="glove-plate">LET CURIOSITY LEAD</span></div>
 </div>
 <div class="glovebox-contents">
  <button class="envelope" id="open-letter" aria-expanded="false" aria-controls="welcome-letter"><span class="envelope-flap"></span><span class="wax-seal">r</span><span class="envelope-address">To the next traveller.<small>Break the seal</small></span></button>
  <article class="welcome-letter" id="welcome-letter" hidden><button id="fold-letter" aria-label="Fold the letter">×</button><p class="letter-date">A NOTE FOR YOU</p><h1>What if it goes both ways?</h1><p>I make games. But what if the things I make are making me, too?</p><p>There’s a little of me in each of these worlds—and a little of each world in me. The questions I keep coming back to. The things I’m still figuring out.</p><p>Want to find out what’s behind it all? Come wander through my worlds. Follow whatever makes you curious.</p><p class="signature">Let me take you on a journey.<br>— Rachel</p></article>
  <button class="ignition-key" id="start-drive" hidden aria-label="Turn the car key and ignite the engine"><svg viewBox="0 0 180 90" aria-hidden="true"><ellipse cx="21" cy="45" rx="15" ry="19" fill="none" stroke="#a8a99a" stroke-width="4"/><path d="M82 35h81l10 10-9 10h-12v-7h-11v7h-13v-7h-13v7H82Z" fill="#b6b9ad" stroke="#62685c" stroke-width="2"/><path d="M94 40h61" stroke="#e4e1cb" stroke-width="3"/><rect x="29" y="15" width="64" height="62" rx="16" fill="#242c26" stroke="#777a62" stroke-width="3"/><rect x="38" y="24" width="45" height="42" rx="9" fill="#414a3a"/><path d="M55 40v-6a6 6 0 0 1 12 0v6m-14 0h16v12H53Z" fill="none" stroke="#d6cba7" stroke-width="2"/><circle cx="61" cy="46" r="2" fill="#d6cba7"/><circle cx="78" cy="24" r="2" fill="#b2735f"/></svg><span>Ignite the engine<small>Begin the journey ↗</small></span></button>
 </div><a id="skip-journey" class="glovebox-skip" href="https://rachelqxl.wixsite.com/home" target="_blank" rel="noopener noreferrer">Skip the journey and browse the portfolio ↗</a></section>`;
 $('#route-bar').insertBefore(guide,$('.dashboard-route'));
 $('#skip-journey').onclick=e=>e.stopPropagation();
 $('#open-letter').onclick=()=>{
  if(!envelopeCluePlayed){envelopeCluePlayed=true;window.portfolioAudio?.play('MUS_Clue_Sting_01',{bus:'music',volume:0.7});}
  $('.glovebox-scene').classList.add('envelope-open');
  $('#welcome-letter').hidden=false;$('#open-letter').hidden=true;$('#open-letter').setAttribute('aria-expanded','true');
  $('#start-drive').hidden=true;guide.hidden=true;$('#fold-letter').focus({preventScroll:true});
 };
 $('#fold-letter').onclick=revealInvitation;
 $('#start-drive').onclick=()=>{window.portfolioAudio?.play('MUS_Clue_Sting_02',{bus:'music',volume:0.7});showRoutes();};renderProgress();
}
function radio(status,message){$('#radio-status').textContent=status;$('#radio-line').textContent=message;}
function showRoutes(){
 if(skyCommitted)return;
 stowGuide();
 cancelTravel();screen='routes';scene.sky(false);scene.depart?.();$('#journey').dataset.station='';$('#drive-note').hidden=true;
 radio('CROSSROADS','INDICATE YOUR NEXT TURN');
 window.portfolioAudio?.startCar();window.portfolioAudio?.setAmbience('AMB_EXT_Bed_Forest_01',2);
 $('#journey-content').innerHTML='';
 renderProgress();showDirections();
}
function returnToCar(next){
 if(!['nothing','hotpot','experiments'].includes(current)||!$('#journey').classList.contains('on-foot')||!motion)return false;
 if(screen==='departing')return true;
 screen='departing';hideDirections();
 const token=travelToken;
 // Keep the room in place until the short fade is opaque. Start driving only
 // after the cabin has returned and the visitor can recognise the same curb.
 window.portfolioInkTransition(()=>{
  if(token!==travelToken)return;
  stowGuide();$('#journey-content').innerHTML='';radio('PARKED','ENGINE IDLING');window.portfolioAudio?.startCar();window.portfolioAudio?.setAmbience(exteriorAmbience(current));
 });
 travelTimer=setTimeout(()=>{if(token===travelToken)next();},720);
 return true;
}
function travel(id,direction){
 const p=projects.find(p=>p.id===id);if(!p||skyCommitted||screen==='travel'||itinerary.includes(id))return;
 if(returnToCar(()=>travel(id,direction)))return;
 if(mode!=='journey')setMode('journey');stowGuide();cancelTravel();const token=travelToken;
 itinerary.push(id);junctionOffset=0;
 // Keep the existing tunnel timing; the house only needs a brief final settle.
 departureId=current;const departureAmbienceFade=departureId===null?5:1.5;const duration=['nothing','hotpot'].includes(id)?6900:9000;
 screen='travel';current=p.id;$('#journey').dataset.station='';scene.travel?.(p.scene,duration,direction||'straight');$('#drive-note').hidden=true;radio('DRIVING','→ '+places[id].name);
 window.setTimeout(()=>{if(token===travelToken&&mode==='journey'&&screen==='travel')window.portfolioAudio?.arriveCar();},Math.max(0,duration-1500));
 window.portfolioAudio?.departCar();window.portfolioAudio?.setAmbience(null,departureAmbienceFade);window.setTimeout(()=>{if(token===travelToken&&mode==='journey'&&screen==='travel')window.portfolioAudio?.play(randomTravelMusic(),{bus:'music',volume:0,fadeIn:0});},500);
 $('#route-bar').style.setProperty('--steer-duration','3.4s');
 $('#route-bar').dataset.turn=direction||'straight';moveRouteCar(id,motion?duration:0);
 $('#journey-content').innerHTML=`<div class="driving-caption"><span>${chapters[id].name} · ahead</span><button class="text-button" data-arrive="${id}">Skip drive →</button></div>`;
 renderProgress();focusContent();travelTimer=setTimeout(()=>{if(token===travelToken)arrive(id)},motion?duration:0);
}
const travelLines={hotpot:'The city lights come on. Somewhere above the traffic, a single kitchen window is warm.',nothing:'The towers give way to front lawns. A pink house. A forgotten wallet. What could possibly go wrong?',behemoth:'The road disappears into reeds. Fog rolls over the windshield. Something is moving out there.',experiments:'Past the last house, the road turns to gravel. Someone’s discarded idea might be your next discovery.'};
function arrive(id,illustrated=false,skipDrive=false){
 if(skyCommitted)return;
 window.portfolioAudio?.arriveCar({finalize:true,skipDrive});if(skipDrive)window.portfolioAudio?.fadeMusic(.25);window.portfolioAudio?.setAmbience(exteriorAmbience(id),1.6);window.portfolioAudio?.setWinterTrainEnabled(id==='hotpot');
 cancelTravel(illustrated);const p=getProject(id);if(!p)return;screen='station';current=id;$('#journey').dataset.station=id;scene.arrive?.(p.scene);scene.stop();
 $('#drive-note').hidden=true;$('#toast').classList.remove('show');radio('PARKED','ENGINE OFF');moveRouteCar(id);$('#route-bar').dataset.turn='';
 window.portfolioStations.mount(id,$('#journey-content'),{onDetails:key=>openProject(key||id),onNext:showRoutes,onMessage:()=>{},onDiscover:()=>revealKeepsake(p),onPopupChange:open=>{if(open){if(id==='experiments')directionsFolded=true;hideDirections();}else showDirections();},motion});
 renderProgress();focusContent();
}
function gallery(){
 if(skyCommitted||visited.size!==projects.length)return;
 if(returnToCar(gallery))return;
 skyCommitted=true;itinerary.push('sky');
 window.portfolioAudio?.fadeMusic(.25);window.portfolioAudio?.departCar();window.portfolioAudio?.setAmbience('AMB_EXT_Bed_Outro_01',1.2);window.portfolioAudio?.play('MUS_Outro_01',{bus:'music',volume:1,fadeIn:5});
 $('#journey').dataset.station='';radio('CLIMBING','THE SKY ROAD');
 if(mode!=='journey')setMode('journey');setCabin(true);cancelTravel();screen='flying';$('#journey').classList.add('flying');$('#drive-note').hidden=true;renderProgress();moveRouteCar('sky',motion?22000:0);
 scene.fly?.(motion?22000:0);
 $('#journey-content').innerHTML=`<div class="sky-caption"><p>The road climbs. The horizon opens.</p><button class="text-button" data-action="gallery-now">Arrive now →</button></div><div class="flight-memories" aria-hidden="true">${itinerary.filter(id=>id!=='sky').map((id,i)=>{const p=getProject(id);return `<div class="flight-memory flight-memory-${i}" style="--appear:${14+i*1.2}s">${cloudShape}<div class="cloud-body">${icon(p.icon)}<strong>${p.short}</strong></div></div>`;}).join('')}</div>`;
 const token=travelToken;travelTimer=setTimeout(()=>{if(token===travelToken)renderGallery()},motion?22000:0);
}
function renderGallery(fadeOutro=false){
 if(!skyCommitted)return;
 window.portfolioAudio?.arriveCar({finalize:true,playStopSound:false});if(fadeOutro)window.portfolioAudio?.fadeMusic(.25);
 cancelTravel();screen='gallery';scene.sky(true);moveRouteCar('sky');radio('A NEW DAY','WHERE TO NEXT?');$('#drive-note').hidden=true;$('#toast').classList.remove('show');
 $('#journey-content').innerHTML=`<section class="cloud-gallery"><p class="eyebrow">SKY ROAD · THE NEXT CHAPTER</p><h1>Where do we go <em>from here?</em></h1><p>These are the worlds I’ve helped make.<br>The next one could be ours.</p><div class="clouds">${itinerary.filter(id=>id!=='sky').map(id=>{const p=getProject(id);return `<button class="cloud-card" data-project="${p.id}">${cloudShape}<span class="cloud-body">${icon(p.icon)}<strong>${p.short}</strong><small>Revisit this world ↗</small></span></button>`;}).join('')}</div><div class="hero-actions"><a class="primary sky-invite" href="https://rachelqxl.wixsite.com/home#comp-mrti55j3" target="_blank" rel="noopener noreferrer">Let’s work together <span>↗</span></a><a class="text-button sky-portfolio" href="https://rachelqxl.wixsite.com/home" target="_blank" rel="noopener noreferrer">Browse all my work ↗</a><button class="text-button" data-action="restart">Start a new journey ↻</button></div></section>`;
 renderProgress();focusContent();
}
function renderWork(filter){
 const filters=['All','AAA / VR','Indie','Tabletop','Experiments'];
 $('#filters').innerHTML=filters.map(f=>`<button data-filter="${f}" aria-pressed="${f===filter}">${f}</button>`).join('');
 const list=[...projects.filter(p=>p.id!=='experiments'),...Object.values(experimentDetails)].filter(p=>filter==='All'||p.category===filter).sort((a,b)=>(a.id==='behemoth'?-1:b.id==='behemoth'?1:0));
 $('#project-grid').innerHTML=list.map(p=>`<button class="project-card" data-project="${p.id}" aria-label="View ${p.title}"><div class="project-art" style="--art:${p.art}">${projectPicture(p)}<span class="art-caption">${p.category.toUpperCase()} / ${p.date}</span><span class="art-arrow">↗</span></div><div class="card-info"><small>${p.role}</small><h2>${p.title}</h2><p>${p.intro||p.summary}</p></div></button>`).join('');
}
const guideDialog=$('#guide-dialog');
function openGuide(){
 const fieldNotes={hotpot:['City · snowy evenings','A small pot, still warm. Best found beside a quiet kitchen window.'],nothing:['Suburbs · suspiciously quiet','A blush-pink packet. Often found wherever the excuses are least convincing.'],behemoth:['Swamp · low visibility','An antlered silhouette. Look for enormous tracks, and listen before you step.'],experiments:['Junkyard · curious signals','A pocket of possibilities. Turn over a discarded idea; it may still be alive.']};
 $('#guide-entries').innerHTML=projects.map((p,i)=>`<section><div class="guide-specimen">${icon(p.icon)}<span class="guide-specimen-number">${String(i+1).padStart(2,'0')}</span></div><div class="guide-observation"><span class="guide-stop-number">${fieldNotes[p.id][0]}</span><h3>${chapters[p.id].name}</h3><p>${chapters[p.id].note}</p><span class="guide-collectible">${visited.has(p.id)?p.title:"A CHAPTER STILL TO UNFOLD"}</span></div></section>`).join('');
 window.portfolioArt?.inkGuideSpecimens();guideDialog.showModal();$('#close-guide').focus({preventScroll:true});
}
 $('#close-guide').onclick=()=>guideDialog.close();
let suppressGuideCloseSound=false;
guideDialog.addEventListener('close',()=>{
 if(!suppressGuideCloseSound)window.portfolioAudio?.play('SFX_TravelGuide_Close_01',{volume:1});
 suppressGuideCloseSound=false;
});
$('#guide-browse').onclick=()=>{suppressGuideCloseSound=true;guideDialog.close();};
guideDialog.addEventListener('click',e=>{if(e.target===guideDialog){const r=guideDialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)guideDialog.close();}});
function openProject(id){
 const p=getProject(id);if(!p)return;lastFocus=document.activeElement;if(mode==='journey'&&!visited.has(p.stationId||p.id))collect(getProject(p.stationId||p.id));
 hideDirections();
 $('#detail-body').innerHTML=`<article class="detail-content"><div class="detail-heading"><div><p class="eyebrow">${p.category.toUpperCase()} / ${p.date}</p><h1 id="detail-title">${p.title}</h1></div>${icon(p.icon,p.souvenir)}</div><p class="detail-summary">${p.summary}</p>${projectPhotos(p)}<div class="detail-meta"><div><span>MY ROLE</span>${p.role}</div><div><span>PLATFORM & TOOLS</span>${p.platform}</div><div><span>PROJECT PERIOD</span>${p.date}</div></div><div class="detail-columns"><section><h2>What I brought to the project</h2>${contributionList(p)}</section></div>${projectMedia(p)}<div class="detail-bottom"><a href="${p.url}" target="_blank" rel="noopener noreferrer">${p.sourceLabel || (p.playUrl ? "Project on my portfolio" : p.id === "goodday" ? "Game page on itch.io" : "Source & full case study: my existing portfolio")} ↗</a><button class="primary dark ${skyCommitted&&mode==='journey'?'back-to-clouds':''}" data-action="detail-next">${mode==='work'?'Back to the Travel Guide':skyCommitted?'Back to the clouds':'Back to the roadside'} <span>→</span></button></div></article>`;
 dialog.showModal();dialog.scrollTop=0;document.body.style.overflow='hidden';$('#close-detail').focus();
}
function closeProject(){dialog.close();}
dialog.addEventListener('close',()=>{window.portfolioAudio?.play('SFX_FieldNotes_Close_01',{volume:1});document.body.style.overflow='';$('#detail-body').innerHTML='';window.portfolioStations?.closePreview?.();if(lastFocus?.isConnected&&!lastFocus.closest('[hidden]'))lastFocus.focus({preventScroll:true});else if(mode==='journey')focusContent();else $('#journey-view').focus();showDirections();});
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeProject();}});
$('#close-detail').onclick=closeProject;
$('#home').onclick=()=>{setMode('journey');welcome();focusContent();};
$('#journey-view').onclick=()=>setMode('journey');$('#work-view').onclick=openGuide;$('#back-road').onclick=()=>setMode('journey');
function syncMotion(){
 $('#journey').dataset.motion=String(motion);scene.motion(motion);window.portfolioStations?.setMotion?.(motion);$('#motion').setAttribute('aria-pressed',String(!motion));$('#motion').setAttribute('aria-label',motion?'Pause scenery animation':'Resume scenery animation');$('#motion').innerHTML=motion?'Ⅱ <span>Pause scenery</span>':'▷ <span>Resume scenery</span>';
 if(!motion&&screen==='flying')renderGallery(true);else if(!motion&&screen==='travel')arrive(current,false,true);
}
$('#motion').onclick=()=>{motion=!motion;syncMotion();};
document.addEventListener('click',e=>{
 if(mode==='journey'&&screen==='welcome'&&e.target.closest('#journey')&&!e.target.closest('#welcome-letter,#open-letter,#home')){
  if(!$('#welcome-letter').hidden)window.portfolioAudio?.play('SFX_Envelope_Close_01',{volume:1});
  revealInvitation();
 }
 const el=e.target.closest('button');if(!el)return;
 if(el.dataset.routeChoice){if(el.dataset.routeChoice==='sky')gallery();else travel(el.dataset.routeChoice,el.dataset.direction);}
 else if(el.dataset.arrive)arrive(el.dataset.arrive,false,true);
 else if(el.dataset.project){
  if(el.classList.contains('cloud-card')&&motion&&el.animate){
   if(el.dataset.bouncing)return;el.dataset.bouncing='true';
   el.animate([{translate:'0 0',scale:1},{translate:'0 -12px',scale:1.05,offset:.38},{translate:'0 3px',scale:.98,offset:.7},{translate:'0 0',scale:1}],{duration:420,easing:'ease-out'}).finished.then(()=>{delete el.dataset.bouncing;if(el.isConnected&&screen==='gallery')openProject(el.dataset.project);},()=>{delete el.dataset.bouncing;});
  }else openProject(el.dataset.project);
 }
 else if(el.dataset.filter){const f=el.dataset.filter;renderWork(f);[...$('#filters').children].find(b=>b.dataset.filter===f).focus();}
 else switch(el.dataset.action){case'linger':directionsFolded=true;hideDirections();showDirections();$('#route-signpost button')?.focus({preventScroll:true});break;case'resume-directions':directionsFolded=false;hideDirections();showDirections();$('#route-signpost button')?.focus({preventScroll:true});break;case'other-turns':junctionOffset++;hideDirections();showDirections();break;case'work':openGuide();break;case'restart':setMode('journey');welcome();focusContent();break;case'gallery-now':renderGallery(true);break;case'detail-next':closeProject();break;}
});
document.addEventListener('visibilitychange',()=>scene.active(!document.hidden&&mode==='journey'));
document.addEventListener('portfolio-yard-ready',()=>showDirections());
document.addEventListener('portfolio-on-foot',event=>{
 if(screen==='station')setCabin(false);
 window.portfolioAudio?.stopCar();
 const altitudeExterior=event.detail?.altitude&&current==='hotpot'&&!event.detail?.inside;
 window.portfolioAudio?.setWinterTrainEnabled(Boolean(altitudeExterior));
 window.portfolioAudio?.setWinterAltitude(Boolean(altitudeExterior),1.3);
 const ambience=event.detail?.inside?interiorAmbience(current):exteriorAmbience(current);
 window.portfolioAudio?.setAmbience(ambience,1.3);
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&screen==='welcome'&&!dialog.open&&mode==='journey')revealInvitation();});
updateClock();setInterval(updateClock,1000);welcome();syncMotion();
