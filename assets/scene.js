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
const TURN_START = .14;
const TURN_END = .45;
const APPROACH_START = .29;
const TUNNEL_START = .49;
const EXIT_START = .68;
const EXIT_END = .83;
const FLIGHT_PORTAL_START = .025;
const FLIGHT_TUNNEL_START = .115;
const FLIGHT_EXIT_START = .15;
const FLIGHT_EXIT_END = .23;
const SUNRISE_START = .25;
const SUNRISE_END = .46;
const CLIMB_START = .68;
const BIRD_TAKEOFF = 1.35;
const BEAST_START = BIRD_TAKEOFF + .54;
const FIRST_FOOTFALL = 3.08;
const STEP_SECONDS = .98*3;
const STEP_COUNT = 4;
const ENCOUNTER_SECONDS = FIRST_FOOTFALL + STEP_SECONDS*(STEP_COUNT+.9);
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
    sky:['#292b4c','#493e6b','#d18ba3'], far:'#695b83', mid:'#514665', ground:'#3b384e',
    asphalt:'#373449', edge:'#9b889d', ink:'#2c293c', glow:'#f4bd85'
  },
  hotpot: {
    sky:['#131d2e','#22334a','#455d6b'], far:'#324459', mid:'#263546', ground:'#202936',
    asphalt:'#202735', edge:'#8295a1', ink:'#172330', glow:'#ffbc73'
  },
  nothing: {
    sky:['#eee6df','#f8f1ed','#fffaf5'], far:'#dfc9d0', mid:'#ccadb8', ground:'#eee2e3',
    asphalt:'#e3d6d9', edge:'#b78297', ink:'#ad778c', glow:'#fffaf5'
  },
  behemoth: {
    sky:['#675047','#a47142','#e6a55a'], far:'#af8050', mid:'#675b41', ground:'#484638',
    asphalt:'#514233', edge:'#a78b63', ink:'#40392e', glow:'#ffcc84'
  },
  experiments: {
    sky:['#101f29','#162f37','#45606a'], far:'#304852', mid:'#233941', ground:'#1b2e33',
    asphalt:'#1e2e34', edge:'#6d8d8c', ink:'#14252b', glow:'#86c7bf'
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
  const colors=g.createLinearGradient(0,0,0,HY);
  colors.addColorStop(0,sc.sky[0]);
  colors.addColorStop(.58,sc.sky[1]);
  colors.addColorStop(1,sc.sky[2]);
  R(0,-headroom,WIDTH,HY+4+headroom,colors);

  if (name==='park' || name==='hotpot') {
    for (let i=0; i<70; i++) {
      const opacity=.1+H(i+9)*.38;
      C(H(i)*WIDTH,H(i+119)*195,.5+H(i+29)*1.1,'rgba(255,233,220,'+opacity+')');
    }
    const moonX=name==='park'?990:846;
    const moonY=name==='park'?130:117;
    glow(moonX,moonY,92,name==='park'?'#f6a48042':'#a9d0d82b');
    C(moonX,moonY,name==='park'?30:21,name==='park'?'#ffcfad':'#c5d5d7');
  }
  if (name==='nothing') {
    C(1035,135,57,'#ffbdc5');
    for (let i=0; i<8; i++) {
      const x=180+H(i+39)*920, y=65+H(i+51)*147;
      L([[x,y],[x+5,y],[x+11,y-6],[x+22,y-6],[x+27,y]],'#ffd7e192',1.4);
    }
  }
  if (name==='experiments') {
    glow(998,195,191,'#719d9f4f');
  }
  if (name==='behemoth') {
    glow(694,166,265,'#ffc37091');
    glow(694,166,116,'#ffda955e');
  }
  if (name==='park' || name==='experiments') {
    for (let i=0; i<12; i++) {
      const x=H(i+86)*WIDTH, y=100+H(i+120)*174;
      E(x,y,40+H(i+72)*164,2+H(i+45)*7,name==='park'?'#eeb5ce19':'#83b7bc17',-.02);
    }
  }
}

