/* A quiet fade between the parked view and the place beyond it. */
(() => {
 const surface=document.querySelector('#ink-transition');
 let timers=[],animations=[],generation=0;
 function cancel(){generation++;timers.forEach(clearTimeout);timers=[];animations.forEach(a=>a.cancel());animations=[];surface.hidden=true;surface.innerHTML='';}
 function play(change){
  cancel();
  if(matchMedia('(prefers-reduced-motion: reduce)').matches||document.querySelector('#motion')?.getAttribute('aria-pressed')==='true'){change?.();return cancel;}
  const token=generation;surface.innerHTML='<div class="scene-fade"></div>';surface.hidden=false;
  animations.push(surface.firstChild.animate([{opacity:0},{opacity:1}],{duration:220,fill:'forwards',easing:'ease-in-out'}));
  timers.push(setTimeout(()=>{if(token!==generation)return;change?.();if(token!==generation)return;animations.push(surface.firstChild.animate([{opacity:1},{opacity:0}],{duration:280,fill:'forwards',easing:'ease-in-out'}));},220));
  timers.push(setTimeout(()=>{if(token===generation)cancel();},510));return cancel;
 }
 play.cancel=cancel;window.portfolioInkTransition=play;
})();
