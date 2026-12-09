/* Approved Manhattan art; arrivals reveal the parked framing without a zoom. */
(()=>{
  const sources={city:'assets/hotpot/city.png',window:'assets/hotpot/window.png',room:'assets/hotpot/room.png'};
  const images=Object.fromEntries(Object.entries(sources).map(([id,src])=>{const image=new Image();image.src=src;return [id,image];}));
  const ready=Promise.all(Object.values(images).map(image=>image.decode().catch(()=>{})));
  const clamp=v=>Math.max(0,Math.min(1,v));
  const smooth=v=>{v=clamp(v);return v*v*(3-2*v);};
  const mix=(a,b,t)=>a+(b-a)*t;
  const journey=document.querySelector('#journey'),bar=document.querySelector('#route-bar');
  const layout={width:1280,height:720,cabin:190};
  function measure(){layout.width=journey.clientWidth;layout.height=journey.clientHeight;layout.cabin=bar.offsetHeight+7;}
  const observer=new ResizeObserver(measure);observer.observe(journey);observer.observe(bar);measure();
  let lastAnchor='';
  function viewport(canvas,world){
    const w=canvas.width/world.scale;
    return {x:-world.x/world.scale,y:-world.y/world.scale,w,h:w*(layout.height-layout.cabin)/layout.width};
  }
  function camera(rect,{phase='parked',progress=1,direction=-1}={}){
    const image=images.city,iw=image.naturalWidth||1835,ih=image.naturalHeight||858;
    const fit=Math.max(rect.w/iw,rect.h/ih),width=iw*fit,height=ih*fit;
    const ox=rect.x+(rect.w-width)/2,oy=rect.y+(rect.h-height)/2;
    const vanishing={x:ox+width*.687,y:oy+height*.855};
    let x=vanishing.x,y=vanishing.y,zoom=1,left=6.1,right=.7;
    if(phase==='departure'){
      const move=smooth(progress),turn=smooth((progress-.16)/.62);
      zoom=1+move*.88;
      x=mix(vanishing.x,640,turn)-direction*110*Math.sin(Math.PI*turn);
      y=mix(vanishing.y,328,turn);
      left=mix(6.1,3,turn);right=mix(.7,3,turn);
    }
    return {x,hy:y,left,right,zoom,ox,oy,width,height,vanishing,rect};
  }
  function draw(g,frame,{time=0,motion=true,phase='parked'}={}){
    const {rect,x,hy,zoom,ox,oy,width,height,vanishing}=frame;
    g.save();g.beginPath();g.rect(rect.x,rect.y,rect.w,rect.h+260);g.clip();
    g.fillStyle='#071321';g.fillRect(rect.x,rect.y,rect.w,rect.h+260);
    g.fillStyle='#1b3548';g.beginPath();g.moveTo(x,hy);g.lineTo(rect.x+rect.w+800,rect.y+rect.h+260);g.lineTo(rect.x-800,rect.y+rect.h+260);g.fill();
    if(images.city.complete&&images.city.naturalWidth){
      g.save();g.translate(x,hy);g.scale(zoom,zoom);g.translate(-vanishing.x,-vanishing.y);
      const image=images.city;
      g.drawImage(image,ox,oy,width,height);
      // Extend the photographed painting's edge pixels as rendering overscan.
      // The near asphalt grows towards the viewer; it must not end at an image border.
      const nearDepth=oy+height-vanishing.y;
      const bottom=vanishing.y+(rect.y+rect.h+260-hy)/zoom;
      for(let yy=oy+height;yy<bottom;yy+=2){
        const expand=(yy-vanishing.y)/nearDepth;
        g.drawImage(image,0,image.naturalHeight-1,image.naturalWidth,1,
          vanishing.x+(ox-vanishing.x)*expand,yy,width*expand,3);
      }
      // The dark foreground building remains continuous as the camera turns.
      g.drawImage(image,image.naturalWidth-2,0,2,image.naturalHeight,ox+width-.5,oy,1800,height);
      g.drawImage(image,0,0,2,image.naturalHeight,ox-1800,oy,1800.5,height);
      g.restore();
    }
    const t=motion?time:0;g.fillStyle='#d5e7ed';
    for(let i=0;i<78;i++){
      const depth=.4+(i%7)/7;
      const sx=((i*173.73+t*(8+depth*5))%rect.w+rect.w)%rect.w;
      const sy=((i*67.31+t*(15+depth*19))%rect.h+rect.h)%rect.h;
      g.globalAlpha=.25+depth*.4;g.fillRect(rect.x+sx,rect.y+sy,1.1+depth*1.1,1.1+depth*1.1);
    }
    g.restore();
    if(phase==='parked'){
      const px=(ox+width*.307-rect.x)/rect.w*layout.width,py=(oy+height*.355-rect.y)/rect.w*layout.width;
      const key=px.toFixed(1)+','+py.toFixed(1);
      if(key!==lastAnchor){journey.style.setProperty('--hotpot-look-x',px+'px');journey.style.setProperty('--hotpot-look-y',py+'px');lastAnchor=key;}
    }
  }
  window.portfolioHotpot={images,ready,layout,viewport,camera,draw};
})();