function apartment(x,y,w,h,seed,distant=false) {
  const brick=distant?'#2e4055':'#493842';
  R(x,y-h,w,h,brick);
  P([[x+w,y-h],[x+w+15,y-h+8],[x+w+15,y],[x+w,y]],distant?'#29374a':'#2e2837');
  R(x-3,y-h-3,w+6,4,distant?'#455362':'#77515a');
  const columns=Math.max(2, Math.round(w/23));
  const rows=Math.max(1, Math.floor(h/24));
  const step=w/(columns+1);
  for (let row=0; row<rows; row++) {
    for (let col=0; col<columns; col++) {
      const wx=x+(col+1)*step-5, wy=y-h+12+row*24;
      const lit=H(seed+row*11+col)>(distant?.78:.42);
      const color=lit?(H(seed+row+col)>.42?'#ffd094':'#df935f'):'#22303e';
      if (lit && !distant) glow(wx+5,wy+7,19,'#ff962b47');
      R(wx-2,wy-2,14,17,'#252736');
      R(wx,wy,10,12,color);
      if (!distant && lit) L([[wx+5,wy],[wx+5,wy+12]],'#9c5c40',1);
    }
  }
  if (!distant) {
    for (let i=1; i<h/9; i++) {
      const ty=y-i*9;
      const xx=x+(i%2?3:10);
      L([[x+2,ty],[x+w-1,ty]],'#93626646',.7);
      L([[xx,ty],[xx,ty-8]],'#93626646',.7);
      L([[x+w-11,ty],[x+w-11,ty-8]],'#93626646',.7);
    }
  }
}

function city() {
  for (let i=0; i<25; i++) {
    apartment(i*55-26,HY,30+H(i+77)*33,24+H(i+56)*112,71+i,true);
  }
  apartment(850,356,76,124,63);
  apartment(934,367,108,168,98);
  apartment(1055,370,128,215,76);
  apartment(1164,374,76,144,57);
  apartment(97,347,91,92,55);
  R(910,310,133,55,'#693b36');
  L([[910,311],[1043,311]],'#a16d56',2);
  glow(982,345,79,'#ff993333');
  R(926,326,100,32,'#ffc58a');
  R(926,344,100,14,'#dd9068');
  R(984,326,5,33,'#795449');
  R(916,317,122,6,'#c8745b');
  R(931,353,34,5,'#694642');
  R(995,352,24,6,'#694642');
  C(951,346,6,'#784c44');
  L([[947,339],[946,334],[949,330]],'#fff0b574',1.6);
  L([[953,338],[955,334],[953,330]],'#fff0b574',1.6);
  L([[1000,356],[1003,343],[1011,341],[1014,357]],'#594440',3);
}

function noveltyHouse(x,y,scale,shape) {
  const cream='#fff5e8', pink='#e7a6b7', dark='#ab7188', glass='#f8dbe0';
  E(x+8*scale,y,95*scale,10*scale,'#ad718421');
  g.save();
  g.translate(x,y);
  g.scale(scale,scale);
  if (shape==='candy') {
    R(-64,-80,132,80,dark,20);
    R(-66,-82,126,80,pink,20);
    R(-63,-80,121,77,cream,18);
    for (const side of [-1,1]) {
      P([[side*58,-67],[side*94,-85],[side*90,-57],[side*96,-40],[side*59,-50]],pink);
      L([[side*60,-57],[side*88,-73]],dark,1.7);
      L([[side*60,-55],[side*88,-49]],dark,1.7);
    }
    P([[-57,-76],[-40,-80],[-9,-80],[-40,-44],[-62,-38],[-62,-65]],'#f1bdc8');
    P([[15,-80],[43,-80],[55,-72],[29,-40],[2,-34]],'#f1bdc8');
    L([[-51,-13],[48,-13]],'#e9b4bf',2);
  } else if (shape==='cake') {
    R(-69,-53,146,53,dark,8);
    R(-72,-55,139,53,'#d698a1',8);
    R(-68,-58,131,45,'#ebbdac',12);
    R(-67,-39,130,7,cream,3);
    R(-55,-96,111,42,pink,12);
    E(0,-93,56,11,cream);
    E(0,-54,72,13,'#ffebdf');
    for (const wx of [-49,-24,1,26,51]) E(wx,-51,12,13,cream);
    for (const wx of [-40,-18,5,28]) C(wx,-74,3,'#fff0e3');
    C(9,-111,11,'#c97992');
    L([[9,-119],[13,-128],[22,-130]],dark,2);
  } else {
    E(-46,-85,24,31,pink,-.27);
    E(43,-85,24,31,pink,.27);
    E(-46,-85,13,20,cream,-.27);
    E(43,-85,13,20,cream,.27);
    R(-64,-88,137,88,dark,35);
    R(-69,-91,132,88,pink,35);
    R(-62,-85,117,76,cream,31);
    E(-40,-43,7,4,'#e6a0b3');
    E(39,-43,7,4,'#e6a0b3');
  }
  R(-13,-29,27,28,dark,7);
  R(-10,-26,21,25,'#fde4dc',6);
  C(6,-12,1.55,dark);
  for (const wx of [-34,33]) {
    R(wx-11,-52,22,17,dark,6);
    R(wx-9,-50,18,13,glass,5);
    L([[wx,-49],[wx,-38]],dark,1);
  }
  g.restore();
}

