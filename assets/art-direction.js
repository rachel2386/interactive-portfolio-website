// Live cabin and Field Guide objects. No staged scenery or preview state.
(()=>{
function inkGuideSpecimens(){
 const drawings=[
  '<ellipse cx="40" cy="37" rx="27" ry="9"/><path d="M13 37 18 60q22 11 44 0l5-23M14 43H7v11h9m50-11h7v11h-9M20 42q20 10 40 0M24 33l8 3m7-5 8 6m5-6 5 4M25 25c-10-8 9-10 1-19m15 17c-8-7 8-10 2-17m14 19c-8-8 8-10 2-18"/><path d="m22 51 3 10m3-8 2 10m24-10-2 10" stroke-width=".7"/>',
  '<path d="m13 15 5-4 4 3 4-4 4 3 4-4 4 3 4-4 4 3 4-4 4 3 4-4 4 3 5 1 8 55-5-2-4 4-4-3-4 4-4-3-4 4-4-3-4 4-4-3-4 4-4-3-4 4-4-3z"/><ellipse cx="41" cy="39" rx="16" ry="20" transform="rotate(-8 41 39)"/><ellipse cx="41" cy="39" rx="11" ry="15" transform="rotate(-8 41 39)"/><path d="m18 20 3 23m40-27 3 18M26 61l27-4" stroke-width=".8"/>',
  '<path d="m31 35-9-11-9-3-6-10m15 13-1-13 5-7m-5 11-6-5m14 24-1-13 5-9M49 35l9-11 9-3 6-10M58 24l1-13-5-7m5 11 6-5m-14 24 1-13-5-9M27 37l8-4 10 1 8 3-4 14-9 18-9-18zM30 39l-9-4 8 9m21-5 9-4-8 9M32 45l4 2m12-2-4 2m-6 15 2 2 2-2m-2-24v15"/><path d="m31 51 7 9m11-9-7 9" stroke-width=".7"/>',
  '<path d="M24 18V9h32v9m-35 0h38v50H21zM27 12h22M24 23v38m30-37v37M24 65h30"/><path d="m40 27 4 12 11 4-11 4-4 13-4-13-11-4 11-4zM10 18l4 4m50 4 6-2M40 1v4"/><path d="m27 56 2 7m2-6 2 6m17-40 3 7" stroke-width=".7"/>'
 ];
 document.querySelectorAll('#guide-entries .guide-specimen').forEach((specimen,i)=>{const art=specimen.querySelector('svg');if(art)art.outerHTML=`<svg class="field-ink" viewBox="0 0 80 80" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round">${drawings[i]}</g></svg>`;});
}
function prepareCabinObjects(){
 const guideTitle=document.querySelector('#guide-title');guideTitle.innerHTML='<small>A FIELD GUIDE TO</small>Curious worlds.';
 if(!document.querySelector('.guide-header-note')){const note=document.createElement('span');note.className='guide-header-note';note.innerHTML='FOUR PLACES.<br>ONE JOURNEY.';document.querySelector('#guide-dialog .guide-masthead').append(note);}
 document.querySelector('#route-car').innerHTML='<svg viewBox="0 0 64 26" aria-hidden="true"><g fill="none" stroke="#c9c8ad" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M11 21H5V12l6-3 8-6h25l9 7 6 3v8h-6M21 21h22M16 12l7-6h17l7 6Zm16-6v6M6 16h5m43-1h4M25 16h4"/><circle cx="16" cy="21" r="4"/><circle cx="48" cy="21" r="4"/></g></svg>';
 const wheel=document.querySelector('.steering-wheel');
 const point=(radius,i)=>{const a=(i/20*Math.PI*2)-Math.PI/2;return `${(120+Math.cos(a)*radius).toFixed(2)},${(120+Math.sin(a)*radius).toFixed(2)}`;};
 const facets=Array.from({length:20},(_,i)=>`<polygon class="wheel-facet" points="${point(108,i)} ${point(108,i+1)} ${point(91,i+1)} ${point(91,i)}" fill="${i<4?'#57615a':i<10?'#354643':i<15?'#293b3c':'#697367'}"/>`).join('');
 wheel.innerHTML=`<svg viewBox="0 0 240 240"><path d="M120 9 155 14 188 31 212 58 226 89 229 124 219 160 200 190 170 214 135 228 100 228 66 217 36 195 15 164 8 130 12 95 26 62 50 35 82 17Z" fill="#101f29"/><polygon points="${Array.from({length:20},(_,i)=>point(90,i)).join(' ')}" fill="none"/>${facets}<polygon class="wheel-rim" points="${Array.from({length:20},(_,i)=>point(108,i)).join(' ')}"/><polygon class="wheel-rim" points="${Array.from({length:20},(_,i)=>point(91,i)).join(' ')}"/><path class="wheel-spoke" d="m15 103 88 7 17 15-20 17-81-17z" fill="#56655e"/><path class="wheel-spoke" d="m225 103-88 7-17 15 20 17 81-17z" fill="#3d514e"/><path class="wheel-spoke" d="m105 137 3 87h24l3-87z" fill="#394e50"/><path d="m90 111 17-13h28l17 13v22l-17 14h-28l-17-14z" fill="#233c42" stroke="#8b957c" stroke-width="1"/><path d="m90 111 17-13h28l17 13-17-6h-28z" fill="#687c6e"/><text class="wheel-mark" x="120" y="130" text-anchor="middle">rl</text></svg>`;
 const map=document.querySelector('.guide-map');if(!map.querySelector('.map-leaf')){const art=map.querySelector('svg').outerHTML;for(const side of ['left','right']){const leaf=document.createElement('span');leaf.className='map-leaf '+side;leaf.setAttribute('aria-hidden','true');leaf.innerHTML=art;map.append(leaf);}const wear=document.createElement('div');wear.className='field-wear';wear.setAttribute('aria-hidden','true');wear.innerHTML='<i class="paper-crease"></i><i class="folded-corner"></i>';document.querySelector('.open-guide').append(wear);}
}

window.portfolioArt={inkGuideSpecimens};prepareCabinObjects();
})();
