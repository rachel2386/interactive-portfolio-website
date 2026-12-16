/* Canvas scenery for the portfolio drive. The car interior comes from Driving Down Memory Lane. */
(() => {
const cv = document.querySelector('#road-scene');
const context = cv.getContext('2d');
const carCanvas = document.querySelector('#car-scene');
const carContext = carCanvas?.getContext('2d');
let g = context;

const WIDTH = 1280;
const HEIGHT = 720;
const HY = 328;
const CX = 640;
const CRUISE = 22;
const TURN_START = .10;
const TURN_END = .33;
const APPROACH_START = .21;
const TUNNEL_START = .38;
const EXIT_START = .54;
const EXIT_END = .70;
const FLIGHT_PORTAL_START = .025;
const FLIGHT_TUNNEL_START = .16;
const FLIGHT_EXIT_START = .21;
const FLIGHT_EXIT_END = .29;
const SUNRISE_START = .27;
const SUNRISE_END = .62;
const CLIMB_START = .78;
const BIRD_TAKEOFF = 1.35;
const BEAST_START = BIRD_TAKEOFF + .54;
const OFFSCREEN_STOMP = 1.05;
const FIRST_FOOTFALL = 3.08;
const STEP_SECONDS = .98*3;
const STEP_COUNT = 5; // The fifth impact carries the beast off-screen.
const ENCOUNTER_SECONDS = FIRST_FOOTFALL + STEP_SECONDS*(STEP_COUNT-.1);
const FOOTPRINT = {x:.62,y:.61};
let paused = matchMedia('(prefers-reduced-motion: reduce)').matches;
let active = true;
let sky = false;
let flight = null;
let last = null;
let worldView;
const W = {t:0, dist:0, speed:0, progress:0, name:'park', travel:null, encounter:null};
const S = {items:new Set()};

const SC = {
  park: {
    sky:['#202935','#303840','#424745'], far:'#465752', mid:'#30443f', ground:'#263932',
    asphalt:'#414445', edge:'#a59b7d', ink:'#182a29', glow:'#dfc898'
  },
  hotpot: {
    sky:['#102334','#294a65','#477395'], far:'#314e65', mid:'#263d52', ground:'#1b3548',
    asphalt:'#1b3548', edge:'#8bb5d6', ink:'#071321', glow:'#a4cde5'
  },
  nothing: {
    sky:['#f4e7d0','#e9dfc9','#fff5df'], far:'#a6b9ae', mid:'#8da496', ground:'#aaa993',
    asphalt:'#97868d', edge:'#f0dbc1', ink:'#65716c', glow:'#fff5df'
  },
  behemoth: {
    sky:['#81765b','#a39571','#b2a17c'], far:'#8b8568', mid:'#6b6c50', ground:'#55583e',
    asphalt:'#665640', edge:'#91805a', ink:'#343e2b', glow:'#d1ae7d'
  },
  experiments: {
    sky:['#102833','#183640','#334d55'], far:'#27434a', mid:'#233941', ground:'#1b2e33',
    asphalt:'#455650', edge:'#718173', ink:'#14252b', glow:'#92cfc5'
  }
};

const aliases = new Map([['home','hotpot'], ['noodle','hotpot'], ['arcade','nothing'], ['suburb','experiments'], ['yard','experiments']]);
const normalize = name => Object.hasOwn(SC, name) ? name : aliases.get(name) || 'park';
const clamp = (value, min=0, max=1) => Math.min(max, Math.max(min, value));
const smooth = t => t*t*(3-2*t);
const H = i => {
  const x = Math.sin(i*127.1+311.7)*43758.5453;
  return x-Math.floor(x);
};

const R = (x,y,w,h,color,r=0) => {
  g.fillStyle=color;
  if (!r) { g.fillRect(x,y,w,h); return; }
  g.beginPath();
  g.roundRect(x,y,w,h,r);
  g.fill();
};
const E = (x,y,rx,ry,color,rotation=0) => {
  g.fillStyle=color;
  g.beginPath();
  g.ellipse(x,y,rx,ry,rotation,0,Math.PI*2);
  g.fill();
};
const C = (x,y,r,color) => E(x,y,r,r,color);
const path = points => {
  g.beginPath();
  g.moveTo(...points[0]);
  for (let i=1; i<points.length; i++) g.lineTo(...points[i]);
};
const P = (points,color) => {
  path(points);
  g.fillStyle=color;
  g.closePath();
  g.fill();
};
const L = (points,color,width=2) => {
  path(points);
  g.strokeStyle=color;
  g.lineWidth=width;
  g.lineCap='round';
  g.lineJoin='round';
  g.stroke();
};

function glow(x,y,r,color) {
  const gradient=g.createRadialGradient(x,y,0,x,y,r);
  gradient.addColorStop(0,color);
  gradient.addColorStop(1,'transparent');
  R(x-r,y-r,r*2,r*2,gradient);
}

function ridge(color, base, height, seed) {
  const points=[[0,HY+3]];
  for (let x=0; x<=WIDTH; x+=16) {
    const u=x*.004+seed+W.dist*.0006;
    points.push([x,base-height*(.55+.28*Math.sin(u)+.17*Math.sin(u*2.7+seed))]);
  }
  points.push([WIDTH,HY+3]);
  P(points,color);
}

function drawSky(name, sc, headroom) {
  R(0,-headroom,WIDTH,HY+4+headroom,sc.sky[0]);
  P([[0,HY*.62],[345,HY*.56],[683,HY*.61],[1011,HY*.52],[WIDTH,HY*.57],
    [WIDTH,HY+4],[0,HY+4]],sc.sky[1]);

  if (name==='park' || name==='hotpot') {
    for (let i=0; i<52; i++) {
      const opacity=.1+H(i+9)*.31;
      C(H(i)*WIDTH,H(i+119)*170,.5+H(i+29)*.65,'rgba(255,233,220,'+opacity+')');
    }
    const moonX=name==='park'?990:846;
    const moonY=name==='park'?130:117;
    C(moonX,moonY,name==='park'?22:21,name==='park'?'#d3c495':'#c5d5d7');
    if (name==='park') {
      P([[145,176],[223,168],[248,158],[302,161],[323,169],[414,174],[396,178],[172,181]],'#63655d');
      P([[702,124],[746,120],[768,113],[830,114],[869,123],[906,125],[892,130],[718,130]],'#555a57');
      P([[908,231],[973,227],[1007,218],[1075,223],[1142,225],[1176,232],[1138,237],[936,236]],'#6e6d5e');
    }
  }
  if (name==='behemoth') {
    P([[0,257],[316,240],[665,252],[978,234],[WIDTH,245],[WIDTH,HY],[0,HY]],'#aea07b');
  }
}

function apartment(x,y,w,h,seed,distant=false) {
  const brick=distant?'#374155':['#58434e','#644a52','#514754'][seed%3];
  R(x,y-h,w,h,brick);
  P([[x+w,y-h],[x+w+15,y-h+8],[x+w+15,y],[x+w,y]],distant?'#30394d':'#3b3445');
  P([[x-3,y-h-3],[x+w-9,y-h-5],[x+w+5,y-h],[x+w+15,y-h+8],[x+w-3,y-h+3],[x-3,y-h+2]],
    distant?'#657184':'#abb1bb');
  const columns=Math.max(1, Math.round(w/29));
  const rows=Math.max(1, Math.floor(h/32));
  const step=w/(columns+1);
  for (let row=0; row<rows; row++) {
    for (let col=0; col<columns; col++) {
      const wx=x+(col+1)*step-6, wy=y-h+14+row*32;
      const lit=H(seed+row*11+col)>(distant?.91:.57);
      const color=lit?(distant?'#a68b77':'#ebb583'):'#303448';
      R(wx,wy,distant?7:13,distant?9:17,color);
      if (!distant) {
        R(wx+6,wy,1,17,'#695265');
        R(wx-2,wy+17,17,2,'#a58d92');
      }
    }
  }
  if (!distant) {
    R(x,y-7,w,7,'#45394b');
    R(x,y-h+5,w,3,'#826670');
  }
}

function city() {
  for (let i=0; i<22; i++) {
    apartment(i*62-24,HY,34+H(i+77)*30,23+H(i+56)*90,71+i,true);
  }
  apartment(86,373,139,153,55);
  apartment(239,350,96,118,85);
  apartment(345,346,71,79,51);
  const viewWidth=cv.width/worldView.scale;
  const streetShift=Math.max(0,1100-viewWidth)*.39;
  g.save();
  g.translate(-streetShift,0);
  for (const [x,y,width,height,seed] of [[792,357,71,120,63],[873,365,110,154,98]]) {
    const left=x-streetShift;
    if (left>CX+28 || left+width+15<CX-28) apartment(x,y,width,height,seed);
  }
  apartment(992,382,127,216,76);
  apartment(1124,393,102,159,57);
  g.save();
  g.translate(0,-59);
  P([[997,333],[1113,328],[1113,375],[997,377]],'#3e3041');
  P([[1002,336],[1073,334],[1073,370],[1002,373]],'#f9c38d');
  P([[1002,360],[1073,357],[1073,370],[1002,373]],'#d98d70');
  P([[1080,335],[1106,332],[1106,373],[1080,374]],'#a97670');
  P([[1084,338],[1102,336],[1102,357],[1084,358]],'#e7a277');
  L([[1037,336],[1037,371]],'#8a5a54',2);
  L([[1097,360],[1101,360]],'#f0c196',1.5);
  P([[1008,365],[1028,364],[1025,369],[1012,370]],'#68434c');
  L([[1016,360],[1015,355],[1018,350]],'#ffe5af',1.5);
  L([[1022,359],[1025,355],[1022,350]],'#ffe5af',1.5);
  P([[990,375],[1115,371],[1118,377],[991,382]],'#afb2b9');
  g.restore();
  P([[1009,340],[1042,339],[1042,382],[1009,382]],'#382f43');
  P([[1015,345],[1036,344],[1036,365],[1015,365]],'#9c7277');
  P([[1006,390],[1119,385],[1209,428],[1085,421]],'#9b75705c');
  g.restore();
}

// Selected bus-shelter composition, painted in the live scene's flat light/shadow language.
function quietApartment(x,y,w,h,rise,side,warm=false){
  const face=warm?'#554650':'#354452',shade=warm?'#322f3f':'#263442';
  P([[x+w,y+rise],[x+w+side,y+rise-20],[x+w+side,y+h+rise-12],[x+w,y+h+rise]],shade);
  P([[x-5,y],[x+w,y+rise],[x+w+side,y+rise-20],[x+side*.3,y-16]],warm?'#a0a8ac':'#778a94');
  g.save();g.transform(1,rise/w,0,1,x,y);
  R(0,0,w,h,face);R(0,0,w,5,warm?'#b1b7b5':'#8b9ca2');
  // Uneven dark groups, not a repeated grid of outlined windows.
  const rows=warm?3:2,cols=warm?4:2;
  for(let row=0;row<rows;row++)for(let col=0;col<cols;col++){
    const wx=25+col*(w-48)/cols,wy=35+row*(h-45)/rows;
    R(wx,wy,warm?35:24,warm?44:31,row===0&&col%2===0?'#3f4b55':'#252d3b');
  }
  P([[0,0],[w,0],[w,h*.3],[w*.17,h*.71],[0,h*.67]],warm?'#413a48':'#2b3947');
  // A large oblique moonlit plane makes the facade read as a single volume.
  P([[w*.59,0],[w,0],[w,h],[w*.35,h]],warm?'#66525a':'#3e505b');
  for(const col of [1,3])if(warm)R(25+col*(w-48)/cols,35,35,44,'#303341');
  if(warm){
    const wx=125,wy=116;
    R(wx-5,wy-5,61,64,'#302d38');R(wx,wy,51,53,'#f2b47f');
    P([[wx+11,wy],[wx+51,wy],[wx+51,wy+39],[wx+2,wy+46]],'#ffdaad');
    P([[wx,wy],[wx+12,wy],[wx+5,wy+46],[wx,wy+49]],'#d68b68');
    R(wx+28,wy,3,53,'#8b635c');R(wx,wy+47,51,6,'#b57d68');
    P([[wx+5,wy+39],[wx+22,wy+39],[wx+19,wy+44],[wx+9,wy+44]],'#6d4947');
    L([[wx+13,wy+35],[wx+10,wy+29],[wx+14,wy+23]],'#ffe7ba',1.4);
  }
  R(0,h-12,w,12,shade);g.restore();
}

function hotpotCamera(phase='parked',progress=1,direction=-1){
  const art=window.portfolioHotpot;
  return art.camera(art.viewport(cv,worldView),{phase,progress,direction});
}
function hotpotStreet(headroom=0,turn=0,heading=-1,arriving=false){
  const phase=arriving?'arrival':turn>0?'departure':'parked';
  const frame=hotpotCamera(phase,arriving?1-turn:turn,heading);
  window.portfolioHotpot.draw(g,frame,{time:W.t,motion:!paused,phase});
  return frame;
}
function hotpotDeparture(progress,direction,headroom,light,palette){
  const heading=direction||-1,turn=smooth(clamp((progress-.08)/.48));
  hotpotConnectingStreet(progress,heading,turn,headroom);
  // Turn past the corner building into a separate street. The tunnel belongs
  // to that street, never to the parked illustration or the taxi ahead.
  if(turn<1){
    const rect=window.portfolioHotpot.viewport(cv,worldView);
    g.save();g.translate(-heading*rect.w*turn,0);
    hotpotStreet(headroom,.12*smooth(clamp(progress/.56)),heading);
    g.restore();
    if(turn>0){
      const edge=heading>0?rect.x+rect.w*(1-turn):rect.x+rect.w*turn;
      const width=70*Math.sin(Math.PI*turn);
      P([[edge-width,rect.y-30],[edge+width,rect.y-30],[edge+width*.75,rect.y+rect.h+8],[edge-width*.75,rect.y+rect.h+8]],'#071321');
    }
  }
  if(progress>.68){
    const approach=clamp((progress-.68)/.32);
    tunnelEntrance(CX,.25+529.75*approach**3,SC.hotpot,light,headroom,palette,{hy:HY,left:3,right:3});
  }
}

function hotpotConnectingStreet(progress,heading,turn,headroom){
  const sc=SC.hotpot,advance=5.2*smooth(clamp(progress));
  const bend=-heading*95*(1-turn);
  const project=(x,z,h=0)=>{const d=Math.max(.65,z-advance),s=340/d;return [CX+x*s+bend*(1-clamp(2/d)),HY+(1.3-h)*s];};
  R(-240,-headroom-240,WIDTH+480,HEIGHT+headroom+480,'#304f69');
  for(let i=0;i<12;i++){
    const x=i*128-140+(1-turn)*heading*30,h=85+H(i+42)*145;
    R(x,HY-h,82+H(i+19)*60,h,'#243e54');
    R(x+16,HY-h-12,23,12,'#243e54');
  }
  R(-240,HY,WIDTH+480,HEIGHT-HY+240,'#8aafc9');
  P([[CX-4,HY],[CX+4,HY],[CX+3*(HEIGHT-HY),HEIGHT],[CX-3*(HEIGHT-HY),HEIGHT]],'#1b3548');
  // Nearby facades move faster than the skyline as the car accelerates.
  for(const z of [42,30,21,14,8])for(const side of [-1,1]){
    const x=side>0?4.6:-8.1,w=3.5,h=7+H(z+side)*5,d=4.8;
    if(z-advance<.8)continue;
    const quad=(xx,yy,ww,hh,color)=>P([project(xx,z,yy),project(xx+ww,z,yy),project(xx+ww,z,yy-hh),project(xx,z,yy-hh)],color);
    const inner=side>0?x:x+w;
    P([project(inner,z),project(inner,z+d),project(inner,z+d,h),project(inner,z,h)],side<0?'#293449':'#172b3c');
    quad(x,h,w,h,side<0?'#594052':'#23374b');
    P([project(x,z,h),project(x+w,z,h),project(x+w,z,h+.08),project(x,z,h+.08)],'#9ac2dc');
    P([project(x,z,h*.72),project(x+w,z,h*.44),project(x+w,z),project(x,z)],side<0?'#342a3e':'#101e2e');
    for(let row=0;row<5;row++)for(let col=0;col<3;col++){
      const wx=x+.35+col*1.04,wy=h-.75-row*1.35;
      quad(wx,wy,.36,.72,H(z+row*5+col)>.78?'#728da2':'#0c1a29');
    }
  }
  // Snowy kerbs and passing blue lamps share the tunnel's centred road.
  for(const z of [33,22,13,7.4])for(const side of [-1,1]){
    const base=project(side*4.1,z),top=project(side*4.1,z,3.1),tip=project(side*3.7,z,3.1);
    L([base,top,tip],'#0c1e2d',Math.max(1,16/(z-advance)));
    L([tip,project(side*3.5,z,3.1)],'#b1d0dd',Math.max(1,10/(z-advance)));
  }
  for(let i=0;i<10;i++){
    const depth=(i/10+W.dist*.018)%1,y=HY+depth*depth*(HEIGHT-HY);
    for(const side of [-1,1]){const x=CX+side*3*(y-HY);L([[x,y],[x+side*6*depth,y+2+depth*5]],'#86afcb',1+depth);}
  }
  fallingSnow();
}

// The street study's vector shapes share the world camera with the other scenery.
const RANCH_STREET = [
  [new Path2D("M0 0h1440v848H0z"),'#f4e7d0'],
  [new Path2D("M0 270l490-7 392 15 558-24v260H0z"),'#e9dfc9'],
  [new Path2D('M128 104a35 35 0 1 0 70 0a35 35 0 1 0 -70 0z'),'#fff4ce'],
  [new Path2D("m370 116 92-4 34-12 79 6 29 13 91 5-23 9-268-2zm553 69 81-7 46-13 69 7 22 13 95 4-25 12-279-4z"),'#fff5df'],
  [new Path2D("m0 335 104-12 92 13 125-10 91 15 104-14 92 10 118-12 104 9 106-13 70 18 119-8 102 8 113-17v138H0z"),'#a6b9ae'],
  [new Path2D("M0 357l89-11 125 9 128-13 106 15 87-10 131 17 97-13 123 5 155-14 119 17 141-17 139 13v91H0z"),'#8da496'],
  [new Path2D("m0 386 119-23 131 5 109 18 217-10 170 13 339-25 355 36v448H0z"),'#819387'],
  [[
    [new Path2D("m0 71 33-8 8 21-6 66H0z"),'#a19b9b'],
    [new Path2D("m35 78 158 7v65H35z"),'#c3b4ac'],
    [new Path2D("m-9 77 58-47 147 27 21 31-171-8z"),'#ab959a'],
    [new Path2D("m-9 77 58-47-12 50z"),'#7c7c88'],
    [new Path2D("m57 101 32 1v15l-32-1z"),'#d9d5be'],
    [new Path2D("m112 99 26 2v47h-26z"),'#6a566a'],
  ],87,271,.91,.87],
  [[
    [new Path2D("m0 71 33-8 8 21-6 66H0z"),'#a19b9b'],
    [new Path2D("m35 78 158 7v65H35z"),'#c3b4ac'],
    [new Path2D("m-9 77 58-47 147 27 21 31-171-8z"),'#ab959a'],
    [new Path2D("m-9 77 58-47-12 50z"),'#7c7c88'],
    [new Path2D("m57 101 32 1v15l-32-1z"),'#d9d5be'],
    [new Path2D("m112 99 26 2v47h-26z"),'#6a566a'],
  ],381,315,.79,.63],
  [new Path2D("m0 406 267-8 171 14 240-22 208 29 197-31 357 13v447H0z"),'#aaa993'],
  [new Path2D("m1440 416-273-11-222 17-214-7-252 24-216-18L0 445v24l257-31 227 24 243-30 228 23 210-31 275 19z"),'#d4cfad'],
  [new Path2D("M0 507Q201 448 425 448C573 448 641 459 687 508C741 570 756 673 1154 848H233C294 773 338 704 334 654C314 591 160 589 0 619Z"),'#f0dbc1'],
  [new Path2D("M0 518Q201 457 425 457C573 457 632 467 676 514C727 576 738 683 1131 848H251C312 766 349 707 346 649C325 580 165 579 0 608Z"),'#97868d'],
  [new Path2D("M0 543Q202 478 425 473C548 470 613 479 650 507C598 483 513 492 425 494Q211 492 0 564Z"),'#a89699'],
  [new Path2D("M733 581Q811 545 931 452L1000 450Q940 525 747 604Z"),'#9ca584'],
  [new Path2D("M715 559Q801 530 930 452L1000 450Q931 513 729 580Z"),'#dfcfb1'],
  [new Path2D("m804 543 27-22 109-6-19 21z"),'#99828b'],
  [new Path2D("m982 481 115 12 125 3 162 60 56-8v112l-120-31-208-51-190-28z"),'#899b7d'],
  [new Path2D("m1019 543 186-5 123 37 112 9v42l-132-23-133-38-178-1z"),'#c4c79a'],
  [new Path2D("m731 416 237-17 412 36 60 64-248 26-441-64-76-27z"),'#846776'],
  [new Path2D("m755 329 129 14 19 109-154-25z"),'#846776'],
  [new Path2D("m753 369 121 8v69l-123-19z"),'#a97178'],
  [new Path2D("m753 377 123 11v17l-123-18z"),'#684f62'],
  [new Path2D("m769 392 77 8v13l-77-11z"),'#72586a'],
  [new Path2D("m871 344 397-25 98 33v108l-495-12z"),'#d09b8e'],
  [new Path2D("m897 369 305-14v103l-305-11z"),'#f8e7cc'],
  [new Path2D("m1202 355 164-9v114l-164-2z"),'#d09b8e'],
  [new Path2D("m897 438 469 13v12l-469-13z"),'#a97178'],
  [new Path2D("m897 369 310-20 159-3v24l-480 13z"),'#967584'],
  [new Path2D("m897 383 305-13-305 37z"),'#846776'],
  [new Path2D("m1175 375 24-3v77l-24-1z"),'#f0dbc1'],
  [new Path2D("m733 348 125-56 326 42-287 43z"),'#6a5166'],
  [new Path2D("m858 292 393 12 132 27-497 35z"),'#a97178'],
  [new Path2D("m858 292 393 12 132 27-500 24z"),'#d8b7ac'],
  [new Path2D("m731 344 127-52 29 69 498-30v10l-499 34-155-20z"),'#5c4759'],
  [new Path2D("m885 361 500-30v10l-500 34z"),'#5c4759'],
  [new Path2D("m1143 303 2-48 21-4 17 8v46z"),'#a07c77'],
  [new Path2D("m1145 255 21-4v53l-23-1z"),'#c99d8c'],
  [new Path2D("m1142 253 24-5 19 8v5l-19-6-24 4z"),'#785d6b'],
  [new Path2D("m898 386 109-7v70l-109-2z"),'#785b69'],
  [new Path2D("m908 389 89-7v65l-89-2z"),'#624956'],
  [new Path2D("m957 389 35-2v60h-35z"),'#466761'],
  [new Path2D("m961 391 26-1v55h-26z"),'#658880'],
  [new Path2D("m979 419 6-.3v2.3h-6z"),'#7e555a'],
  [new Path2D("m911 407 24-1v37l-24-1z"),'#c19484'],
  [new Path2D("M925 399h4v5h-4z"),'#e3a77f'],
  [new Path2D("m893 449 108 1 26 11-133-3z"),'#d0aa91'],
  [new Path2D("m894 458 133 3v5l-133-3z"),'#b38982'],
  [new Path2D("m1021 384 151-6v58l-151-2z"),'#74535d'],
  [new Path2D("m1027 389 139-6v47l-139-1z"),'#7d9690'],
  [new Path2D("m1027 389 139-6v12l-139 4z"),'#b6c2ac'],
  [new Path2D("m1027 418 139-2v14l-139-1z"),'#658880'],
  [new Path2D("m1071 387 3-.2v43l-3-.1zm47-2 3-.1v45h-3z"),'#785760'],
  [new Path2D("m1018 435 157 1v3l-157-1z"),'#e9c4a3'],
  [new Path2D("m1203 383 163-8v85l-163-2z"),'#a97178'],
  [new Path2D("m1214 391 152-7v76l-152-4z"),'#493d4b'],
  [new Path2D("m1220 420 146-9v49l-146-4z"),'#665060'],
  [new Path2D("m1214 391 9-.5v66l-9-.3zm137-6 10-.5v74l-10-.3z"),'#ae837d'],
  [new Path2D("m1197 378 186-11 16 8-184 13z"),'#694c5d'],
  [new Path2D("m1215 388 184-13v8l-184 12z"),'#a27b78'],
  [new Path2D("m1383 376 16-1v8l-16 1z"),'#806072'],
  [new Path2D("m879 448 18-2v12l-19-1z"),'#624d5c'],
  [new Path2D("m1253 453 15-12 33-1 10 6 16 3 5 8-1 6-12 3-64-1-8-4z"),'#574858'],
  [new Path2D("m1267 449 9-6 22-1 10 6z"),'#a68985'],
  [new Path2D("m1277 442 2 7-3 .2-1-6z"),'#5e4858'],
  [new Path2D("m1326 454 5 1 1 4-6-.2z"),'#c78a79'],
  [new Path2D("m1042 448 21-6 65 2 38-1 22 10-31 5-115-4z"),'#466761'],
  [new Path2D("m1048 451 9-7 13 2 7-5 25 6 12-4 18 2 14-4 24 8-15 3z"),'#658880'],
  [new Path2D("m905 442 11-1-2 8h-7z"),'#b6827b'],
  [new Path2D("m909 443-3-10 4 4 3-8 2 1-2 13z"),'#658880'],
  [new Path2D("m1054 477 154 6 232 52v21l-190-51-177-14z"),'#846776'],
  [new Path2D("m18 397-3-215 4-16 9 2 11 216-4 13zm10-51 20-59 69-40 4 4-66 49-22 68zM19 276l-19-42v-16l28 51z"),'#65716c'],
  [new Path2D("m0 155 38-24 61 9 37 22 38-1 32 22-61 10-33-8-36 17-76 4zm0 62 64-9 25 10 54-9 29 8-52 16-53-7-32 12-35-4z"),'#758b7e'],
  [new Path2D("m34 393 97 12 90 33-122-13-99-14v-11z"),'#846776'],
  [[
    [new Path2D("m-2 1 42 6-17 2-28-6z"),'#63586a'],
    [new Path2D("M-1-22h2v23h-2zm8-1h2L6-10l9 7-1 2L4-9z"),'#513e55'],
    [new Path2D("m-17-31 14 3 11-4 1-15 5-8 9 1 6 7-4 4-8-4-1 17-7 10-16 1z"),'#d17b79'],
    [new Path2D("m25-50 7 5 2 7-4-2-5-4z"),'#f0bc9f'],
  ],1052,536,0.66,0.66],
  [new Path2D("m635 445 9-1 5 48-5 2zm-13-12 35-4 10 7-1 11-44 2z"),'#65566a'],
  [new Path2D("m622 433 35-4 2 5-36 6z"),'#ae8e86'],
  [new Path2D("m445 586 12-2-3 4-14 1zm-193 39 23-3 11 2-29 4z"),'#85716f'],
];

function paintRanchShapes(shapes) {
  for (const [shape,colorOrX,y,sx,sy] of shapes) {
    if (Array.isArray(shape)) {
      g.save();
      g.translate(colorOrX,y);
      g.scale(sx,sy);
      paintRanchShapes(shape);
      g.restore();
    } else {
      g.fillStyle=colorOrX;
      g.fill(shape);
    }
  }
}

function neighborhood(headroom,driving) {
  const viewWidth=cv.width/worldView.scale;
  const framingShift=(WIDTH-viewWidth)*.18;
  R(0,-headroom,WIDTH,HEIGHT+headroom,SC.nothing.sky[0]);
  R(0,HY,WIDTH,HEIGHT-HY,SC.nothing.ground);
  g.save();
  g.translate(-framingShift,0);
  g.scale(WIDTH/1440,HEIGHT/848);
  paintRanchShapes(RANCH_STREET);
  if (driving) {
    // Follow the right curb of the same road used in the parked frame.
    g.globalAlpha=.28*clamp(W.speed/CRUISE);
    const onCurb=t=>{
      const u=1-t;
      return [676*u**3+3*727*u*u*t+3*738*u*t*t+1131*t**3,
        514*u**3+3*576*u*u*t+3*683*u*t*t+848*t**3];
    };
    for (let i=0; i<7; i++) {
      const depth=(i/7+W.dist*.028)%1;
      L([onCurb(depth),onCurb(clamp(depth+.016))],'#f0dbc1',1+depth*2);
    }
  }
  g.restore();
}

// Leave the illustrated cul-de-sac on its own road. The curb resolves into
// the tunnel's perspective while the house passes out of the side window.
// Coordinates stay in the street illustration's 1440 × 848 space.
function neighborhoodDeparture(progress,direction,headroom,light,palette,arriving=false) {
  const turn=smooth(clamp((progress-.08)/.57));
  const forward=arriving?0:smooth(clamp(progress/.85));
  const heading=direction || -1;
  const viewWidth=cv.width/worldView.scale;
  const framingShift=(WIDTH-viewWidth)*.18*(1-turn);
  const horizon=HY*848/HEIGHT;
  const center=720+heading*240*Math.sin(Math.PI*turn);
  const mix=(a,b)=>a+(b-a)*turn;
  R(0,-headroom,WIDTH,HEIGHT+headroom,SC.nothing.sky[0]);
  g.save();
  g.translate(-framingShift,0);g.scale(WIDTH/1440,HEIGHT/848);
  paintRanchShapes(RANCH_STREET.slice(0,7));
  R(0,390,1440,458,SC.nothing.ground);
  // Distant homes move less than the near facade: a turn, rather than a wipe.
  g.save();g.translate(720-heading*950*turn,390);g.scale(1+forward*.36,1+forward*.36);g.translate(-720,-390);
  paintRanchShapes(RANCH_STREET.slice(7,9));g.restore();
  g.save();g.globalAlpha=1-turn;
  paintRanchShapes(RANCH_STREET.slice(9,11));g.restore();
  function lane(edge) {
    const farLeft=center-8-edge*.15,farRight=center+8+edge*.15;
    // Match the tunnel floor's 3:1 side slopes at the same horizon.
    const nearLeft=720-3*(HEIGHT-HY)*1440/WIDTH-edge;
    const nearRight=1440-nearLeft;
    const original=edge?
      [0,507,201,448,425,448,573,448,641,459,687,508,741,570,756,673,1154,848,233,848,294,773,338,704,334,654,314,591,160,589,0,619]:
      [0,518,201,457,425,457,573,457,632,467,676,514,727,576,738,683,1131,848,251,848,312,766,349,707,346,649,325,580,165,579,0,608];
    const target=[farLeft,horizon,farLeft,horizon,farLeft,horizon,
      farLeft,horizon,farRight,horizon,farRight,horizon,
      farRight+(nearRight-farRight)/3,horizon+(848-horizon)/3,
      farRight+(nearRight-farRight)*2/3,horizon+(848-horizon)*2/3,nearRight,848,
      nearLeft,848,nearLeft+(farLeft-nearLeft)/3,848-(848-horizon)/3,
      nearLeft+(farLeft-nearLeft)*2/3,848-(848-horizon)*2/3,farLeft,horizon,
      farLeft,horizon,farLeft,horizon,farLeft,horizon];
    const v=original.map((n,i)=>mix(n,target[i]));
    const revealHorizon=smooth(clamp(turn/.24));
    for(const i of [1,3,5,27,29,31])v[i]=original[i]+(target[i]-original[i])*revealHorizon;
    g.beginPath();g.moveTo(v[0],v[1]);g.quadraticCurveTo(...v.slice(2,6));
    g.bezierCurveTo(...v.slice(6,12));g.bezierCurveTo(...v.slice(12,18));
    g.lineTo(v[18],v[19]);g.bezierCurveTo(...v.slice(20,26));
    g.bezierCurveTo(...v.slice(26,32));g.closePath();
    g.fillStyle=edge?SC.nothing.edge:SC.nothing.asphalt;g.fill();
  }
  lane(20);lane(0);
  g.save();g.globalAlpha=1-turn;paintRanchShapes(RANCH_STREET.slice(13,14));g.restore();
  g.save();
  g.translate(720-heading*(arriving?720:1900)*turn,390+forward*90);g.scale(1+turn*(arriving?-.35:0)+forward*.92,1+turn*(arriving?-.35:0)+forward*.92);g.translate(-720,-390);
  paintRanchShapes(RANCH_STREET.slice(14));g.restore();
  // Receding curb reflectors make acceleration legible without a centre line.
  g.save();g.globalAlpha=turn*.6;
  for(let i=0;i<9;i++){
    const depth=(i/9+W.dist*.022)%1,y=horizon+depth*depth*(848-horizon);
    for(const side of [-1,1]){
      const x=center+side*(12+874*depth*depth);
      L([[x,y],[x+side*(3+depth*8),y+2+depth*5]],SC.nothing.edge,1+depth*2);
    }
  }
  g.restore();g.restore();
  // The entrance is ahead of the completed turn, never over the front lawn.
  if(!arriving&&progress>.65){
    const approach=clamp((progress-.65)/.35);
    tunnelEntrance(CX,.25+529.75*approach**3,SC.nothing,light,headroom,palette);
  }
}

function forestTrunk(x,y,height,width,color,seed) {
  const lean=(H(seed)-.5)*width*1.7;
  const bend=y-height*(.48+H(seed+20)*.12);
  const crown=x+lean;
  const waist=x+lean*.58;
  P([[x-width*.65,y],[x-width*.47,y-10],[waist-width*.5,bend],
    [crown-width*.28,y-height],[crown+width*.27,y-height+H(seed+3)*12],
    [waist+width*.36,bend],[x+width*.38,y-9],[x+width*.69,y-1],
    [x+width*.24,y+4],[x-width*.34,y+2]],color);
  const branches=2+Math.floor(H(seed+17)*3);
  for (let i=0; i<branches; i++) {
    const side=(i+seed)%3===0?-1:1;
    const up=height*(.23+i*.15+H(seed+i)*.07);
    const start=x+lean*up/height;
    const reach=side*(width*(.85+H(seed+i+11)*1.4)+height*.04);
    const jointY=y-up-height*(.11+H(seed+i+43)*.08);
    const tipY=jointY-height*(.06+H(seed+i+24)*.16);
    const base=width*(.31-i*.035)+1;
    P([[start-side*base,y-up+base],[start+reach*.61,jointY],
      [start+reach,tipY],[start+reach+side*2,tipY+2],
      [start+reach*.65,jointY+base*.36],[start+side*base,y-up+base*.4]],color);
  }
}

function reeds(x,y,h,seed) {
  for (let i=0; i<6; i++) {
    const s=i-2.5;
    L([[x+s*h*.12,y],[x+s*h*.22,y-h*(.65+H(seed+i)*.4)]],i%2?'#667153':'#2c3a2a',1.4);
  }
}

function castleSmoke() {
  // Angular ribbons, like the street steam in Hot Pot: no blurred puff balls.
  const bends=[0,-4,10,4,23,17,37,34,53,62];
  for(const [x,y,phase,height,color] of [[CX+4,HY-80,.2,124,'#666650'],[CX+101,HY-53,1.8,104,'#74735d']]){
    const left=[],right=[];
    for(let i=0;i<bends.length;i++){
      const t=i/(bends.length-1),drift=Math.sin(W.t*.32+phase+i*.63)*t*4;
      const mid=x+bends[i]+drift,width=2+t*11;
      left.push([mid-width,y-t*height]);right.push([mid+width,y-t*height]);
    }
    P([...left,...right.reverse()],color);
  }
}

function distantCastle() {
  const stone='#696b56';
  g.save();g.translate(CX,HY);
  // Approved broad fortress: one gray-olive silhouette, no lit faces.
  // The lower walls and foundation disappear behind the existing ridge.
  P([[-145,10],[-143,-14],[-124,-21],[-118,-28],[-101,-25],
    [-68,-39],[-48,-33],[-13,-47],[27,-44],[55,-33],[78,-28],
    [91,-23],[116,-24],[127,-21],[133,-9],[145,10]],stone);
  P([[-16,8],[-13,-75],[-1,-78],[6,-83],[17,-80],[24,-82],
    [36,-78],[40,-75],[43,8]],stone);
  P([[-111,8],[-108,-51],[-112,-53],[-108,-57],[-95,-58],
    [-87,-56],[-86,-53],[-90,-51],[-86,8]],stone);
  P([[90,8],[94,-48],[91,-51],[95,-54],[107,-54],[112,-51],
    [109,-48],[113,8]],stone);
  // A small arched opening cuts through the distant wall, not a road entrance.
  g.save();
  g.beginPath();
  g.moveTo(-62,9);g.lineTo(-62,-23);
  g.quadraticCurveTo(-55,-40,-48,-23);g.lineTo(-48,9);g.closePath();
  g.clip();
  g.fillStyle=SC.behemoth.far;g.fillRect(-63,-40,16,50);
  g.restore();
  g.restore();
}

function abandonedWeapons() {
  const viewWidth=cv.width/worldView.scale;
  const y=(cv.height*.69-worldView.y)/worldView.scale;
  const size=clamp(viewWidth/1120,.67,1);
  const swordX=CX-viewWidth*.25;
  const axeX=CX+viewWidth*.3;

  E(swordX+9,y,47*size,5*size,'#292b245e',-.03);
  g.save();
  g.translate(swordX,y);
  g.scale(size,size);
  g.rotate(-.39);
  P([[0,2],[-7,-13],[-6,-65],[6,-65],[7,-13]],'#8f8b76');
  P([[0,1],[1,-64],[6,-65],[7,-13]],'#c6aa80');
  L([[-3,-17],[-3,-30],[1,-34],[-2,-45]],'#554b3b',1.4);
  P([[-18,-69],[-11,-68],[-6,-72],[8,-72],[16,-68],[19,-69],
    [17,-63],[7,-62],[0,-65],[-8,-62],[-16,-63]],'#976a44');
  L([[0,-71],[0,-87]],'#3c3027',6);
  L([[-2,-76],[2,-78],[-2,-81],[2,-83]],'#a47854',1.3);
  C(0,-89,4,'#ad865a');
  g.restore();

  E(axeX-10,y,43*size,5*size,'#292b2466',.02);
  g.save();
  g.translate(axeX,y);
  g.scale(size,size);
  g.rotate(.51);
  L([[0,0],[-3,-27],[-4,-69]],'#3e2d25',7);
  L([[1,-5],[-2,-40],[-2,-66]],'#956142',2);
  P([[-7,-62],[2,-62],[15,-70],[30,-72],[31,-61],[26,-56],[30,-51],
    [27,-41],[16,-43],[3,-52],[-7,-51]],'#776957');
  L([[30,-72],[31,-62],[26,-56],[30,-51],[27,-41]],'#c1a278',2.4);
  L([[-7,-62],[1,-60],[-7,-57],[1,-55],[-7,-51]],'#aa7a51',1.5);
  g.restore();
}

function swamp() {
  for (let i=0; i<23; i++) {
    const x=i*60+H(i+24)*28-35;
    // A deliberate clearing frames the distant castle without drawing over the trees.
    if(Math.abs(x-CX)<104)continue;
    const height=190+H(i+72)*142;
    forestTrunk(x,HY+12+H(i+53)*13,height,9+H(i+62)*13,
      i%2?'#6d7058':'#84856b',i+101);
  }
  P([[0,HY+20],[272,HY+9],[477,HY+12],[CX,HY],[941,HY+14],
    [WIDTH,HY+8],[WIDTH,HY+78],[0,HY+62]],'#6b6c50');
  P([[0,HY+131],[218,HY+74],[403,HY+86],[CX,HY+23],[927,HY+75],
    [WIDTH,HY+54],[WIDTH,HEIGHT],[0,HEIGHT]],'#424933');
  P([[0,HY+102],[202,HY+64],[338,HY+66],[502,HY+90],[663,HY+84],
    [902,HY+136],[673,HY+116],[497,HY+111],[351,HY+84],[212,HY+82],[0,HY+128]],'#3b3b2c');
  for (let i=0; i<12; i++) {
    const x=i*109+H(i+72)*34-23;
    if (Math.abs(x-CX)<100) continue;
    const y=HY+31+H(i+83)*27;
    forestTrunk(x,y,166+H(i+54)*179,16+H(i+17)*23,
      i%2?'#404933':'#50543b',i+183);
  }
}

function swampShoulders(bend,near) {
  const [,trackY]=footprintPosition();
  const trackScale=clamp(cv.width/worldView.scale/1010,.46,1);
  const start=near?trackY+29:HY+9;
  const end=near?548:trackY-43*trackScale-10;
  if (end<=start) return;
  for (let i=0; i<15; i++) {
    const y=start+(end-start)*(i+H(i+49))/15;
    const depth=(y-HY)/244;
    const size=(5+depth*31)*(.5+H(i+116)*.5);
    for (const side of [-1,1]) {
      const setback=size+9+(16+depth*150)*H(i+81+side*13);
      const x=roadCenter(depth,bend)+side*(11+568*depth+setback);
      if ((i+side*2)%3===0) {
        E(x+size*.12,y+1,size*1.12,size*.19,'#28291e69');
        P([[x-size,y],[x-size*.45,y-size*.57],[x+size*.4,y-size*.61],
          [x+size,y-size*.14],[x+size*.54,y+2],[x-size*.55,y+2]],'#493b2b');
        P([[x-size,y],[x-size*.45,y-size*.57],[x+size*.4,y-size*.61],
          [x+size*.65,y-size*.33],[x-size*.12,y-size*.23]],'#8a6e4e');
      } else {
        reeds(x,y,Math.min(near?20:15,size*1.15),i+side*19);
      }
    }
  }
}

function swampForeground() {
  forestTrunk(81,494,532,86,'#222a20',85);
  forestTrunk(352,443,490,53,'#303828',69);
  forestTrunk(975,457,496,58,'#283023',41);
  forestTrunk(1235,516,547,99,'#1d261d',78);
}

function tire(x,y,size) {
  E(x,y,size,size*.46,'#132126',-.18);
  E(x,y-2,size*.58,size*.24,'#395158',-.18);
  E(x,y+1,size*.44,size*.18,'#202b31',-.18);
  L([[x-size*.86,y+2],[x-size*.44,y+size*.28],[x+size*.44,y+size*.24]],'#425c61',1.5);
}

function monitor(x,y,size,rotation,lit) {
  g.save();
  g.translate(x,y);
  g.rotate(rotation);
  if (lit) glow(-size*.12,-size*.4,size*1.1,'#68cfc656');
  R(-size*.54,-size*.73,size*1.1,size*.74,'#1c2a31',size*.08);
  R(-size*.48,-size*.72,size*.93,size*.67,'#50646a',size*.07);
  if (lit) L([[-size*.46,-size*.12],[-size*.46,-size*.65],
    [-size*.41,-size*.72],[size*.41,-size*.72]],'#92cfc5',1.25);
  R(-size*.37,-size*.62,size*.59,size*.43,lit?'#70afa9':'#293f46',size*.065);
  L([[-size*.31,-size*.53],[size*.13,-size*.56]],lit?'#b2dfd6':'#5b7376',1.1);
  if (lit) L([[-size*.24,-size*.37],[-size*.15,-size*.43],[-size*.09,-size*.34],[size*.11,-size*.38]],'#306d70',1.2);
  C(size*.32,-size*.27,size*.03,lit?'#f2b778':'#38505a');
  R(-size*.1,0,size*.22,size*.11,'#34444b');
  g.restore();
}

function scrapYard(sc) {
  // Big, quiet industrial silhouettes; cyan belongs to live circuitry only.
  P([[0,HY],[0,238],[91,224],[181,257],[252,233],[283,HY]],'#203139');
  P([[964,HY],[967,235],[1127,200],[1280,252],[1280,HY]],'#192c32');
  P([[950,237],[1127,192],[1280,244],[1280,252],[1127,202],[963,245]],'#4d5b55');
  P([[1038,HY],[1038,260],[1108,248],[1108,HY]],'#0f242c');
  L([[1051,263],[1092,256]],'#88a38b',3);
  for (let i=0; i<32; i++) {
    const x=i*47-31, y=HY+11, h=14+H(i+19)*62;
    P([[x-27,y],[x+3,y-h*.57],[x+15,y-h],[x+32,y-h*.72],[x+63,y]],sc.mid);
  }
  const post='#25373d';
  L([[901,336],[924,175],[975,175],[1007,328]],post,5);
  L([[908,287],[996,287],[922,201],[987,201],[909,284]],post,3);
  L([[922,175],[1110,192],[1049,211],[924,177]],post,4);
  L([[1106,192],[1106,264],[1100,268],[1098,263]],post,2);
  L([[924,175],[1107,192],[1051,209]],'#709b96',1.25);
  C(923,175,2.6,'#a0cfc8');
  P([[780,368],[845,328],[875,319],[893,295],[913,297],[928,271],[955,294],[986,307],[1029,316],[1055,375]],'#28434a');
  P([[1002,389],[1057,354],[1080,331],[1098,330],[1117,301],[1143,303],[1175,335],[1215,328],[1280,374],[1280,403]],'#2e474d');
  P([[0,404],[58,340],[101,352],[131,329],[150,332],[201,305],[219,309],[259,350],[308,388]],'#2a4047');
  for (let i=0; i<12; i++) {
    const x=782+H(i+41)*480, y=349+H(i+88)*57, size=4+H(i+119)*15;
    P([[x-size,y],[x+size*.2,y-size],[x+size*1.38,y-size*.4],[x+size,y+size*.2]],i%2?'#486268':'#20353c');
    if (i%7===0) C(x+size*.2,y-size,1.65,'#8fcfc77d');
  }
  monitor(862,358,42,-.23,true);
  monitor(946,314,54,.17,true);
  monitor(1006,369,29,.34,false);
  monitor(1156,364,61,-.11,true);
  monitor(1184,394,41,.34,false);
  monitor(182,364,38,-.34,true);
  tire(844,378,27);
  tire(933,382,23);
  tire(1106,373,29);
  tire(1121,397,38);
  tire(1212,389,28);
  tire(189,388,24);
  L([[960,307],[983,318],[984,333],[1005,341],[1017,361]],'#13272d',2);
  L([[902,362],[876,375],[880,382],[919,383],[930,373]],'#14272d',2);
}

function yardLamp() {
  const lit=paused||!((W.t%11>1.76&&W.t%11<2.05)||(W.t%11>7.05&&W.t%11<7.4));
  if(lit){
    P([[750,177],[773,180],[967,400],[636,405]],'#8b9b7730');
    P([[757,180],[767,181],[869,391],[697,400]],'#aeb58c23');
  }
  E(803,378,14,4,'#182c30');
  L([[803,376],[796,178],[755,171]],'#1b3034',6);
  L([[800,375],[793,179]],'#5a6b60',1.5);
  L([[749,175],[775,180]],lit?'#d4cf9f':'#4d6156',3);
}

function pines(sc) {
  for (let i=0; i<38; i++) {
    const x=i*36+H(i+3)*15-21;
    const height=26+H(i+38)*66;
    const y=HY+14+H(i+72)*12;
    const shade=['#3c5249','#354a43','#4c5d50'][i%3];
    P([[x-height*.31,y],[x-height*.12,y-height*.48],[x-height*.2,y-height*.44],[x-3,y-height],
      [x+height*.18,y-height*.43],[x+height*.11,y-height*.46],[x+height*.28,y]],shade);
  }
  for (let i=0; i<19; i++) {
    const x=i*72+H(i+51)*29-20;
    if (Math.abs(x-CX)<114) continue;
    const height=48+H(i+83)*131;
    const y=HY+44+H(i+101)*54;
    const shade=['#243b35','#2e453c','#1d3331'][i%3];
    P([[x-height*.28,y],[x-height*.16,y-height*.36],[x-height*.22,y-height*.33],[x-4,y-height],
      [x+height*.19,y-height*.38],[x+height*.13,y-height*.41],[x+height*.24,y]],shade);
  }
}

const roadCenter = (depth,bend) => CX+bend*(1-clamp(depth))**2;
const roadY = depth => HY+244*depth;

function roadway(sc,name,bend,driving,departure=0) {
  if(name==='experiments'){yardTrack(bend,driving,departure);return;}
  const left=[], right=[];
  const sections=bend===0?1:24;
  const depthLimit=name==='hotpot' || name==='park'?(HEIGHT-HY)/244:1;
  for (let i=0; i<=sections; i++) {
    const depth=i/sections*depthLimit;
    const x=roadCenter(depth,bend), y=roadY(depth), width=11+568*depth;
    left.push([x-width,y]);
    right.push([x+width,y]);
  }
  const surface=[...left,...right.slice().reverse()];
  if (name==='hotpot' || name==='park') {
    for (const edge of [left,right]) {
      const side=edge===left?-1:1;
      const verge=edge.map(([x,y],i)=>[x+side*(7+95*i/sections),y]);
      P([...edge,...verge.reverse()],name==='hotpot'?'#888f9a':'#63705e');
      const lip=edge.map(([x,y],i)=>[x+side*(2+16*i/sections),y]);
      P([...edge,...lip.reverse()],name==='hotpot'?'#b1b4bb':'#8d9075');
    }
  }
  P(surface,sc.asphalt);
  if (name==='behemoth') {
    const highlight=[], inside=[];
    for (const [i,[x,y]] of left.entries()) {
      const depth=i/sections;
      highlight.push([x+4+depth*83,y]);
      inside.push([x+8+depth*248,y]);
    }
    P([...highlight,...inside.reverse()],'#91805a');

    g.save();
    path(surface);
    g.closePath();
    g.clip();
    P([[236,401],[527,451],[673,457],[896,496],[1034,532],[885,514],
      [623,479],[508,468],[216,425]],'#36382bba');
    P([[47,464],[326,500],[520,509],[824,572],[652,572],[486,535],
      [285,520],[47,502]],'#303428bd');
    g.restore();
  }
  L(left,sc.edge+'8f',2);
  L(right,sc.edge+'8f',2);
  if (name==='hotpot') {
    for (let i=0; i<14; i++) {
      const y=352+H(i+66)*127, depth=(y-HY)/244;
      const x=765+H(i+43)*171+roadCenter(depth,bend)-CX;
      if (x<roadCenter(depth,bend)+568*depth+2) E(x,y,11+H(i+73)*30,1.2,'#dca56f4c',-.03);
    }
  }
  if (driving) {
    g.save();
    g.globalAlpha=.58*clamp(W.speed/CRUISE);
    for (let i=0; i<13; i++) {
      const z=i*6+1-W.dist%6;
      if (z+2.2<1.7) continue;
      const near=1.7/Math.max(z,1.7), far=1.7/(z+2.2);
      const nearX=roadCenter(near,bend), farX=roadCenter(far,bend);
      for (const side of [-1,1]) {
        const edgeFar=farX+side*(11+568*far), edgeNear=nearX+side*(11+568*near);
        P([[edgeFar-3*far,roadY(far)],[edgeFar+3*far,roadY(far)],
          [edgeNear+3*near,roadY(near)],[edgeNear-3*near,roadY(near)]],sc.edge);
      }
    }
    g.restore();
  }
}

function yardTrack(bend,driving,departure=0){
  const outer=[],inner=[],right=[],rightOuter=[];
  for(let i=0;i<=36;i++){
    const depth=i/36*(HEIGHT-HY)/244;
    const x=roadCenter(depth,bend),y=roadY(depth),w=8+depth*485;
    const rough=(H(i+320)-.5)*14*depth;
    inner.push([x-w+rough,y]);right.push([x+w+rough*.7,y]);
    outer.push([x-w-18*depth,y]);rightOuter.push([x+w+23*depth,y]);
  }
  P([...outer,...rightOuter.reverse()],'#354945');
  const surface=[...inner,...right.reverse()];P(surface,'#455650');
  g.save();path(surface);g.closePath();g.clip();
  for(const side of [-1,1]){
    const a=[],b=[];
    for(let i=0;i<=30;i++){
      const d=i/30*1.65,x=roadCenter(d,bend)+side*193*d;
      const wobble=Math.sin(d*11)*6*d;
      a.push([x-17*d+wobble,roadY(d)]);b.push([x+18*d+wobble,roadY(d)]);
    }
    P([...a,...b.reverse()],'#2c403e');
  }
  // Flat mud, gravel and shallow pools: no painted road markings.
  for(let i=0;i<36;i++){
    const d=(.03+((i/36+W.dist*.012)%1)*1.6),y=roadY(d);
    const x=roadCenter(d,bend)+(H(i+210)-.5)*900*d;
    const w=(5+H(i+69)*17)*d,h=(.7+H(i+31)*2)*d;
    P([[x-w,y],[x-w*.3,y-h],[x+w*.75,y-h*.6],[x+w,y+h],[x-w*.4,y+h*.6]],i%3?'#657366':'#384c48');
  }
  for(const [depth,offset,width] of [[.38,-80,50],[.74,102,87],[1.13,-175,105]]){
    const d=depth/(1-departure*.57);
    const x=roadCenter(d,bend)+offset*d,y=roadY(d);
    P([[x-width*d,y],[x-width*.3*d,y-6*d],[x+width*.7*d,y-3*d],[x+width*d,y+4*d],[x-width*.4*d,y+8*d]],'#263e40');
    L([[x-width*.55*d,y+2*d],[x+width*.32*d,y+d]],'#78998b',Math.max(.6,d));
  }
  g.restore();
}

function yardPowerLines(bend){
  for(const side of [-1,1]){
    const poles=[.09,.23,.46,.81,1.24].map((d,i)=>{
      const x=roadCenter(d,bend)+side*(25+650*d),y=roadY(d);
      return {x,y,top:y-385*d,lean:(i%2?-9:13)*d,d,i};
    });
    for(let i=1;i<poles.length;i++){
      const a=poles[i-1],b=poles[i];
      for(const wire of [-1,1]){
        g.beginPath();g.moveTo(a.x+a.lean+wire*16*a.d,a.top);
        g.quadraticCurveTo((a.x+b.x)/2,(a.top+b.top)/2+23*b.d,b.x+b.lean+wire*16*b.d,b.top);
        g.strokeStyle=wire===1?'#0a1b24':'#385453';g.lineWidth=.8+b.d*1.25;g.stroke();
      }
    }
    for(const p of poles){
      const {x,y,top,lean,d,i}=p;
      P([[x-4*d,y],[x+lean-3*d,top-12*d],[x+lean+3*d,top-12*d],[x+5*d,y]],'#182a2d');
      L([[x+2*d,y],[x+lean+2*d,top-12*d]],'#586359',Math.max(.7,1.8*d));
      L([[x+lean-24*d,top],[x+lean+24*d,top+3*d]],'#3d4e48',Math.max(1,4*d));
      for(const wire of [-1,1]){R(x+lean+wire*16*d-2*d,top-7*d,4*d,7*d,'#71948b');}
      if(i===3){
        R(x+lean-17*d,top+23*d,18*d,27*d,'#40534e');
        R(x+lean-15*d,top+26*d,12*d,16*d,'#20393b');
        L([[x+lean,top+48*d],[x+lean+14*d,top+63*d],[x+lean+9*d,top+91*d]],'#101e25',1.4);
        if(side<0&&Math.sin(W.t*17)*Math.sin(W.t*31)>.18)R(x+lean-10*d,top+30*d,3*d,3*d,'#9bd4bd');
      }
    }
  }
  // One low, sagging supply cable crosses the dirt track above the windshield.
  g.beginPath();g.moveTo(roadCenter(.81,bend)-551,roadY(.81)-312);
  g.bezierCurveTo(370,251,861,278,roadCenter(.81,bend)+551,roadY(.81)-309);
  g.strokeStyle='#0b2028';g.lineWidth=2.3;g.stroke();
}

function lamp(x,y,scale,side,sc) {
  const center=x-side*18*scale, top=y-76*scale;
  L([[x,y],[x,top+3*scale],[center,top]],sc.ink,Math.max(1,scale*2.8));
  glow(center,top+2,scale*27,sc.glow+'57');
  R(center-4*scale,top-2*scale,8*scale,4*scale,sc.glow,scale);
}

function roadside(sc,name,bend) {
  if (name==='behemoth') return;
  if (name==='experiments'){yardPowerLines(bend);return;}
  for (let lane=0; lane<2; lane++) {
    const side=lane===0?1:-1;
    const points=[];
    for (let i=0; i<11; i++) {
      const z=1+(i*6+lane*3-W.dist*.57%66+66)%66;
      points.push({index:i,scale:11/(z+3)});
    }
    points.sort((a,b)=>a.scale-b.scale);
    for (const {index:i,scale} of points) {
      const x=roadCenter(70*scale/244,bend)+side*(189+H(i+4)*75)*scale, y=HY+70*scale;
      if (name==='hotpot' || name==='park') {
        lamp(x,y,scale,side,sc);
      } else {
        tire(x,y,Math.max(1,7*scale));
      }
    }
  }
}

function swampAir(near) {
  if (!near) {
    const haze=g.createLinearGradient(0,HY-105,0,HY+60);
    haze.addColorStop(0,'#cdc4a500');
    haze.addColorStop(.58,'#cdc4a526');
    haze.addColorStop(1,'#cdc4a500');
    R(0,HY-105,WIDTH,165,haze);
  }
  for (let i=0; i<5; i++) {
    const x=(H(i+82)*1800+W.t*(8+i*2))%1800-260;
    const y=near?346+i*23:213+i*22;
    const gradient=g.createRadialGradient(0,0,0,0,0,1);
    gradient.addColorStop(0,near?'#cdc4a526':'#cdc4a52a');
    gradient.addColorStop(1,'transparent');
    g.save();
    g.translate(x,y);
    g.scale(300+H(i+57)*310,near?22+i*4:37+i*9);
    R(-1,-1,2,2,gradient);
    g.restore();
  }
}

function perchedBird(x,y,size,direction) {
  E(x-2,y+1,10*size,2.4*size,'#27251f50');
  g.save();
  g.translate(x,y);
  g.scale(direction*size,size);
  L([[-3,0],[-3,-5],[2,-5],[2,0]],'#2d261e',1.3);
  P([[-12,-4],[-6,-9],[2,-9],[4,-6],[-6,-4]],'#27231e');
  E(0,-7,6,4,'#2a261f',-.28);
  C(5,-11,3.5,'#2a261f');
  P([[6,-12.5],[12,-11],[6,-9.8]],'#352b22');
  L([[-4,-6],[-1,-8],[2,-8]],'#604b36',1.3);
  g.restore();
}

function flyingBird(x,y,size,direction,wing) {
  g.save();
  g.translate(x,y);
  g.scale(direction*size,size);
  g.rotate(-.24);
  P([[-2,0],[2,-7-wing*8],[8,-12-wing*10],[7,-7-wing*7],[3,2]],'#463727');
  P([[-13,3],[-8,-1],[-3,-4],[2,-3],[6,-6],[10,-4],[13,-3],[9,-2],
    [5,1],[-4,3]],'#2a261f');
  P([[1,0],[-6,2],[-15,-5-wing*12],[-23,-8-wing*15],[-19,-1-wing*13],
    [-12,3-wing*8],[-5,5]],'#2a261f');
  g.restore();
}

function swampBirds() {
  const encounter=W.encounter;
  // The flock is part of the approaching landscape, before the encounter begins.
  if (!encounter && W.travel?.to!=='behemoth') return;
  const elapsed=encounter?.elapsed??0;
  if(elapsed>=BIRD_TAKEOFF+2)return;
  const viewWidth=cv.width/worldView.scale;
  const flock=[
    [-.25,72,.92,-1],[-.215,80,1.1,-1],[-.177,60,.85,-1],[-.143,70,1,-1],
    [.077,64,.92,1],[.12,78,1.12,1],[.164,65,1,1],[.208,83,1.04,1]
  ];
  for (let i=0; i<flock.length; i++) {
    const [offset,depth,scale,direction]=flock[i];
    const x=CX+viewWidth*offset, y=HY+depth;
    const age=elapsed-BIRD_TAKEOFF-H(i+62)*.23;
    if (age<0) {
      perchedBird(x,y,scale,direction);
      continue;
    }
    const drift=age*(57+43*H(i+32))+age*age*24;
    const climb=age*(108+32*H(i+94))+age*age*55;
    const size=scale*(1-clamp(age/2.2)*.33);
    flyingBird(x+direction*drift,y-7-climb,size,direction,Math.cos(age*32+i*.7));
  }
}

function fallingSnow() {
  const margin=24;
  const span=WIDTH+margin*2;
  for (let i=0; i<90; i++) {
    const depth=H(i+161);
    const x=(H(i+227)*span+W.t*(8+11*depth)+Math.sin(W.t*.9+i)*17+span)%span-margin;
    const y=(H(i+61)*HEIGHT+W.t*(16+31*depth))%HEIGHT;
    const opacity=.23+depth*.55;
    E(x,y,.45+depth*1.48,.55+depth*1.75,'rgba(238,245,250,'+opacity+')',-.22);
  }
}

function footprintPosition() {
  return [
    (cv.width*FOOTPRINT.x-worldView.x)/worldView.scale,
    (cv.height*FOOTPRINT.y-worldView.y)/worldView.scale
  ];
}

const HOOF_TOES = [
  [[-86,-31],[-14,-26],[-21,12],[-69,12],[-100,-5]],
  [[-3,-25],[65,-43],[82,-7],[58,9],[8,13]]
];

function footfall(index,x,y,stride,scale) {
  const near=index%2!==0;
  return {
    x:x+(1-index)*stride,
    y:y-(near?0:27)*scale,
    scale:scale*(near?1:.76),
    near
  };
}

function footprint(foot,alpha) {
  g.save();
  g.translate(foot.x,foot.y);
  g.scale(foot.scale,foot.scale*.72);
  g.globalAlpha=alpha;
  // One rounded depression in soft ground; preserve the footfall's contact bounds.
  g.beginPath();
  g.moveTo(-99,-8);
  g.bezierCurveTo(-94,-31,-53,-40,-13,-35);
  g.bezierCurveTo(18,-44,59,-42,76,-23);
  g.bezierCurveTo(96,-1,65,15,28,16);
  g.bezierCurveTo(-18,20,-75,15,-91,6);
  g.bezierCurveTo(-98,2,-102,-3,-99,-8);
  g.closePath();g.fillStyle='#353424';g.fill();
  g.strokeStyle='#857a51';g.lineWidth=2;g.stroke();
  g.beginPath();g.moveTo(-86,-14);g.bezierCurveTo(-65,-32,-29,-32,-10,-29);
  g.bezierCurveTo(22,-37,54,-32,67,-21);
  g.strokeStyle='#24281d';g.lineWidth=3;g.stroke();
  g.restore();
}

function walkingFoot(track,pass,x,y,stride,scale) {
  const index=2*Math.floor((pass-track)/2)+track;
  const ground=footfall(index,x,y,stride,scale);
  // The foot stays planted until the opposite foot lands. Only the swing moves its ground position.
  const swing=clamp((pass-index-1.13)/.87);
  const lift=Math.sin(Math.PI*swing);
  return {...ground,x:ground.x-2*stride*smooth(swing),lift:lift*74*scale};
}

function giantLeg(foot,hip) {
  const {x,y,scale,near,lift}=foot;
  const verticalScale=scale*.12+.88;
  const hipX=(hip.x-x)/scale;
  const hipY=(hip.y-y+lift)/verticalScale;
  const kneeX=hipX*.53-37-lift*.35;
  const kneeY=hipY*.54-6;
  const ankleX=hipX*.18+21;
  const ankleY=hipY*.23-18;

  g.save();
  g.translate(x,y-lift);
  g.scale(scale,verticalScale);
  const leg=new Path2D();
  leg.moveTo(hipX-98,hipY-38);
  leg.quadraticCurveTo(kneeX-98,kneeY-65,kneeX-61,kneeY+22);
  for (const [px,py] of [[ankleX-59,ankleY+8],...HOOF_TOES[0].slice(0,1),
    ...HOOF_TOES[0].slice(2).reverse(),[-6,-4],...HOOF_TOES[1].slice(1).reverse(),
    [ankleX+61,ankleY+3]]) leg.lineTo(px,py);
  leg.quadraticCurveTo(kneeX+93,kneeY-15,hipX+104,hipY-36);
  leg.closePath();
  g.fillStyle=near?'#493b2b':'#39372b';
  g.fill(leg);
  g.clip(leg);

  const illuminatedHide=new Path2D();
  illuminatedHide.moveTo(hipX-118,hipY-44);
  illuminatedHide.lineTo(hipX-22,hipY-38);
  illuminatedHide.quadraticCurveTo(kneeX-13,kneeY-49,kneeX-10,kneeY+24);
  illuminatedHide.lineTo(ankleX-14,ankleY+7);
  illuminatedHide.lineTo(-20,-23);
  illuminatedHide.lineTo(-96,-17);
  illuminatedHide.lineTo(ankleX-102,ankleY+8);
  illuminatedHide.closePath();
  g.fillStyle=near?'#927b54':'#6d6750';
  g.fill(illuminatedHide);

  const rim=new Path2D();
  rim.moveTo(hipX-122,hipY-47);
  rim.lineTo(hipX-75,hipY-38);
  rim.quadraticCurveTo(kneeX-70,kneeY-62,kneeX-51,kneeY+14);
  rim.lineTo(ankleX-48,ankleY+9);
  rim.lineTo(-76,-30);
  rim.lineTo(-112,-29);
  rim.lineTo(ankleX-123,ankleY+4);
  rim.closePath();
  g.fillStyle=near?'#b2a078':'#8b8467';
  g.fill(rim);

  for (const toe of HOOF_TOES) P(toe,'#302d24');
  const keratin=near?'#766c50':'#595a46';
  P([[-86,-31],[-14,-26],[-22,-11],[-90,-7]],keratin);
  P([[-3,-25],[65,-43],[75,-22],[9,-10]],keratin);
  g.restore();
}

function giantTorso(x,y,stride) {
  g.save();
  g.translate(x,y);
  g.scale(stride/352,1);
  P([[-192,-690],[196,-690],[170,-120],[138,-74],[106,-39],[89,4],
    [47,19],[-8,13],[-52,23],[-112,-12],[-153,-70],[-174,-134]],'#32261f');
  P([[-192,-690],[-45,-690],[-108,-157],[-94,-88],[-52,23],[-112,-12],
    [-153,-70],[-174,-134]],'#785337');
  P([[-174,-134],[-108,-157],[-64,-125],[-93,-94],[-94,-88],[-153,-70]],'#a97e50');
  P([[-94,-88],[-33,-113],[32,-92],[13,-36],[-8,13],[-52,23]],'#4f3628');
  g.restore();
}

function kickedDebris(foot,age,index) {
  if (age<0 || age>.92) return;
  const {x,y,scale}=foot;
  g.save();
  g.translate(x,y);
  g.scale(scale,scale);
  g.globalAlpha=1-clamp(age/.92);
  for (let i=0; i<24; i++) {
    const seed=i+index*37;
    const fleckX=(H(seed+8)-.5)*(122+age*310);
    const fleckY=-age*(44+H(seed+98)*168)+age*age*121;
    if (fleckY<0) {
      const size=1.2+H(seed+49)*4.2;
      P([[fleckX-size,fleckY],[fleckX,fleckY-size],[fleckX+size,fleckY-1],
        [fleckX+1,fleckY+size]],i%2?'#91714e':'#3d3025');
    }
  }
  for (let i=0; i<5; i++) {
    const dustX=(H(i+index*13+73)-.5)*(139+age*250);
    glow(dustX,-4-age*18,26+age*52,'#b9945b49');
  }
  g.restore();
}

function beast() {
  const encounter=W.encounter;
  if (!encounter || encounter.elapsed<BEAST_START) return;
  const pass=(encounter.elapsed-FIRST_FOOTFALL)/STEP_SECONDS;
  const [x,y]=footprintPosition();
  const viewWidth=cv.width/worldView.scale;
  const stride=viewWidth*.275;
  const scale=clamp(viewWidth/1010,.46,1);
  for (let index=0; index<STEP_COUNT && index<=pass; index++) {
    footprint(footfall(index,x,y,stride,scale),clamp((pass-index)*7));
  }
  if (encounter.revealed) return;

  const hipX=x+(1.66-pass)*stride;
  const hipY=y-413+Math.cos((pass-.12)*Math.PI*2)*11;
  const back=walkingFoot(0,pass,x,y,stride,scale);
  const front=walkingFoot(1,pass,x,y,stride,scale);
  for (const foot of [back,front]) {
    const shadow=.58-foot.lift*.004;
    E(foot.x,foot.y,105*foot.scale,12*foot.scale,'rgba(31,25,19,'+shadow+')');
  }
  giantLeg(back,{x:hipX-stride*.16,y:hipY-21});
  giantTorso(hipX,hipY,stride);
  giantLeg(front,{x:hipX+stride*.13,y:hipY});
  const index=Math.floor(pass);
  if (index>=0 && index<STEP_COUNT) {
    kickedDebris(footfall(index,x,y,stride,scale),(pass-index)*STEP_SECONDS,index);
  }
}

function panWorld(pan) {
  if (!pan) return;
  g.translate(CX-pan,0);
  g.scale(1+Math.abs(pan)/CX,1);
  g.translate(-CX,0);
}

function drawScene(name,headroom=0,{bend=0,pan=0,driving=false,approach=1,departure=0}={}) {
  const sc=SC[name];
  g.save();
  panWorld(pan);
  if(name==='hotpot'){hotpotStreet(headroom);g.restore();return;}
  if (name==='nothing') {
    neighborhood(headroom,driving);
    g.restore();
    return;
  }
  drawSky(name,sc,headroom);
  if (name==='behemoth') {
    g.save();
    g.translate(CX,HY-32);g.scale(.76,.76);g.translate(-CX,-HY);
    castleSmoke();distantCastle();
    g.restore();
  }
  ridge(sc.far,HY,78,1.3);
  ridge(sc.mid,HY,42,4.1);
  if(name==='behemoth'){
    // An unbroken ridge hides the castle's foundations, separating it from the road.
    P([[CX-220,HY-9],[CX-130,HY-25],[CX-80,HY-42],[CX+55,HY-39],
      [CX+126,HY-25],[CX+224,HY-12],[CX+224,HY+2],[CX-220,HY+2]],sc.mid);
  }
  R(0,HY,WIDTH,HEIGHT-HY,sc.ground);
  const middleScale=(.86+.14*approach)/(1-departure*.42);
  g.save();g.translate(CX,HY);g.scale(middleScale,middleScale);g.translate(-CX,-HY);
  if (name==='hotpot') city();
  if (name==='behemoth') {
    swamp();
  }
  if (name==='experiments') scrapYard(sc);
  if (name==='park') pines(sc);
  g.restore();
  g.restore();
  roadway(sc,name,bend,driving,departure);
  g.save();
  const groundScale=1/(1-departure*.57);
  g.translate(CX,HY);g.scale(groundScale,groundScale);g.translate(-CX,-HY);
  if (name==='behemoth') {
    swampShoulders(bend,false);
    swampAir(false);
    beast();
  }
  roadside(sc,name,bend);
  g.restore();
  if (name==='experiments') {
    // The dirt track and distant power lines sit behind this foreground lamp.
    g.save();panWorld(pan);
    const lampScale=(.86+.14*approach)/(1-departure*.66);
    g.translate(CX,HY);g.scale(lampScale,lampScale);g.translate(-CX,-HY);
    yardLamp();g.restore();
  }
  if (name==='hotpot') fallingSnow();
  if (name==='park') {
    g.save();
    panWorld(pan);
    forestTrunk(98,476,534,63,'#0b1b24',25);
    forestTrunk(1210,470,518,78,'#0b1b24',63);
    g.restore();
  }
  if (name==='behemoth') {
    g.save();g.translate(CX,HY);g.scale(.72+.28*approach+departure*1.65,.72+.28*approach+departure*1.65);g.translate(-CX,-HY);
    swampShoulders(bend,true);
    g.save();
    panWorld(pan);
    swampForeground();
    abandonedWeapons();
    g.restore();
    swampBirds();
    g.restore();
    swampAir(true);
  }
}

function behemothDeparture(progress,direction,headroom,light,palette) {
  const movement=smooth(clamp(progress/.9));
  const bend=(direction||-1)*140*Math.sin(Math.PI*movement);
  // Near trunks and discarded weapons pass the windows faster than the far ridge.
  drawScene('behemoth',headroom,{driving:true,bend,pan:(direction||-1)*70*movement,departure:movement});
  if(progress>.46){
    const approach=clamp((progress-.46)/.54);
    const size=.25+529.75*approach**3;
    tunnelEntrance(roadCenter(size/244,bend),size,SC.behemoth,light,headroom,palette);
  }
}

function yardDeparture(progress,direction,headroom,light,palette){
  const movement=smooth(clamp(progress/.92));
  const turn=smooth(clamp((progress-.13)/.7));
  const bend=(direction||-1)*175*Math.sin(Math.PI*turn);
  drawScene('experiments',headroom,{driving:true,bend,pan:(direction||-1)*90*turn,departure:movement});
  if(progress>.56){
    const approach=clamp((progress-.56)/.44),size=.25+529.75*approach**3;
    tunnelEntrance(roadCenter(size/244,bend),size,SC.experiments,light,headroom,palette);
  }
}

function tunnelArch(x,size,frame=null) {
  if(frame){
    const y=frame.hy,left=frame.left*size,right=frame.right*size,spring=y-1.2*size;
    g.beginPath();g.moveTo(x-left,y+size);g.lineTo(x-left,spring);
    g.bezierCurveTo(x-left,spring-1.1*size,x-left*.38,y-2.7*size,x,y-2.7*size);
    g.bezierCurveTo(x+right*.38,y-2.7*size,x+right,spring-1.1*size,x+right,spring);
    g.lineTo(x+right,y+size);return;
  }
  const width=3*size, spring=HY-1.2*size, base=HY+size;
  g.beginPath();
  g.moveTo(x-width,base);
  g.lineTo(x-width,spring);
  g.ellipse(x,spring,width,1.5*size,0,Math.PI,2*Math.PI);
  g.lineTo(x+width,base);
}

function tunnelLight(from,to,weight) {
  const oldColor=parseInt(from.slice(1),16), newColor=parseInt(to.slice(1),16);
  const channels=[16,8,0].map(shift=>{
    const a=(oldColor>>shift)&255, b=(newColor>>shift)&255;
    return Math.round(a+(b-a)*weight);
  });
  return 'rgb('+channels.join(',')+')';
}

const TUNNEL_TINTS={
 park:{wall:'#18282d',floor:'#2c3a3b',edge:'#56635b',haze:'#516158'},
 hotpot:{wall:'#162b3d',floor:'#1b3548',edge:'#81accd',haze:'#477395'},
 nothing:{wall:'#392d39',floor:'#61515b',edge:'#b59a96',haze:'#bd9d92'},
 behemoth:{wall:'#272d24',floor:'#454936',edge:'#8b8966',haze:'#8b8b65'},
 experiments:{wall:'#142d35',floor:'#28444b',edge:'#6eaaa8',haze:'#629e9c'},
 sky:{wall:'#38414b',floor:'#6a6260',edge:'#d0ac8a',haze:'#e8bd91'}
};
function passagePalette(from,to,amount=0){
 const a=TUNNEL_TINTS[from],b=TUNNEL_TINTS[to];
 return Object.fromEntries(Object.keys(a).map(key=>[key,tunnelLight(a[key],b[key],amount)]));
}
function tunnelInterior(x,light,headroom,palette=passagePalette(W.name,W.name),frame=null) {
  const horizon=frame?.hy??HY,left=frame?.left??3,right=frame?.right??3;
  R(0,-headroom,WIDTH,HEIGHT+headroom,palette.wall);
  g.save();g.globalAlpha=.24;glow(x,horizon-12,388,palette.haze);g.restore();
  const floor=g.createLinearGradient(0,horizon,0,HEIGHT);
  floor.addColorStop(0,palette.wall);
  floor.addColorStop(1,palette.floor);
  P([[x-5,horizon],[x+5,horizon],[x+right*(HEIGHT-horizon),HEIGHT],[x-left*(HEIGHT-horizon),HEIGHT]],floor);
  L([[x-7,horizon],[x-left*(HEIGHT-horizon),HEIGHT]],palette.edge,2);
  L([[x+7,horizon],[x+right*(HEIGHT-horizon),HEIGHT]],palette.edge,2);

  g.save();
  for (let i=11; i>=0; i--) {
    const z=7*(i+1)-W.dist%7;
    const size=150/z;
    if (size>540) continue;
    g.globalAlpha=.79*clamp(1-z/77);
    tunnelArch(x,size,frame);
    g.strokeStyle=light;
    g.lineWidth=clamp(size*.048,.8,10);
    g.stroke();
    R(x-.37*size,horizon-2.75*size,.74*size,Math.max(1,.09*size),light);
  }
  for (let i=12; i>=0; i--) {
    const z=6*(i+1)-W.dist%6;
    const near=150/Math.max(.27,z), far=150/(z+2.4);
    g.globalAlpha=.48*clamp(1-z/78);
    for (const side of [-1,1]) {
      const slope=side<0?left:right;
      P([[x+side*slope*far-.04*far,horizon+far],[x+side*slope*far+.04*far,horizon+far],
          [x+side*slope*near+.04*near,horizon+near],[x+side*slope*near-.04*near,horizon+near]],palette.edge);
    }
  }
  g.restore();
}

function tunnelEntrance(x,size,sc,light,headroom,palette,frame=null) {
  const horizon=frame?.hy??HY,base=horizon+size;
  const rock=g.createLinearGradient(0,horizon-4.3*size,0,base);
  rock.addColorStop(0,sc.mid);
  rock.addColorStop(1,sc.ink);
  if(frame){
    P([[x-6*size,base],[x-6*size,base-4.3*size],[x+6*size,base-4.3*size],[x+6*size,base]],sc.ink);
    L([[x-6*size,base-4.3*size],[x+6*size,base-4.3*size]],sc.edge,Math.max(1,.07*size));
  }else P([[x-12*size,base],[x-9*size,base-2.7*size],[x-6.4*size,base-3.5*size],
    [x-4.8*size,base-4.6*size],[x-2.2*size,base-4.85*size],
    [x+.9*size,base-4.57*size],[x+3.5*size,base-4.8*size],
    [x+6.6*size,base-3.7*size],[x+8.7*size,base-2.45*size],[x+12*size,base]],rock);
  tunnelArch(x,size*1.095,frame);
  g.strokeStyle=sc.edge+'87';
  g.lineWidth=Math.max(1,.12*size);
  g.stroke();
  g.save();
  tunnelArch(x,size,frame);
  g.clip();
  tunnelInterior(x,light,headroom,palette,frame);
  g.restore();
}

function renderTravel(headroom) {
  const {to,direction}=W.travel;
  const progress=W.progress;
  const from=SC[W.name], next=SC[to];
  if (progress<EXIT_END) {
    const blend=smooth(clamp((progress-TUNNEL_START)/(EXIT_START-TUNNEL_START)));
    const light=tunnelLight(from.glow,next.glow,blend);
    const palette=passagePalette(W.name,to,blend);
    if (progress<TUNNEL_START) {
      if(W.name==='hotpot'){
        hotpotDeparture(progress/TUNNEL_START,direction,headroom,light,palette);
        return;
      }
      if(W.name==='nothing'){
        neighborhoodDeparture(progress/TUNNEL_START,direction,headroom,light,palette);
        return;
      }
      if(W.name==='behemoth'){
        behemothDeparture(progress/TUNNEL_START,direction,headroom,light,palette);
        return;
      }
      if(W.name==='experiments'){
        yardDeparture(progress/TUNNEL_START,direction,headroom,light,palette);
        return;
      }
      const turn=clamp((progress-TURN_START)/(TURN_END-TURN_START));
      const bend=direction*208*Math.sin(Math.PI*turn);
      const pan=direction*112*smooth(turn);
      drawScene(W.name,headroom,{bend,pan,driving:true});
      if (progress>=APPROACH_START) {
        const approach=(progress-APPROACH_START)/(TUNNEL_START-APPROACH_START);
        const size=.25+529.75*approach**3;
        tunnelEntrance(roadCenter(size/244,bend),size,from,light,headroom,palette);
      }
      return;
    }
    tunnelInterior(CX,light,headroom,palette);
    if (progress>=EXIT_START) {
      const approach=(progress-EXIT_START)/(EXIT_END-EXIT_START);
      const size=.25+529.75*approach**2.65;
      g.save();
      tunnelArch(CX,size);
      g.clip();
      renderArrival(to,progress,headroom);
      g.restore();
    }
    return;
  }
  renderArrival(to,progress,headroom);
}

function renderArrival(name,progress,headroom){
  // The same approach continues behind the opening and after clearing the tunnel.
  // Its final frame is exactly the parked composition, so no arrival cut is needed.
  const q=smooth(clamp((progress-EXIT_START)/(1-EXIT_START)));
  if(name==='hotpot'){hotpotStreet(headroom);return;}
  if(name==='nothing'){drawScene(name,headroom,{driving:true});return;}
  drawScene(name,headroom,{driving:true,bend:-65*Math.sin(Math.PI*q),approach:q});
}

function reveal() {
  const encounter=W.encounter;
  if (!encounter || encounter.revealed) return;
  encounter.elapsed=ENCOUNTER_SECONDS;
  encounter.revealed=true;
  window.dispatchEvent(new CustomEvent('behemoth-revealed',{detail:{...FOOTPRINT}}));
}

function advance(dt,now) {
  W.t+=dt;
  const travel=W.travel;
  if (travel) {
    const elapsed=now-travel.start;
    const settle=['nothing','hotpot'].includes(travel.to)?Math.min(600,travel.duration*(1-EXIT_END)):travel.duration*(1-EXIT_END);
    const approachAt=travel.duration-settle;
    W.progress=elapsed<approachAt
      ? EXIT_END*clamp(elapsed/approachAt)
      : EXIT_END+(1-EXIT_END)*clamp((elapsed-approachAt)/settle);
    const acceleration=smooth(clamp(W.progress/TURN_START));
    const braking=smooth(clamp((1-W.progress)/(1-EXIT_END)));
    W.speed=CRUISE*acceleration*braking;
    W.dist+=W.speed*dt;
    if (W.progress>=1) finishTravel();
  } else if (flight) {
    const takeoff=(now-flight.start)/flight.duration;
    const acceleration=smooth(clamp(takeoff/.15));
    const lift=smooth(clamp((takeoff-CLIMB_START)/.24));
    W.speed=CRUISE*acceleration*(1-lift);
    W.dist+=W.speed*dt;
  }
  if (W.encounter && !W.encounter.revealed) {
    const previous=W.encounter.elapsed;
    W.encounter.elapsed+=dt;
    const elapsed=W.encounter.elapsed;
    if(previous<OFFSCREEN_STOMP&&elapsed>=OFFSCREEN_STOMP)window.dispatchEvent(new CustomEvent('behemoth-offscreen-stomp'));
    if(previous<BIRD_TAKEOFF&&elapsed>=BIRD_TAKEOFF)window.dispatchEvent(new CustomEvent('behemoth-birds-fly'));
    if(previous<BEAST_START&&elapsed>=BEAST_START)window.dispatchEvent(new CustomEvent('behemoth-intro'));
    for(let index=0;index<STEP_COUNT;index++){
      const footfallTime=FIRST_FOOTFALL+index*STEP_SECONDS;
      if(previous<footfallTime&&elapsed>=footfallTime)window.dispatchEvent(new CustomEvent('behemoth-footfall',{detail:{index}}));
    }
    if (W.encounter.elapsed>=ENCOUNTER_SECONDS) reveal();
  }
}

function fitCanvas(canvas) {
  const bounds=canvas.getBoundingClientRect();
  if (!bounds.width || !bounds.height) return false;
  const dpr=Math.min(window.devicePixelRatio || 1,3);
  const width=Math.max(1,Math.round(bounds.width*dpr));
  const height=Math.max(1,Math.round(bounds.height*dpr));
  if (canvas.width!==width || canvas.height!==height) {
    canvas.width=width;
    canvas.height=height;
  }
  return bounds;
}

function positionWorldView(lift=0) {
  const scale=Math.max(cv.width/WIDTH,cv.height/HEIGHT);
  const x=(cv.width-WIDTH*scale)/2;
  const y=clamp(cv.height*.43-HY*scale,cv.height-HEIGHT*scale,0);
  worldView={scale,x,y,lift:cv.height*lift};
}

function applyWorldView() {
  const {scale,x,y,lift}=worldView;
  g.setTransform(scale,0,0,scale,x,y+lift);
}

function renderWorld(headroom=0) {
  applyWorldView();
  if (W.travel) {
    renderTravel(headroom);
    return;
  }
  if (!paused && W.encounter && !W.encounter.revealed) {
    const t=W.encounter.elapsed;
    let shakeX=0, shakeY=0;
    const rumbleAge=t-1.05, rumbleSeconds=1.2;
    if (rumbleAge>=0 && rumbleAge<rumbleSeconds) {
      const strength=Math.sin(Math.PI*rumbleAge/rumbleSeconds)**2;
      shakeX=Math.sin(rumbleAge*29)*strength*1.45;
      shakeY=Math.sin(rumbleAge*41)*strength*2.9;
    }
    const sinceFirst=t-FIRST_FOOTFALL;
    const index=Math.floor(sinceFirst/STEP_SECONDS);
    const impactAge=sinceFirst-index*STEP_SECONDS;
    const shakeSeconds=.52;
    if (index>=0 && index<STEP_COUNT && impactAge>=0 && impactAge<shakeSeconds) {
      const strength=(1-impactAge/shakeSeconds)**2*(index%2===0?.72:1);
      shakeX=Math.sin(impactAge*56)*strength*2.75;
      shakeY=Math.cos(impactAge*70)*strength*5.2;
    }
    if (shakeX || shakeY) {
      R(-12,-headroom-12,WIDTH+24,HEIGHT+headroom+24,SC[W.name].sky[0]);
      g.translate(shakeX,shakeY);
    }
  }
  drawScene(W.name,headroom);
}

const CLOUD_EDGE = new Path2D('M0 67H55L84 48h38l36-29h88l24 25h27l23 28v30H0Z');

const DAWN_BANDS = [
  [0x223945,0x2c4352],
  [0x394d5b,0x526272],
  [0x566671,0x878080],
  [0x777371,0xbc9b89]
];

function dawnColor([dark,light],sunrise) {
  let rgb=0;
  for (const shift of [0,8,16]) {
    const from=(dark>>shift)&255;
    const to=(light>>shift)&255;
    rgb|=Math.round(from+(to-from)*sunrise)<<shift;
  }
  return '#'+rgb.toString(16).padStart(6,'0');
}

function paintDawn(width, height, headroom, sunrise) {
  R(0,-headroom,width,height+headroom, dawnColor(DAWN_BANDS[0],sunrise));
  for (let i=1; i<DAWN_BANDS.length; i++) {
    const y=height*(.196+i*.14);
    R(0,y,width,height-y,dawnColor(DAWN_BANDS[i],sunrise));
  }
}

// The near road stays centered; the distant bend gently opens as we climb.
function skyRoadPoint(t,horizon=238,ascent=0) {
  const depth=clamp(t),crest=570+15*ascent;
  const x=crest*(1-depth)+CX*depth+(175-35*ascent)*Math.sin(Math.PI*depth)**1.45;
  return {x,y:horizon+(570-horizon)*t,w:3+680*t**1.85};
}

function renderSkyRoad(sunrise,progress=FLIGHT_EXIT_END) {
  g.save();applyWorldView();
  const ascent=smooth(clamp((progress-FLIGHT_EXIT_END)/(CLIMB_START-FLIGHT_EXIT_END)));
  const horizon=250-22*ascent;
  const color=(dark,light)=>dawnColor([dark,light],sunrise);
  paintDawn(WIDTH,HY+4,HEIGHT,sunrise);
  // Broad sky shapes, without bloom or clouds made of overlapping circles.
  P([[0,76],[175,101],[266,100],[412,134],[119,126],[0,109]],color(0x46515e,0xa49096));
  P([[834,132],[1016,109],[1151,110],[1280,91],[1280,147],[1051,157],[1110,143]],color(0x485562,0xae9599));
  C(570,292-91*sunrise,53,color(0xad8672,0xf2be88));
  // Distant peaks emerge above the cloud sea, kept below the uphill destination.
  P([[676,355],[806,317],[899,272],[940,303],[1058,243],[1148,290],[1211,265],[1280,303],[1280,HEIGHT],[676,HEIGHT]],color(0x364c5d,0x797c91));
  P([[1014,280],[1058,243],[1094,263],[1071,257],[1040,278]],color(0x66707c,0xe3aa87));
  P([[865,299],[899,272],[916,284],[901,280]],color(0x566777,0xc49a89));
  // Three opaque, interlocking flat cloud banks fill the valley behind the road.
  P([[654,367],[777,341],[842,346],[904,326],[981,337],[1051,317],[1126,329],[1202,310],[1280,320],[1280,HEIGHT],[654,HEIGHT]],color(0x65717d,0xc6aaa8));
  P([[688,420],[799,386],[895,400],[979,358],[1081,373],[1170,340],[1280,346],[1280,HEIGHT],[688,HEIGHT]],color(0x87918e,0xe0bda7));
  P([[743,493],[857,459],[956,466],[1053,415],[1162,430],[1280,386],[1280,HEIGHT],[743,HEIGHT]],color(0x536b77,0xaa9aab));
  // The road rests on a continuous mountain shoulder, never a floating bridge.
  P([[0,166],[126,202],[263,188],[443,horizon-12],[570,horizon-5],
    [714,horizon+34],[831,350],[974,492],[1187,HEIGHT],[0,HEIGHT]],color(0x213a47,0x324b58));
  P([[0,166],[126,202],[263,188],[443,horizon-12],[570,horizon-5],
    [523,horizon+9],[306,220],[141,232],[0,211]],color(0x485360,0x77817f));
  // A thin sunrise-lit ridge leads the eye to the crest.
  P([[284,205],[443,horizon-12],[570,horizon-5],[650,horizon+14],
    [580,horizon+2],[442,horizon-6]],color(0x727267,0xe9b58b));
  const left=[],right=[],outer=[];
  for(let i=0;i<=96;i++){
    const t=i/96*1.6,{x,y,w}=skyRoadPoint(t,horizon,ascent);
    left.push([x-w,y]);right.push([x+w,y]);outer.push([x+w+4+14*t,y+3+18*t]);
  }
  P([...left,...outer.slice().reverse()],color(0x4c6266,0x858e86));
  P([...left,...right.slice().reverse()],color(0x294553,0x405e6b));
  L(left,color(0x5b6d70,0x939b8d),2);
  L(right,color(0x7a8986,0xc1b79c),2);
  // Foreground cliff is clipped to the left shoulder so it cannot cover the road.
  g.save();
  path([[-600,-300],...left,[left.at(-1)[0],HEIGHT+300],[-600,HEIGHT+300]]);g.closePath();g.clip();
  P([[-100,202],[37,235],[171,267],[306,355],[365,473],[486,HEIGHT],[-100,HEIGHT]],color(0x292e42,0x4c4b61));
  P([[-100,202],[37,235],[171,267],[143,309],[43,282],[-100,263]],color(0x424253,0x656176));
  P([[143,309],[171,267],[306,355],[365,473],[279,440],[223,353]],color(0x343849,0x56566c));
  // Small shoulder facets travel outward and down, leaving the camera steady.
  for(let i=0;i<10;i++){
    const z=.9+((i*.77-W.dist*.013)%7.7+7.7)%7.7;
    const t=.9/z,{x,y,w}=skyRoadPoint(t,horizon,ascent),size=4+25*t*t;
    const px=x-w-12-55*t;
    P([[px-size,y],[px-size*.6,y-size*.55],[px+size*.5,y-size*.36],[px+size,y+size*.15]],color(0x536065,0x747b80));
  }
  g.restore();
  // Valley guardrail follows the fixed curve. Its posts move in perspective.
  const railTop=[],railBottom=[];
  for(let i=0;i<=96;i++){
    const t=i/96*1.6,{x,y,w}=skyRoadPoint(t,horizon,ascent);
    railTop.push([x+w+3+9*t,y-40*t]);railBottom.push([x+w+3+9*t,y-34*t]);
  }
  const posts=[];
  for(let i=0;i<19;i++){
    const z=.9+((i*.42-W.dist*.013)%7.98+7.98)%7.98;
    posts.push(.9/z);
  }
  for(const t of posts.sort((a,b)=>a-b)){
    const {x,y,w}=skyRoadPoint(t,horizon,ascent),px=x+w+3+9*t,pw=.5+3*t;
    P([[px-pw,y],[px-pw,y-40*t],[px+pw,y-40*t],[px+pw,y]],color(0x46515f,0x737b88));
  }
  P([...railTop,...railBottom.reverse()],color(0x778682,0xbbb6a2));
  g.restore();
}

function useSkyView() {
  const scale=cv.height/HEIGHT;
  g.setTransform(scale,0,0,scale,0,0);
  return cv.width/scale;
}

function paintCloud(x,y,width,height,opacity,mirror=false,color='#f2dfd5') {
  g.save();
  g.translate(mirror?x+width:x,y);
  g.scale((mirror?-1:1)*width/320,height/112);
  g.globalAlpha=opacity;
  // One opaque color per silhouette, matching the landscape's flat shapes.
  g.fillStyle=color;
  g.fill(CLOUD_EDGE);
  g.restore();
}

function renderHighSky(opacity=1) {
  g.save();
  const width=useSkyView();
  g.globalAlpha=opacity;
  paintDawn(width,HEIGHT,0,1);
  C(width*.5,HEIGHT*.589,74,'#e2ba8e');

  for (let i=0; i<10; i++) {
    const nearby=i>=5;
    const size=nearby?435+H(i+35)*310:180+H(i+35)*195;
    const span=width+size+32;
    const x=((i%5)*span/5+H(i+4)*52+W.t*(nearby?9:4))%span-size;
    const y=nearby?463+H(i+16)*126:205+H(i+20)*176;
    paintCloud(x,y,size,nearby?size*.19:size*.14,opacity,i%2===0,nearby?'#9d9f9b':'#627482');
  }
  g.restore();
}

function renderFlightEntrance(progress) {
  const lastScene=SC[W.name];
  const blend=smooth(clamp((progress-FLIGHT_TUNNEL_START)/(FLIGHT_EXIT_START-FLIGHT_TUNNEL_START)));
  const light=tunnelLight(lastScene.glow,'#f6cfaa',blend);
  const palette=passagePalette(W.name,'sky',blend);
  applyWorldView();
  if (progress<FLIGHT_TUNNEL_START) {
    if(W.name==='hotpot'){
      hotpotDeparture(progress/FLIGHT_TUNNEL_START,-1,0,light,palette);
      return;
    }
    if(W.name==='nothing'){
      neighborhoodDeparture(progress/FLIGHT_TUNNEL_START,-1,0,light,palette);
      return;
    }
    if(W.name==='behemoth'){
      behemothDeparture(progress/FLIGHT_TUNNEL_START,-1,0,light,palette);
      return;
    }
    if(W.name==='experiments'){
      yardDeparture(progress/FLIGHT_TUNNEL_START,-1,0,light,palette);
      return;
    }
    const turn=smooth(clamp(progress/FLIGHT_TUNNEL_START));
    const bend=-150*Math.sin(Math.PI*turn);
    drawScene(W.name,0,{driving:true,bend,pan:-70*turn});
    if (progress>=FLIGHT_PORTAL_START) {
      const approach=(progress-FLIGHT_PORTAL_START)/(FLIGHT_TUNNEL_START-FLIGHT_PORTAL_START);
      const size=.25+529.75*approach**3;
      tunnelEntrance(roadCenter(size/244,bend),size,lastScene,light,0,palette);
    }
    return;
  }
  tunnelInterior(CX,light,0,palette);
  if (progress>=FLIGHT_EXIT_START) {
    const approach=(progress-FLIGHT_EXIT_START)/(FLIGHT_EXIT_END-FLIGHT_EXIT_START);
    g.save();
    tunnelArch(CX,.25+529.75*approach**2.65);
    g.clip();
    renderSkyRoad(0);
    g.restore();
  }
}

function renderFlight(progress) {
  const sunrise=smooth(clamp((progress-SUNRISE_START)/(SUNRISE_END-SUNRISE_START)));
  const climb=clamp((progress-CLIMB_START)/(1-CLIMB_START));
  const highSky=smooth(clamp((climb-.31)/.58));
  positionWorldView(smooth(climb)*.94);
  if (progress<FLIGHT_EXIT_END) renderFlightEntrance(progress);
  else if (highSky<1) renderSkyRoad(sunrise,progress);
  if (highSky>0) renderHighSky(highSky);

  if (climb>0) {
    g.save();
    const width=useSkyView();
    for (let i=0; i<5; i++) {
      const pass=clamp((climb-i*.07)/.65);
      const opacity=smooth(clamp(pass*5))*smooth(clamp((1-pass)*3));
      if (!opacity) continue;
      const size=375+H(i+22)*265+pass*210;
      const spread=width*(.65+.22*pass);
      const x=width*.5+(i/4-.5)*spread-size/2;
      const y=-175+pass*(930+H(i+14)*180);
      paintCloud(x,y,size,size*.34,opacity,i%2===0);
    }
    g.restore();
  }
}

function finishTravel() {
  if (!W.travel) return;
  W.encounter=W.travel.to==='behemoth'?{elapsed:0,revealed:false}:null;
  if(W.encounter)window.dispatchEvent(new CustomEvent('behemoth-encounter-start'));
  W.name=W.travel.to;
  W.travel=null;
  W.progress=1;
  W.speed=0;
}

function setSky(value) {
  if (flight) W.speed=0;
  flight=null;
  sky=value;
}

function setScene(name) {
  W.name=normalize(name);
  W.travel=null;
  W.encounter=null;
  W.speed=0;
  W.progress=0;
  setSky(false);
}

function frame(now) {
  const dt=last===null?0:Math.min(.064,(now-last)/1000);
  last=now;
  if (active && fitCanvas(cv)) {
    if (!paused) advance(dt,now);
    g=context;
    if (flight) {
      const flightProgress=clamp((now-flight.start)/flight.duration);
      const ascendCueAt = flight.duration > 0 ? Math.max(0, CLIMB_START - 1000 / flight.duration) : CLIMB_START;
      if (!flight.ascendPlayed && flightProgress>=ascendCueAt) {
        flight.ascendPlayed=true;
        window.dispatchEvent(new CustomEvent('sky-car-ascend'));
      }
      if (now-flight.start>=flight.duration) setSky(true);
    }
    if (sky) renderHighSky();
    else if (flight) {
      renderFlight(clamp((now-flight.start)/flight.duration));
    } else {
      positionWorldView();
      renderWorld();
    }
    if (carCanvas) {
      const bounds=fitCanvas(carCanvas);
      if (bounds) {
        g=carContext;
        g.setTransform(1,0,0,1,0,0);
        g.clearRect(0,0,carCanvas.width,carCanvas.height);
        g.setTransform(carCanvas.width/bounds.width,0,0,carCanvas.height/bounds.height,0,0);
        renderCar(bounds.width,bounds.height);
        g=context;
      }
    }
  }
  requestAnimationFrame(frame);
}

function renderCar(width,height) {
  const top=height*.8;
  const dashHeight=height-top;
  const lip=Math.min(9,dashHeight*.075);
  const dashboard=g.createLinearGradient(0,top,0,height);
  dashboard.addColorStop(0,'#201b22');
  dashboard.addColorStop(.25,'#17151c');
  dashboard.addColorStop(1,'#100f16');
  P([[0,top+lip],[width*.12,top],[width*.88,top],[width,top+lip],
    [width,height],[0,height]],dashboard);
  L([[0,top+lip],[width*.12,top],[width*.88,top],[width,top+lip]],'#703e3a',1.6);
  L([[0,top+lip+5],[width,height*.8+lip+5]],'#61505540',1);
}

window.portfolioScene={
  scene:setScene,
  reset(){
    S.items.clear();
    W.t=0;
    W.dist=0;
    setScene('park');
  },
  stop(){
    W.travel=null;
    W.speed=0;
  },
  motion(value){
    paused=!value;
    if (paused) {
      finishTravel();
      reveal();
      if (flight) setSky(true);
    }
  },
  active(value){active=value},
  sky:setSky,
  fly(duration=6500){
    if (paused || duration<=0) {
      setSky(true);
      return;
    }
    sky=false;
    flight={start:performance.now(),duration,ascendPlayed:false};
  },
  depart(){
    W.travel=null;
    W.encounter=null;
    W.speed=0;
    W.progress=0;
    setSky(false);
  },
  travel(name,duration=5600,direction='straight'){
    finishTravel();
    W.speed=0;
    W.progress=0;
    setSky(false);
    const to=normalize(name);
    if(to==='behemoth')window.dispatchEvent(new CustomEvent('behemoth-approach-start'));
    if (paused || duration<=0) {
      W.name=to;
      W.progress=1;
    } else {
      const heading=direction==='left'?-1:direction==='right'?1:0;
      W.travel={to,duration,direction:heading,start:performance.now()};
    }
  },
  arrive(name){
    const encounter=W.name===normalize(name)?W.encounter:null;
    setScene(name);
    W.progress=1;
    if (W.name==='behemoth') {
      W.encounter=encounter || {elapsed:0,revealed:false};
      if (paused) reveal();
    }
  },
  getMotionState(){
    const elapsed=W.encounter?.elapsed;
    return {speed:W.speed,progress:W.progress,name:W.name,to:W.travel?.to,
      flightProgress:flight?clamp((performance.now()-flight.start)/flight.duration):null,
      birds:elapsed===undefined?(W.travel?.to==='behemoth'?'grounded':'absent'):elapsed<BIRD_TAKEOFF?'grounded':elapsed<BIRD_TAKEOFF+2?'flying':'gone'};
  },
  getFootprintAnchor(){return {...FOOTPRINT}},
  isFootprintVisible(){return Boolean(W.encounter?.revealed)},
  collect(id){S.items.add(id)}
};
requestAnimationFrame(frame);
})();