function neighborhood() {
  noveltyHouse(729,349,.56,'toy');
  noveltyHouse(458,372,.93,'candy');
  noveltyHouse(939,390,1.16,'cake');
  for (const [i,color] of ['#d2a1b6','#dac29f','#b3cdbf'].entries()) {
    g.beginPath();g.arc(313,408,36-i*8,Math.PI,Math.PI*2);g.strokeStyle=color;g.lineWidth=6;g.stroke();
  }
  g.save();g.translate(1090,418);g.scale(.67,.67);
  E(0,0,37,19,'#fff6ee');
  P([[17,-6],[28,-46],[43,-56],[54,-40],[47,-15],[28,12]],'#fff6ee');
  P([[39,-53],[48,-81],[50,-46]],'#d9bc8e');
  L([[25,-38],[17,-23],[21,-10]],'#d6a7bd',8);
  L([[-22,10],[-23,38],[-15,38]],'#fff6ee',8);L([[17,11],[24,37],[32,37]],'#fff6ee',8);
  L([[-30,-3],[-49,-19],[-57,-6]],'#d6a7bd',7);C(43,-38,2,'#936f81');g.restore();
}

function deadTree(x,y,height,color,seed) {
  const lean=(H(seed)-.5)*height*.36;
  const a=[x+lean,y-height];
  const b=[x+lean*.63,y-height*.53];
  P([[x-height*.045,y],b,a,[a[0]+height*.016,a[1]+8],[b[0]+height*.032,b[1]],[x+height*.05,y]],color);
  for (let k=0; k<5; k++) {
    const side=k%2?1:-1, by=y-height*(.4+k*.08);
    const bx=x+lean*(.5+k*.08);
    const joint=[bx+side*height*(.12+H(seed+k)*.11),by-height*.15];
    const tip=[joint[0]+side*height*.15,joint[1]-height*(.12-H(seed+k+2)*.08)];
    L([[bx,by],joint,tip],color,1+height*(.015-k*.0015));
    L([joint,[joint[0]+side*height*.044,joint[1]-height*.16]],color,1+height*.008);
  }
  L([[x-height*.15,y],[x,y-height*.035],[x+height*.14,y+2]],color,1+height*.019);
}

function reeds(x,y,h,seed) {
  for (let i=0; i<6; i++) {
    const s=i-2.5;
    L([[x+s*h*.12,y],[x+s*h*.22,y-h*(.65+H(seed+i)*.4)]],i%2?'#667153':'#2c3a2a',1.4);
  }
}

function castleSmoke() {
  for (const [x,y,phase] of [[CX-49,HY-63,.2],[CX+53,HY-62,.65]]) {
    const puffs=[];
    for (let i=0; i<8; i++) puffs.push((i/8+phase+W.t*.14)%1);
    puffs.sort((a,b)=>b-a);
    for (const age of puffs) {
      const radius=9+age*27;
      const drift=age*age*109+Math.sin(age*7+phase)*6;
      g.save();
      g.globalAlpha=.44*(1-age)*smooth(clamp(age*14));
      g.translate(x+drift,y-age*112);
      g.scale(1.25,.77);
      glow(0,0,radius,'#352c27');
      g.restore();
    }
  }
}

function distantCastle() {
  const y=HY-9;
  g.save();
  g.translate(CX+5,y);
  const stone=g.createLinearGradient(0,-117,0,0);
  stone.addColorStop(0,'#5f493d');
  stone.addColorStop(1,'#9a7650');
  const rampart=[[-121,3],[-104,-17],[-93,-48],[-82,-48],[-82,-42],[-69,-42],
    [-69,-48],[-55,-48],[-55,-43],[47,-43],[47,-50],[60,-50],[60,-43],
    [73,-43],[73,-50],[90,-50],[104,-18],[126,3]];
  P(rampart,stone);
  for (const [x,w,h] of [[-82,29,74],[-22,44,111],[62,27,86]]) {
    const top=-h, right=x+w, notch=w/5;
    P([[x+3,1],[x+3,top+13],[x,top+9],[x,top],[x+notch,top],
      [x+notch,top+6],[x+notch*2,top+6],[x+notch*2,top],[x+notch*3,top],
      [x+notch*3,top+6],[x+notch*4,top+6],[x+notch*4,top],[right,top],
      [right,top+9],[right-3,top+13],[right-3,1]],stone);
    R(x+w/2-1.5,top+22,3,12,'#cc945f84',1);
  }
  P([[-14,-111],[-14,-137],[-12,-137],[-12,-135],[8,-130],[-1,-126],[-12,-127],[-12,-111]],'#6c4c3e');
  P([[-13,0],[-13,-26],[-5,-34],[5,-34],[13,-26],[13,0]],'#59473570');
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

function swamp(sc) {
  for (let i=0; i<25; i++) {
    const x=i*54+H(i+24)*22;
    const nearCastle=Math.abs(x-CX)<123;
    deadTree(x,HY+H(i+53)*12,45+H(i+72)*(nearCastle?35:109),i%2?sc.mid:'#956840',i+101);
  }
  for (let i=0; i<68; i++) {
    const x=H(i+170)*WIDTH;
    const y=336+H(i+64)*180;
    if (x<585-y*.45 || x>627+y*.45) {
      E(x,y,14+H(i+93)*105,1+H(i+87)*4,i%2?'#b4a87839':'#303b3054');
    }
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
  deadTree(1011,421,237,'#3f372b',85);
  deadTree(1153,459,305,'#352e28',41);
  deadTree(176,419,221,'#41372b',69);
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
  R(-size*.37,-size*.62,size*.59,size*.43,lit?'#70afa9':'#293f46',size*.065);
  L([[-size*.31,-size*.53],[size*.13,-size*.56]],lit?'#b2dfd6':'#5b7376',1.1);
  if (lit) L([[-size*.24,-size*.37],[-size*.15,-size*.43],[-size*.09,-size*.34],[size*.11,-size*.38]],'#306d70',1.2);
  C(size*.32,-size*.27,size*.03,lit?'#f2b778':'#38505a');
  R(-size*.1,0,size*.22,size*.11,'#34444b');
  g.restore();
}

function scrapYard(sc) {
  for (let i=0; i<32; i++) {
    const x=i*47-31, y=HY+11, h=14+H(i+19)*62;
    P([[x-27,y],[x+3,y-h*.57],[x+15,y-h],[x+32,y-h*.72],[x+63,y]],sc.mid);
  }
  const post='#25373d';
  L([[901,336],[924,175],[975,175],[1007,328]],post,5);
  L([[908,287],[996,287],[922,201],[987,201],[909,284]],post,3);
  L([[922,175],[1110,192],[1049,211],[924,177]],post,4);
  L([[1106,192],[1106,264],[1100,268],[1098,263]],post,2);
  glow(923,175,37,'#a7d6c455');
  C(923,175,2.6,'#a0cfc8');
  P([[780,368],[845,328],[875,319],[893,295],[913,297],[928,271],[955,294],[986,307],[1029,316],[1055,375]],'#28434a');
  P([[1002,389],[1057,354],[1080,331],[1098,330],[1117,301],[1143,303],[1175,335],[1215,328],[1280,374],[1280,403]],'#2e474d');
  P([[0,404],[58,340],[101,352],[131,329],[150,332],[201,305],[219,309],[259,350],[308,388]],'#2a4047');
  for (let i=0; i<25; i++) {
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

function pines(sc) {
  for (let i=0; i<45; i++) {
    const x=i*30+H(i+3)*12, height=28+H(i+38)*66, y=HY+7;
    const shade=i%4===0?sc.ink:sc.mid;
    P([[x-height*.25,y],[x-height*.1,y-height*.46],[x-height*.15,y-height*.42],[x,y-height],[x+height*.16,y-height*.4],[x+height*.1,y-height*.48],[x+height*.25,y]],shade);
  }
}

const roadCenter = (depth,bend) => CX+bend*(1-clamp(depth))**2;
const roadY = depth => HY+244*depth;

function roadway(sc,name,bend,driving) {
  const left=[], right=[];
  const sections=bend===0?1:24;
  for (let i=0; i<=sections; i++) {
    const depth=i/sections;
    const x=roadCenter(depth,bend), y=roadY(depth), width=11+568*depth;
    left.push([x-width,y]);
    right.push([x+width,y]);
  }
  P([...left,...right.slice().reverse()],sc.asphalt);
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

function lamp(x,y,scale,side,sc) {
  const center=x-side*18*scale, top=y-76*scale;
  L([[x,y],[x,top+3*scale],[center,top]],sc.ink,Math.max(1,scale*2.8));
  glow(center,top+2,scale*27,sc.glow+'57');
  R(center-4*scale,top-2*scale,8*scale,4*scale,sc.glow,scale);
}

function roadside(sc,name,bend) {
  if (name==='behemoth') return;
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
      } else if (name==='nothing') {
        L([[x,y],[x,y-23*scale],[x-4*scale,y-29*scale],[x-8*scale,y-23*scale],[x-8*scale,y]],'#f7bbd58c',Math.max(1,scale*1.3));
      } else {
        tire(x,y,Math.max(1,7*scale));
      }
    }
  }
}

function swampAir(near) {
  if (!near) {
    const haze=g.createLinearGradient(0,HY-105,0,HY+60);
    haze.addColorStop(0,'#e4b98300');
    haze.addColorStop(.58,'#e4b98352');
    haze.addColorStop(1,'#e4b98300');
    R(0,HY-105,WIDTH,165,haze);
  }
  for (let i=0; i<5; i++) {
    const x=(H(i+82)*1800+W.t*(8+i*2))%1800-260;
    const y=near?346+i*23:213+i*22;
    const gradient=g.createRadialGradient(0,0,0,0,0,1);
    gradient.addColorStop(0,near?'#c4b68e4c':'#f4c1874c');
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
  if (!encounter || encounter.elapsed>=BIRD_TAKEOFF+2) return;
  const viewWidth=cv.width/worldView.scale;
  const flock=[
    [-.25,72,.92,-1],[-.215,80,1.1,-1],[-.177,60,.85,-1],[-.143,70,1,-1],
    [.077,64,.92,1],[.12,78,1.12,1],[.164,65,1,1],[.208,83,1.04,1]
  ];
  for (let i=0; i<flock.length; i++) {
    const [offset,depth,scale,direction]=flock[i];
    const x=CX+viewWidth*offset, y=HY+depth;
    const age=encounter.elapsed-BIRD_TAKEOFF-H(i+62)*.23;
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

const SOLE = [
  [-107,-12],[-93,-27],[-65,-34],[-18,-38],[24,-36],[68,-27],[89,-15],
  [87,-1],[60,9],[8,15],[-56,9],[-94,-1]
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

function hoofprint(foot,alpha) {
  g.save();
  g.translate(foot.x,foot.y);
  g.scale(foot.scale,foot.scale*.72);
  g.globalAlpha=alpha;
  E(-6,-8,106,23,'#86664d38',.01);
  P(SOLE,'#2a241b');
  L(SOLE.slice(7),'#a27b52',2.7);
  L([[-97,-15],[-65,-28],[-18,-31],[24,-29],[76,-21]],'#1d1d18',3.5);
  L([[-78,-16],[-70,-10],[-66,-4]],'#977553',2.4);
  L([[-47,-22],[-38,-16],[-35,-10]],'#977553',2.4);
  L([[-15,-23],[-7,-17],[-4,-12]],'#977553',2.4);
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
  const hipX=(hip.x-x)/scale;
  const hipY=hip.y-(y-lift);
  const kneeX=hipX*.53-37-lift*.35;
  const kneeY=hipY*.54-6;
  const hockX=hipX*.18+21;
  const hockY=hipY*.23-18;

  g.save();
  g.translate(x,y-lift);
  g.scale(scale,scale*.12+.88);

  const stone=g.createLinearGradient(-110,0,102,0);
  stone.addColorStop(0,near?'#aa7750':'#70543d');
  stone.addColorStop(.42,near?'#70503a':'#594232');
  stone.addColorStop(1,near?'#3c2e26':'#433329');
  P([[hipX-87,hipY-38],[kneeX-62,kneeY-48],[kneeX-64,kneeY+3],
    [hockX-56,hockY+11],[-55,-53],...SOLE.slice(0,3).reverse(),
    ...SOLE.slice(6).reverse(),[70,-39],[hockX+55,hockY+7],[hockX+61,hockY-20],
    [kneeX+62,kneeY+1],[kneeX+68,kneeY-26],[hipX+93,hipY-36]],stone);

  const shade=near?'#462f27':'#493629';
  const edge=near?'#be895b':'#8a644a';
  P([[kneeX-60,kneeY-22],[kneeX-33,kneeY-53],[kneeX+35,kneeY-57],
    [kneeX+70,kneeY-33],[kneeX+62,kneeY+13],[kneeX+13,kneeY+30],
    [kneeX-46,kneeY+14]],shade);
  L([[kneeX-57,kneeY-21],[kneeX-31,kneeY-49],[kneeX+34,kneeY-53],
    [kneeX+57,kneeY-40]],edge,3.8);
  P([[kneeX-42,kneeY+1],[kneeX-12,kneeY-23],[kneeX+40,kneeY-18],
    [kneeX+49,kneeY+2],[kneeX+12,kneeY+14]],near?'#75523c':'#624936');
  L([[hockX-50,hockY-16],[hockX-22,hockY-21],[hockX+22,hockY-23],
    [hockX+53,hockY-18]],shade,12);
  L([[hockX-48,hockY-19],[hockX-20,hockY-24],[hockX+24,hockY-26],
    [hockX+51,hockY-21]],edge,2.8);

  for (let i=0; i<11; i++) {
    const t=i/11;
    const row=(hockY+10)*(1-t)-16*t;
    const bend=hockX*(1-t);
    const width=49+13*t;
    L([[bend-width,row],[bend-width*.41,row-6-H(i+7)*6],[bend+width*.5,row-8],
      [bend+width,row-5]],i%2?edge+'78':shade+'a0',1.6+H(i+51)*2.2);
  }
  L([[-95,-13],[-68,-24],[-38,-29],[-12,-30]],edge,2.4);
  L([[-70,-8],[-64,-1],[-55,2]],shade,2.4);
  L([[-42,-13],[-35,-5],[-24,-2]],shade,2.4);
  g.restore();
}

function giantTorso(x,y,stride) {
  g.save();
  g.translate(x,y);
  g.scale(stride/352,1);
  const hide=g.createLinearGradient(-160,-200,180,80);
  hide.addColorStop(0,'#634737');
  hide.addColorStop(1,'#443228');
  P([[-192,-690],[196,-690],[170,-120],[138,-74],[106,-39],[89,4],
    [47,19],[-8,13],[-52,23],[-112,-12],[-153,-70],[-174,-134]],hide);
  L([[-150,-73],[-102,-54],[-62,-66],[-27,-55],[22,-58],[77,-73],
    [120,-87]],'#aa7a516e',6);
  P([[-88,-55],[-41,-32],[-21,2],[-27,48],[-57,27],[-73,-12]],'#534033');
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
    hoofprint(footfall(index,x,y,stride,scale),clamp((pass-index)*7));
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

function drawScene(name,headroom=0,{bend=0,pan=0,driving=false}={}) {
  const sc=SC[name];
  g.save();
  panWorld(pan);
  drawSky(name,sc,headroom);
  ridge(sc.far,HY,78,1.3);
  if (name==='behemoth') {
    castleSmoke();
    distantCastle();
  }
  ridge(sc.mid,HY,42,4.1);
  R(0,HY,WIDTH,HEIGHT-HY,sc.ground);
  if (name==='hotpot') city();
  if (name==='nothing') neighborhood();
  if (name==='behemoth') swamp(sc);
  if (name==='experiments') scrapYard(sc);
  if (name==='park') pines(sc);
  g.restore();
  roadway(sc,name,bend,driving);
  if (name==='behemoth') {
    swampShoulders(bend,false);
    swampAir(false);
    beast();
  }
  roadside(sc,name,bend);
  if (name==='hotpot') fallingSnow();
  if (name==='behemoth') {
    swampShoulders(bend,true);
    g.save();
    panWorld(pan);
    swampForeground();
    abandonedWeapons();
    g.restore();
    swampBirds();
    swampAir(true);
  }
}

function tunnelArch(x,size) {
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

function tunnelInterior(x,light,headroom) {
  R(0,-headroom,WIDTH,HEIGHT+headroom,'#13131c');
  glow(x,HY-12,388,'#43505d59');
  const floor=g.createLinearGradient(0,HY,0,HEIGHT);
  floor.addColorStop(0,'#151722');
  floor.addColorStop(1,'#22252d');
  P([[x-5,HY],[x+5,HY],[x+3*(HEIGHT-HY),HEIGHT],[x-3*(HEIGHT-HY),HEIGHT]],floor);
  L([[x-7,HY],[x-3*(HEIGHT-HY),HEIGHT]],'#424852',2);
  L([[x+7,HY],[x+3*(HEIGHT-HY),HEIGHT]],'#424852',2);

  g.save();
  for (let i=11; i>=0; i--) {
    const z=7*(i+1)-W.dist%7;
    const size=150/z;
    if (size>540) continue;
    g.globalAlpha=.79*clamp(1-z/77);
    tunnelArch(x,size);
    g.strokeStyle=light;
    g.lineWidth=clamp(size*.048,.8,10);
    g.stroke();
    R(x-.37*size,HY-2.75*size,.74*size,Math.max(1,.09*size),light);
  }
  for (let i=12; i>=0; i--) {
    const z=6*(i+1)-W.dist%6;
    const near=150/Math.max(.27,z), far=150/(z+2.4);
    g.globalAlpha=.48*clamp(1-z/78);
    for (const side of [-1,1]) {
      P([[x+side*3*far-.04*far,HY+far],[x+side*3*far+.04*far,HY+far],
        [x+side*3*near+.04*near,HY+near],[x+side*3*near-.04*near,HY+near]],'#afb4be');
    }
  }
  g.restore();
}

function tunnelEntrance(x,size,sc,light,headroom) {
  const base=HY+size;
  const rock=g.createLinearGradient(0,HY-4.3*size,0,base);
  rock.addColorStop(0,sc.mid);
  rock.addColorStop(1,sc.ink);
  P([[x-12*size,base],[x-9*size,base-2.7*size],[x-6.4*size,base-3.5*size],
    [x-4.8*size,base-4.6*size],[x-2.2*size,base-4.85*size],
    [x+.9*size,base-4.57*size],[x+3.5*size,base-4.8*size],
    [x+6.6*size,base-3.7*size],[x+8.7*size,base-2.45*size],[x+12*size,base]],rock);
  tunnelArch(x,size*1.095);
  g.strokeStyle=sc.edge+'87';
  g.lineWidth=Math.max(1,.12*size);
  g.stroke();
  g.save();
  tunnelArch(x,size);
  g.clip();
  tunnelInterior(x,light,headroom);
  g.restore();
}

function renderTravel(headroom) {
  const {to,direction}=W.travel;
  const progress=W.progress;
  const from=SC[W.name], next=SC[to];
  if (progress<EXIT_END) {
    const light=tunnelLight(from.glow,next.glow,smooth(clamp((progress-.53)/.22)));
    if (progress<TUNNEL_START) {
      const turn=clamp((progress-TURN_START)/(TURN_END-TURN_START));
      const bend=direction*208*Math.sin(Math.PI*turn);
      const pan=direction*112*smooth(turn);
      drawScene(W.name,headroom,{bend,pan,driving:true});
      if (progress>=APPROACH_START) {
        const approach=(progress-APPROACH_START)/(TUNNEL_START-APPROACH_START);
        const size=.25+529.75*approach**3;
        tunnelEntrance(roadCenter(size/244,bend),size,from,light,headroom);
      }
      return;
    }
    tunnelInterior(CX,light,headroom);
    if (progress>=EXIT_START) {
      const approach=(progress-EXIT_START)/(EXIT_END-EXIT_START);
      const size=.25+529.75*approach**2.65;
      g.save();
      tunnelArch(CX,size);
      g.clip();
      drawScene(to,headroom,{driving:true});
      g.restore();
    }
    return;
  }
  drawScene(to,headroom,{driving:true});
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
    W.progress=clamp((now-travel.start)/travel.duration);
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
    W.encounter.elapsed+=dt;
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

const CLOUD_EDGE = new Path2D('M5 77 C0 63 18 49 44 51 C45 33 81 23 105 34 C124 -4 190 -3 209 32 C235 21 262 31 272 50 C298 48 321 61 316 77 C309 97 274 98 248 97 C209 109 177 107 153 102 C121 112 92 102 79 98 C43 100 11 97 5 77 Z');
const CLOUD_SHADE = new Path2D('M0 68 C39 83 62 66 89 77 C120 90 144 66 179 75 C210 86 234 67 264 74 Q293 83 320 68 L324 114 H-4 Z');
const CLOUD_LIGHT = new Path2D('M40 58 Q68 40 95 48 Q110 55 128 40 Q154 18 185 27 Q165 27 145 43 Q123 63 94 61 Q61 55 40 58 Z');

const DAWN_BANDS = [
  [0x302d4c,0xb1bfd0],
  [0x4d405f,0xbac2d1],
  [0x794e6a,0xc3a3b4],
  [0xa86472,0xf3b899]
];
const ROAD_DAWN = {
  far:[0x56465f,0xa8879c], mid:[0x453d51,0x78667d], ground:[0x393844,0x60596c],
  asphalt:[0x30303e,0x4d4558], edge:[0x936d7f,0xf2c4ae], ink:[0x2d2935,0x504156],
  glow:[0xffb178,0xffdda6]
};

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
    const y=height*(.25+i*.14);
    g.beginPath();
    g.moveTo(0,y);
    g.bezierCurveTo(width*.32,y+height*.047,width*.62,y+height*.065,width,y-height*.075);
    g.lineTo(width,height);
    g.lineTo(0,height);
    g.closePath();
    g.fillStyle=dawnColor(DAWN_BANDS[i],sunrise);
    g.fill();
  }
}

function renderSkyRoad(sunrise) {
  g.save();
  applyWorldView();
  paintDawn(WIDTH,HY+4,HEIGHT,sunrise);
  const visibleWidth=cv.width/worldView.scale;
  const sunX=CX+Math.min(226,visibleWidth*.23);
  const sunY=HY+72-sunrise*207;
  C(sunX,sunY,64,'#f6cfaa');
  C(sunX,sunY,53,'#fff0c7');
  const road={};
  for (const key of Object.keys(ROAD_DAWN)) road[key]=dawnColor(ROAD_DAWN[key],sunrise);
  ridge(road.far,HY,82,4.2);
  ridge(road.mid,HY,45,1.7);
  R(0,HY,WIDTH,HEIGHT-HY,road.ground);
  roadway(road,'park',0,true);
  roadside(road,'park',0);
  g.restore();
}

function useSkyView() {
  const scale=cv.height/HEIGHT;
  g.setTransform(scale,0,0,scale,0,0);
  return cv.width/scale;
}

function paintCloud(x,y,width,height,opacity,mirror=false) {
  g.save();
  g.translate(mirror?x+width:x,y);
  g.scale((mirror?-1:1)*width/320,height/112);
  g.globalAlpha=opacity;
  g.fillStyle='#f6e1d8';
  g.fill(CLOUD_EDGE);
  g.save();
  g.clip(CLOUD_EDGE);
  g.fillStyle='#d6b8c5';
  g.fill(CLOUD_SHADE);
  g.fillStyle='#fff0df';
  g.fill(CLOUD_LIGHT);
  g.restore();
  g.strokeStyle='#a98b9e';
  g.lineWidth=1.25;
  g.stroke(CLOUD_EDGE);
  g.restore();
}

function renderHighSky(opacity=1) {
  g.save();
  const width=useSkyView();
  g.globalAlpha=opacity;
  paintDawn(width,HEIGHT,0,1);
  C(width*.76,HEIGHT*.69,78,'#f6cfaa');
  C(width*.76,HEIGHT*.69,66,'#fff0c7');

  for (let i=0; i<10; i++) {
    const nearby=i>=5;
    const size=nearby?435+H(i+35)*310:180+H(i+35)*195;
    const span=width+size+32;
    const x=((i%5)*span/5+H(i+4)*52+W.t*(nearby?9:4))%span-size;
    const y=nearby?489+H(i+16)*134:154+H(i+20)*172;
    paintCloud(x,y,size,nearby?size*.29:size*.22,opacity*(nearby?.92:.30),i%2===0);
  }
  g.restore();
}

function renderFlightEntrance(progress) {
  const lastScene=SC[W.name];
  const light=tunnelLight(lastScene.glow,'#f6cfaa',smooth(clamp(
    (progress-FLIGHT_TUNNEL_START)/(FLIGHT_EXIT_END-FLIGHT_TUNNEL_START)
  )));
  applyWorldView();
  if (progress<FLIGHT_TUNNEL_START) {
    drawScene(W.name,0,{driving:true});
    if (progress>=FLIGHT_PORTAL_START) {
      const approach=(progress-FLIGHT_PORTAL_START)/(FLIGHT_TUNNEL_START-FLIGHT_PORTAL_START);
      tunnelEntrance(CX,.25+529.75*approach**3,lastScene,light,0);
    }
    return;
  }
  tunnelInterior(CX,light,0);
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
  else if (highSky<1) renderSkyRoad(sunrise);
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
      paintCloud(x,y,size,size*.34,opacity*.9,i%2===0);
    }
    g.restore();
  }
}

function finishTravel() {
  if (!W.travel) return;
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
    if (flight && now-flight.start>=flight.duration) setSky(true);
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
    flight={start:performance.now(),duration};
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
    W.encounter=null;
    W.speed=0;
    W.progress=0;
    setSky(false);
    const to=normalize(name);
    if (paused || duration<=0) {
      W.name=to;
      W.progress=1;
    } else {
      const heading=direction==='left'?-1:direction==='right'?1:0;
      W.travel={to,duration,direction:heading,start:performance.now()};
    }
  },
  arrive(name){
    const encounter=W.encounter;
    setScene(name);
    W.progress=1;
    if (W.name==='behemoth') {
      W.encounter=encounter || {elapsed:0,revealed:false};
      if (paused) reveal();
    }
  },
  getMotionState(){
    return {speed:W.speed,progress:W.progress,name:W.name};
  },
  getFootprintAnchor(){return {...FOOTPRINT}},
  isFootprintVisible(){return Boolean(W.encounter?.revealed)},
  collect(id){S.items.add(id)}
};
requestAnimationFrame(frame);
})();
