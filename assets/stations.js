(function () {
  'use strict';

  let activeStation;

  const stationArtwork = (drawing, className = '') =>
    `<svg class="${className}" viewBox="0 -65 1000 480" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">${drawing}</svg>`;

  const ingredients = [
    {
      id: 'mushroom',
      name: 'Mushroom',
      art: '<path d="M22 21c-3 12-5 19-1 20s8-6 10-16" fill="#deb99b"/><path d="M10 21c8-16 27-20 38-3-3 9-26 9-38 3Z" fill="#ae715b"/><path d="m19 19 6-3m5 3 5-4" stroke="#eac294" stroke-width="2" stroke-linecap="round"/>',
      line: 'The first ingredient slips into the warm broth.'
    },
    {
      id: 'greens',
      name: 'Bok choy',
      art: '<path d="M27 43c-7-11-11-17-9-26 3 8 7 12 11 15 0-11 5-19 12-23-6 10-9 25-9 32Z" fill="#d7dc9f"/><path d="M25 33C10 26 8 19 12 12c10-4 14 11 13 21Zm6 3c-1-15 1-26 11-30 8 8 2 21-11 30Z" fill="#81a27a"/>',
      line: 'At home, someone always turned up the heat before we sat down.'
    },
    {
      id: 'tofu',
      name: 'Tofu',
      art: '<path d="m13 18 17-8 19 9-18 8Z" fill="#ffebbb"/><path d="m13 18 18 9v17l-18-9Z" fill="#ba855f"/><path d="m31 27 18-8v17l-18 8Z" fill="#dba779"/><path d="m34 30 10-4m-9 7 8-3" stroke="#e8c199" stroke-width="1.5"/>',
      line: 'It’s still quiet. The broth is warm.'
    }
  ];

  const snow = `
    <g class="scene-snow" fill="#f6f2eb">
      <circle cx="11" cy="13" r="2"/><circle cx="59" cy="40" r="1.5"/><circle cx="125" cy="21" r="2.2"/>
      <circle cx="171" cy="57" r="1.4"/><circle cx="221" cy="10" r="1.8"/><circle cx="277" cy="44" r="2"/>
      <circle cx="39" cy="90" r="2.1"/><circle cx="94" cy="71" r="1.3"/><circle cx="141" cy="103" r="1.6"/>
      <circle cx="202" cy="84" r="2.2"/><circle cx="248" cy="66" r="1.4"/><circle cx="267" cy="111" r="1.8"/>
    </g>`;

  const hotPotExterior = stationArtwork(`
    <defs><linearGradient id="apt-sky" x2="0" y2="1"><stop stop-color="#202b42"/><stop offset="1" stop-color="#796373"/></linearGradient><radialGradient id="apt-glow"><stop stop-color="#efb575" stop-opacity=".3"/><stop offset="1" stop-color="#efb575" stop-opacity="0"/></radialGradient></defs>
    <rect y="-65" width="1000" height="480" fill="url(#apt-sky)"/>
    <circle cx="174" cy="25" r="22" fill="#d6d8cf"/>
    ${Array.from({length:10},(_,i)=>`<rect x="${i*115-30}" y="${45+(i%3)*24}" width="96" height="270" fill="${i%2?'#334052':'#28384c'}"/>`).join('')}
    <path d="M285-65H800V343H285Z" fill="#63505a"/><path d="M800-65 914-24V343H800Z" fill="#3d3546"/>
    <path d="M282 337H914v20H282Z" fill="#b7b5bc"/><path d="M290 341h618" stroke="#e1d8d3" stroke-width="4"/>
    ${[-29,72,173].map(y=>[319,430,541,652].map(x=>`<rect x="${x}" y="${y}" width="74" height="68" fill="#253245" stroke="#796373" stroke-width="6"/><path d="M${x+37} ${y}v68M${x} ${y+45}h74" stroke="#514754" stroke-width="3"/>`).join('')).join('')}
    <path d="M285 57h515M285 158h515M285 260h515" stroke="#957484" stroke-width="3"/>
    <ellipse cx="578" cy="209" rx="163" ry="127" fill="url(#apt-glow)"/>
    <path d="M520 335v-53h64v53" fill="#283440" stroke="#8c7480" stroke-width="5"/>
    <path d="M0 355 1000 346V415H0Z" fill="#555468"/><path d="M0 357 1000 347" stroke="#c3c4d0" stroke-width="8"/>
    <path d="M222 349V122q0-17 17-17h25" stroke="#252e41" stroke-width="5" fill="none"/><path d="M250 107h22" stroke="#e6c396" stroke-width="5"/>
    <g class="exterior-snow" fill="#dedee4" opacity=".75">${Array.from({length:58},(_,i)=>`<circle cx="${(i*173)%1000}" cy="${(i*79)%460-65}" r="${i%3+1}"/>`).join('')}</g>
  `,'vignette-art');
  const hotPotWindow = `<svg viewBox="0 0 86 83" aria-hidden="true"><rect x="4" y="4" width="78" height="69" fill="#e9ba83" stroke="#9b7769" stroke-width="5"/><path d="M8 8q20 32 3 58M76 8q-20 32-3 58" fill="#a76c58"/><path d="M22 64v-5h43v5" stroke="#6c4947" stroke-width="3"/><ellipse cx="47" cy="56" rx="9" ry="3" fill="#6c4947"/><path d="M44 51q-5-5 0-10m7 9q5-5 0-10" fill="none" stroke="#fff0ce" stroke-width="1.5"/><path d="M43 5v65" stroke="#825e55" stroke-width="3"/><path d="M0 77h86" stroke="#ddd4d1" stroke-width="6"/></svg>`;

  const hotPotArt = stationArtwork(`
    <defs>
      <linearGradient id="s-hp-wall" x2="1" y2=".8" gradientUnits="objectBoundingBox">
        <stop stop-color="#302225"/><stop offset=".55" stop-color="#785042"/><stop offset="1" stop-color="#32242a"/>
      </linearGradient>
      <radialGradient id="s-hp-glow"><stop stop-color="#ffce83" stop-opacity=".46"/><stop offset="1" stop-color="#ffce83" stop-opacity="0"/></radialGradient>
      <linearGradient id="s-hp-night" x2=".25" y2="1"><stop stop-color="#17263f"/><stop offset="1" stop-color="#4b566d"/></linearGradient>
      <linearGradient id="s-hp-table" x2=".4" y2="1"><stop stop-color="#967366"/><stop offset="1" stop-color="#6d4b42"/></linearGradient>
      <pattern id="s-hp-grain" width="47" height="15" patternUnits="userSpaceOnUse">
        <path d="M0 4c16-3 25 4 47 0M0 11c10 1 20-2 47-1" fill="none" stroke="#f7c083" stroke-opacity=".12"/>
      </pattern>
      <clipPath id="s-hp-window"><rect x="63" y="35" width="256" height="147"/></clipPath>
    </defs>
    <rect y="-65" width="1000" height="480" fill="url(#s-hp-wall)"/>
    <path d="M0 231H1000V415H0Z" fill="#3d2b2d"/>
    <path d="M0 231h1000m-905 0-145 184m288-184-82 184m255-184-27 184m274-184 21 184m112-184 85 184m54-184 142 184" fill="none" stroke="#ac7864" stroke-opacity=".28"/>
    <path d="M0 228h1000v10H0Z" fill="#70483c"/>
    <path d="M740 58h248v175H740Z" fill="#533833"/>
    <path d="M752 66h230v9H752Zm0 143h230v9H752Z" fill="#a57658"/>
    <path d="M764 82h97v119h-97Zm109 0h97v119h-97Z" fill="#6c493d" stroke="#4c342e" stroke-width="4"/>
    <path d="M774 92h77v98h-77Zm109 0h77v98h-77Z" fill="url(#s-hp-grain)" stroke="#9f7056" stroke-width="1"/>
    <path d="M842 144v16m47-16v16" stroke="#c39167" stroke-width="3" stroke-linecap="round"/>
    <rect x="52" y="24" width="278" height="169" rx="2" fill="#593c34"/>
    <rect x="63" y="35" width="256" height="147" fill="url(#s-hp-night)"/>
    <circle cx="102" cy="63" r="12" fill="#dfe3e8" opacity=".8"/>
    <path d="M63 119h35v-16h40v26h22V93h31v11h26v40h21v-20h33v15h28v-33h20v76H63Z" fill="#262f45"/>
    <path d="M84 133h4m12-16h4m16-3h4m44-8h4m10 18h4m21-8h4m47 19h4m44-14h4m-214 29h4m56-13h4m110 17h4m14 12h4" stroke="#eab88c" stroke-width="3" stroke-linecap="round"/>
    <path d="M63 175c71-11 173 7 256-2v9H63Z" fill="#9aabbe" opacity=".48"/>
    <g clip-path="url(#s-hp-window)" opacity=".83">
      <g transform="translate(62 12)">${snow}</g><g transform="translate(100 90)">${snow}</g>
    </g>
    <path d="M191 34v148M63 104h256" stroke="#7c615a" stroke-width="7"/>
    <path d="M50 190h282v10H50Z" fill="#aa7d69"/>
    <path d="M66 34c31 25 47 14 69 4s42 20 56 11 40-17 59-10 38 10 63-5" stroke="#6f805d" stroke-width="5" fill="none"/>
    <path d="M95 47v11m39-15v9m91-8v12m63-11v9" stroke="#e7bf7f" stroke-width="1"/>
    <circle cx="95" cy="60" r="4" fill="#b04b4d"/><circle cx="134" cy="55" r="4" fill="#d7995d"/><circle cx="225" cy="57" r="4" fill="#b04b4d"/><circle cx="288" cy="57" r="4" fill="#e2b478"/>
    <ellipse cx="550" cy="141" rx="390" ry="172" fill="url(#s-hp-glow)"/>
    <path d="M546-65v90" stroke="#3d3031" stroke-width="4"/>
    <path d="M511 45c3-23 65-23 70 0l12 21h-95Z" fill="#b47b52"/><ellipse cx="546" cy="64" rx="48" ry="8" fill="#ffd294"/>
    <path d="M510 62 341 242h414L582 62Z" fill="#ffc878" opacity=".10"/>
    <g class="hotpot-christmas-tree" transform="translate(771 106)">
      <ellipse cx="1" cy="153" rx="62" ry="12" fill="#2e2327" opacity=".6"/>
      <path d="M-5 118H8v29H-5Z" fill="#8d6251"/><path d="M-17 144h37l-5 15h-26Z" fill="#a36e5a"/>
      <path d="M0 9c-11 23-21 35-34 45l20-1-33 38 24-3-34 43q59 18 116 0L24 89l24 3-33-39 20 1C19 39 10 24 0 9Z" fill="#3e544a" stroke="#342e31" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M-15 52q13 4 30 0m-40 35q23 7 48 0m-61 29q41 12 80-2" fill="none" stroke="#b1a16d" stroke-width="1.6"/>
      <path d="m0-4 3 8 8 1-7 5 3 8-7-5-7 5 3-8-7-5 8-1Z" fill="#edc988"/>
      <g fill="#f3c381"><circle cx="-11" cy="47" r="3"/><circle cx="19" cy="84" r="3"/><circle cx="-35" cy="116" r="3"/><circle cx="23" cy="119" r="3"/></g>
      <g fill="#c9766e"><circle cx="12" cy="51" r="3.7"/><circle cx="-20" cy="80" r="4"/><circle cx="-8" cy="113" r="4"/><circle cx="41" cy="127" r="4"/></g>
    </g>
    <g fill="none" stroke="#3c272a" stroke-width="8" stroke-linecap="round" stroke-linejoin="round">
      <path d="m239 294-20-117q-2-13 13-13h64q11 2 12 14l11 128m-90-79h76m-72-20h71m-70-18h68m-72 90h78m-62 3-7 48"/>
      <path d="m659 293 14-155h52l3 162m-57-40h57" stroke="#4e3030"/>
    </g>
    <path d="m257 248 94-37h385l73 39-24 27H271Z" fill="#4a312e"/>
    <path d="m249 246 104-37h381l78 38-38 23H279Z" fill="url(#s-hp-table)"/>
    <path d="m249 246 104-37h381l78 38-38 23H279Z" fill="url(#s-hp-grain)"/>
    <path d="M279 268h496v11H279Zm36 10h15l-9 77h-19Zm413 0h12l10 77h-18Z" fill="#49302d"/>
    <rect x="463" y="228" width="132" height="27" rx="8" fill="#34313b" stroke="#6c5753" stroke-width="2"/>
    <path d="M475 248h103" stroke="#877065"/><circle cx="583" cy="244" r="2.5" fill="#f3a46c"/>
  `, 'vignette-art');

  function hotpotMarkup() {
    return `<button type="button" class="hotpot-look-up" data-hotpot-approach><span>↑ Look up</span><small>A warm window above the street</small></button><div class="vignette-window hotpot-exterior" data-hotpot-exterior hidden><div class="vignette-field hotpot-field">${hotPotExterior}<div class="vignette-objects apartment-entry">
      <button type="button" class="hotpot-entrance" data-hotpot-entrance aria-label="Look inside the lit apartment window">${hotPotWindow}<span>Look inside</span></button>
    </div></div></div>
    <div class="vignette-window hotpot-dining" data-hotpot-dining hidden><div class="vignette-field hotpot-field">${hotPotArt}<div class="kitchen-directions-layer" data-kitchen-directions></div><div class="vignette-objects">
      ${ingredients.map(ingredient => `<button type="button" class="vignette-ingredient" data-ingredient="${ingredient.id}" aria-label="Add ${ingredient.name.toLowerCase()} to the hot pot">
        <svg class="ingredient-plate" viewBox="0 0 68 26" aria-hidden="true"><ellipse cx="34" cy="16" rx="30" ry="8" fill="#9a6655"/><ellipse cx="34" cy="12" rx="30" ry="8" fill="#dbb38f" stroke="#bd8c6d" stroke-width="1.5"/><ellipse cx="34" cy="12" rx="23" ry="5" fill="none" stroke="#f4d3a7" stroke-width="1"/></svg>
        <svg class="ingredient-food" viewBox="0 0 58 48" aria-hidden="true">${ingredient.art}</svg><span class="ingredient-label">+ ${ingredient.name}</span>
      </button>`).join('')}
      <div class="vignette-pot" data-vignette-pot tabindex="-1" role="img" aria-label="Hot pot — add all three ingredients">
        <svg viewBox="0 0 160 124" aria-hidden="true">
          <g class="pot-steam" fill="none" stroke="#ffdfb0" stroke-width="3.2" stroke-linecap="round">
            <path d="M55 57c9-10-11-15-5-26 3-5 7-5 7-11"/>
            <path d="M79 53c-7-13 13-18 5-33-3-5-5-7-4-12"/>
            <path d="M105 57c-8-9 9-14 7-23-1-4-6-7-5-13"/>
          </g>
          <path d="M32 77H15v19h23m90-19h17v19h-23" fill="none" stroke="#aa6250" stroke-width="6"/>
          <path d="M28 74h104l-13 38H41Z" fill="#ba715c"/>
          <path d="M43 106h74" stroke="#f3ae79" stroke-width="2" opacity=".55"/>
          <ellipse cx="80" cy="74" rx="52" ry="14" fill="#e8ad75"/>
          <ellipse cx="80" cy="74" rx="44" ry="10" fill="#ac5944"/>
          <path class="pot-food" data-pot-food="mushroom" d="M56 69c4-5 13-5 16 0l-5 4-2 4-3-1 1-3Z" fill="#e8a778"/>
          <path class="pot-food" data-pot-food="greens" d="M85 79c-7-7-3-11 1-10l5 7c0-6 5-9 10-8l-2 5-7 6Z" fill="#b7c495"/>
          <path class="pot-food" data-pot-food="tofu" d="m101 73 10-3 7 4-9 4Z" fill="#fae0ab"/>
          <g class="pot-bubbles" fill="none" stroke="#ffe0a2" stroke-width="1.5">
            <circle cx="50" cy="73" r="2"/><circle cx="78" cy="71" r="2.5"/><circle cx="99" cy="78" r="1.5"/><circle cx="120" cy="74" r="1.5"/>
          </g>
        </svg>
      </div>
      <p class="table-instruction" aria-live="polite">Add all three ingredients · 0 / 3</p>
    </div></div></div>`;
  }

  function setupHotpot(root, popup) {
    const exterior = root.querySelector('[data-hotpot-exterior]');
    const entrance = root.querySelector('[data-hotpot-entrance]');
    const dining = root.querySelector('[data-hotpot-dining]');
    const pot = root.querySelector('[data-vignette-pot]');
    const approach = root.querySelector('[data-hotpot-approach]');
    const instruction = root.querySelector('.table-instruction');
    const choices = [...root.querySelectorAll('[data-ingredient]')];
    const animations = new Set();

    let cooked = 0;
    let lastLine;

    function animate(object, keyframes, timing, done) {
      if (root.dataset.motion === 'false' || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !object.animate) {
        done();
        return;
      }
      const animation = object.animate(keyframes, timing);
      animations.add(animation);
      animation.finished.then(() => {
        animations.delete(animation);
        done();
      }, () => animations.delete(animation));
    }

    approach.addEventListener('click', event => {
      approach.disabled=true;
      animate(approach,[{opacity:1},{opacity:0}],{duration:180,easing:'ease-out'},()=>{
        approach.hidden=true;exterior.hidden=false;
        animate(exterior,[{opacity:0},{opacity:1}],{duration:280,easing:'ease-out'},()=>{});
        if(event.detail===0)entrance.focus({preventScroll:true});
      });
    });

    entrance.addEventListener('click', event => {
      const focus = event.detail === 0;
      entrance.disabled = true;
      animate(exterior, [{opacity:1},{opacity:0}], {duration:220,easing:'ease-in-out'}, () => {
        exterior.hidden = true;
        dining.hidden = false;
        animate(dining,[{opacity:0},{opacity:1}],{duration:280,easing:'ease-out'},()=>{});
        root.dispatchEvent(new CustomEvent('portfolio-on-foot',{bubbles:true}));
        if (focus) choices[0].focus({ preventScroll: true });
      });
    });

    choices.forEach((choice, index) => {
      const ingredient = ingredients[index];
      const food = choice.querySelector('.ingredient-food');
      const inBroth = root.querySelector(`[data-pot-food="${ingredient.id}"]`);
      choice.addEventListener('click', event => {
        const focus = event.detail === 0;
        if (focus) pot.focus({ preventScroll: true });
        choice.disabled = true;
        choice.dataset.cooking = '';
        const start = food.getBoundingClientRect();
        const end = pot.getBoundingClientRect();
        const dx = end.left + end.width * .5 - start.left - start.width * .5;
        const dy = end.top + end.height * .61 - start.top - start.height * .5;
        animate(food, [
          { transform: 'translate(0, 0) scale(1)' },
          { transform: `translate(${dx * .53}px, ${dy * .53 - 42}px) scale(.88)`, offset: .54 },
          { transform: `translate(${dx}px, ${dy}px) scale(.34)`, opacity: .5 }
        ], { duration: 420, easing: 'ease-in-out' }, () => {
          delete choice.dataset.cooking;
          choice.classList.add('ingredient-added');
          inBroth.classList.add('in-broth');
          pot.dataset.sim = ++cooked;
          lastLine = ingredient.line;
          choice.querySelector('.ingredient-label').textContent='✓ Added';
          instruction.textContent=cooked===3?'All three are in. Enjoy.':`Add all three ingredients · ${cooked} / 3`;
          if(cooked===3)popup.project(pot, 'hotpot', { side: 'left', focus, line: 'It’s quiet. The broth is warm. Dinner is ready.' });
        });
      });
    });

    return {
      pause() { animations.forEach(animation => animation.finish()); },
      destroy() { animations.forEach(animation => animation.cancel()); }
    };
  }

  const nothingExterior = stationArtwork(`
    <defs><g id="toy-villa" stroke="#b18494" stroke-width="2"><path d="M0 130V27L70 0l70 27v103Z" fill="#fffaf6"/><path d="M-9 31 70-9l80 40Z" fill="#e9bdc9"/><path d="M15 47h34v33H15Zm76 0h34v33H91Z" fill="#d2e3db"/><path d="M57 85h26v45H57Z" fill="#e9c8cf"/><path d="M14 91h35m42 0h35"/></g></defs>
    <rect y="-65" width="1000" height="480" fill="#f8f4ec"/><circle cx="790" cy="22" r="30" fill="#ecd5b1"/>
    <path d="M0 159q210-28 430 2t570-2v256H0Z" fill="#dce6da"/>
    <path d="M470 175h62l270 240H190Z" fill="#e4d9dc"/><path d="M465 179 165 415m373-236 292 236" stroke="#fffaf6" stroke-width="5"/>
    <g stroke="#b18494" stroke-width="2" opacity=".75">
      <g transform="translate(100 85)"><path d="M12 35C-4-8 30-10 37 19m42 0c7-29 41-27 25 16" fill="#edc3ce"/><rect y="23" width="115" height="95" rx="28" fill="#fff7e9"/><rect x="16" y="55" width="23" height="20" rx="8" fill="#edd5dc"/><rect x="78" y="55" width="23" height="20" rx="8" fill="#edd5dc"/><rect x="47" y="85" width="24" height="33" rx="7" fill="#e7bdca"/></g>
      <g transform="translate(805 85)"><rect y="48" width="135" height="70" rx="12" fill="#efc6af"/><rect x="14" y="7" width="107" height="51" rx="9" fill="#e3acbd"/><ellipse cx="68" cy="8" rx="54" ry="11" fill="#fff8ed"/><circle cx="71" cy="-5" r="11" fill="#be728c"/><path d="M72-16q0-8 8-8" fill="none"/><path d="M2 57q10 28 24 0 13 25 26 0 15 25 29 0 15 25 26 0 15 22 27 0" fill="#fff8ed"/><rect x="17" y="73" width="24" height="20" rx="6" fill="#fff7e9"/><rect x="93" y="73" width="24" height="20" rx="6" fill="#fff7e9"/><rect x="54" y="87" width="28" height="31" rx="7" fill="#fff7e9"/></g>
    </g>
    <defs><clipPath id="candy-facade"><rect x="335" y="110" width="330" height="174" rx="26"/></clipPath><clipPath id="panic-windows"><path d="M359 157h71v63h-71Zm211 0h71v63h-71Z"/></clipPath></defs>
    <path d="m337 129-60-29 8 80-7 48 59-21m326-78 60-29-8 80 7 48-59-21" fill="#ecc2ce" stroke="#b18494" stroke-width="3"/>
    <path d="m286 123 45 27m-44 53 45-15m382-65-45 27m44 53-45-15" fill="none" stroke="#ce9eb1" stroke-width="3"/>
    <rect x="335" y="110" width="330" height="174" rx="26" fill="#fffaf6" stroke="#b18494" stroke-width="3"/>
    <g clip-path="url(#candy-facade)" fill="#f1d6de"><path d="m330 100 57 0-72 193h-57Zm130 0h57l-72 193h-57Zm130 0h57l-72 193h-57Zm130 0h57l-72 193h-57Z"/></g>
    <path d="M359 157h71v63h-71Zm211 0h71v63h-71Z" fill="#e7efdf" stroke="#b18494" stroke-width="3"/><path d="M394 158v62m211-62v62m-245-31h70m141 0h69" stroke="#b18494" stroke-width="2"/>
    <g clip-path="url(#panic-windows)" fill="#b59aa6" opacity=".6"><g class="window-rush"><circle cx="385" cy="182" r="10"/><path d="M372 216v-18q13-15 26 0v18Z"/></g><g class="window-rush rush-two"><circle cx="611" cy="187" r="10"/><path d="M598 220v-18q13-15 26 0v18Z"/></g></g>
    <path d="M459 284V179h82v105" fill="#f4e5e5" stroke="#b18494" stroke-width="3"/>
    <path d="M341 284h318l15 9H326Z" fill="#caa9b4"/>
    <g fill="none" stroke-width="9"><path d="M40 292a69 69 0 0 1 138 0" stroke="#d7a7bd"/><path d="M51 292a58 58 0 0 1 116 0" stroke="#dfc3a0"/><path d="M62 292a47 47 0 0 1 94 0" stroke="#b6cfc2"/></g>
    <g fill="#fffaf6" stroke="#b48b9c" stroke-width="2" transform="translate(835 248)"><ellipse cx="28" cy="40" rx="38" ry="23"/><path d="M42 31 52-8 68-21 79-9 74 21 60 42Z"/><path d="m65-20 10-28 2 35Z" fill="#e4c48f"/><path d="M6 56v34h10V58m24-1 7 32h11L54 51M-9 32q-29-10-21 20"/><path d="M51-6q-19 12-10 29m13-35-13 4" stroke="#d3a5bd" stroke-width="9"/><circle cx="69" cy="-4" r="2" fill="#735e68"/></g>
    <g stroke="#b48b9c" stroke-width="2"><path d="M220 334v-37q-28 3-31-10t19-19q28-5 23 15l-9 5" fill="#e7b6c7"/><path d="m223 288 12 3-13 3" fill="#c4ac83"/><path d="M726 327v-27"/><path d="M711 298q14-29 29 0Z" fill="#dbc0d3"/><path d="M702 329h48"/></g>
    <text x="84" y="321" fill="#a78993" font-size="8" font-family="monospace">NOTHING STRANGE HERE.</text>
  `,'vignette-art');

  const houseDoorArt = `<svg viewBox="0 0 104 170" aria-hidden="true">
    <g fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
      <path d="M8 159V14Q8 8 14 8h76q6 0 6 6v145Z" fill="#fffaf6"/>
      <path class="house-door-panel" d="M16 159V16h72v143Z" fill="#f4e7e7"/>
      <path d="M25 28h54v54H25Zm0 68h54v51H25Zm5-63h43v44H30Zm0 68h43v41H30Z" stroke-width="1.45"/>
      <circle cx="78" cy="89" r="3.8" fill="#c795a6"/><path d="M5 161h94l4 6H1Z" fill="#f6ece9"/>
    </g>
  </svg>`;

  const caughtPeople = {
    monk: {
      name: 'The very wet monk',
      line: '“You’re home early. This is a perfectly legitimate silent retreat. The books are supporting me spiritually. The water? Indoor rain.”'
    },
    delivery: {
      name: 'The pizza delivery guy',
      line: '“I have a valid—totally valid—reason to be here. Your pizza slid under the table. My shirt got caught. These are standard delivery shorts.”'
    },
    santa: {
      name: 'Santa on the ceiling',
      line: '“Ho… hello. This is chimney training. The splits are mandatory. The tape is temporary. And this magic wand? Not mine. I deliver presents. I do not test them.”'
    }
  };

  function houseMarkup() {
    return `<button type="button" class="house-approach" data-house-approach><span>Walk to the house →</span><small>Surely this is the right address.</small></button><div class="vignette-window" data-house-front hidden><div class="vignette-field house-field">${nothingExterior}<div class="house-commotion" aria-label="Voices from inside"><span class="house-whisper whisper-one">“Oh no. They’re back!”</span><span class="house-whisper whisper-two">“Hide. HIDE!”</span></div><div class="vignette-objects">
      <button type="button" class="house-door house-front-door" data-house-door>${houseDoorArt}<span>Go inside</span></button>
    </div></div></div>
    <div class="vignette-window" data-house-room hidden><div class="vignette-field house-field caught-room-field"></div></div>`;
  }

  function setupHouse(root, popup) {
    const front = root.querySelector('[data-house-front]');
    const approach = root.querySelector('[data-house-approach]');
    const entrance = root.querySelector('[data-house-door]');
    const room = root.querySelector('[data-house-room]');
    const field = room.querySelector('.house-field');
    const found = new Set();
    let cancelTransition;
    let pendingRoom;

    function enterRoom(focus) {
      popup.close();
      front.hidden = true;
      room.hidden = false;
      root.dispatchEvent(new CustomEvent('portfolio-on-foot',{bubbles:true}));
      room.dataset.houseRoom = 'shared';
      const art = window.caughtRoomArt;
      field.innerHTML = `${art.svg}<div class="house-directions-layer" data-house-directions></div><div class="caught-hotspots">${art.hotspots.map(({id,x,y,width,height}) =>
        `<button type="button" class="caught-person" data-house-person="${id}" style="left:${x/10}%;top:${(y+65)/4.8}%;width:${width/10}%;height:${height/4.8}%" aria-label="Investigate ${caughtPeople[id].name.toLowerCase()}" aria-pressed="false" aria-haspopup="dialog"><span class="caught-tag">${caughtPeople[id].name}</span></button>`
      ).join('')}</div><span class="caught-count sr-only" role="status" aria-live="polite">Three unexpected guests. Find out who’s here.</span>`;
      room.insertAdjacentHTML('beforeend','<p class="homecoming-line" role="status"><span class="player-voice">YOU</span>“Hey honey, I’m home.”</p>');
      if (focus) field.querySelector('[data-house-person]').focus({preventScroll:true});
      field.querySelectorAll('[data-house-person]').forEach(button => {
        const id = button.dataset.housePerson;
        button.addEventListener('click', event => {
          room.querySelector('.homecoming-line')?.remove();
          // A guest counts after their dialogue is dismissed, including the last guest.
          popup.close();
          popup.say(button, caughtPeople[id].line, {
            side:id==='santa'?'below':'right',focus:true,
            onClose:()=>{
              const fresh=!found.has(id);
              found.add(id);
              button.setAttribute('aria-pressed','true');
              button.classList.add('person-found');
              field.querySelector(`[data-caught-art="${id}"]`)?.classList.add('person-found-art');
              field.querySelector('.caught-count').textContent=`${found.size} of 3 stories heard.`;
              if(fresh&&found.size===3){
                room.dataset.allFound='true';
                popup.project(button,'nothing',{side:'center',focus:true});
              }
            }
          });
        });
      });
    }

    approach.addEventListener('click', event => {
      approach.disabled=true;
      const changeView=()=>{
        pendingRoom=null;if(!root.isConnected)return;
        approach.hidden=true;front.hidden=false;
        root.dispatchEvent(new CustomEvent('portfolio-on-foot',{bubbles:true}));
        if(event.detail===0)entrance.focus({preventScroll:true});
      };
      pendingRoom=changeView;
      if(root.dataset.motion!=='false'&&window.portfolioInkTransition)cancelTransition=window.portfolioInkTransition(changeView);
      else changeView();
    });

    entrance.addEventListener('click', event => {
      entrance.disabled = true;
      const focus = event.detail === 0;
      const changeRoom = () => {
        pendingRoom = null;
        if (root.isConnected) enterRoom(focus);
      };
      pendingRoom = changeRoom;
      if (root.dataset.motion !== 'false' && window.portfolioInkTransition) cancelTransition = window.portfolioInkTransition(changeRoom);
      else changeRoom();
    });
    return {
      pause() {cancelTransition?.(); pendingRoom?.();},
      destroy() {cancelTransition?.(); pendingRoom=null;}
    };
  }

  function behemothMarkup() {
    return `<div class="swamp-directions-layer" data-swamp-directions></div><button type="button" data-footprint hidden class="vignette-footprint" aria-label="Inspect footprint" aria-haspopup="dialog" aria-expanded="false"><span>Inspect footprint</span></button>`;
  }

  function setupBehemoth(root, popup, motion) {
    const mark = root.querySelector('[data-footprint]');
    const scene = window.portfolioScene;
    const reveal = event => {
      const location = event?.detail ?? scene?.getFootprintAnchor?.() ?? { x: .62, y: .61 };
      mark.style.setProperty('--print-x', `${location.x * 100}%`);
      mark.style.setProperty('--print-y', `${location.y * 100}%`);
      mark.hidden = false;
    };
    window.addEventListener('behemoth-revealed', reveal);
    if (!motion || scene?.isFootprintVisible?.()) reveal();
    mark.addEventListener('click', event => {
      popup.project(mark, 'behemoth', { side: 'center', focus: event.detail === 0 });
    });
    return {
      destroy: () => window.removeEventListener('behemoth-revealed', reveal),
      pause: () => reveal()
    };
  }

  const yardBackground = stationArtwork(`
    <defs>
      <linearGradient id="s-yard-sky" x2="0" y2="1"><stop stop-color="#09171f"/><stop offset=".64" stop-color="#23424c"/><stop offset="1" stop-color="#12252d"/></linearGradient>
      <linearGradient id="s-yard-earth" x2=".16" y2="1"><stop stop-color="#172e35"/><stop offset="1" stop-color="#091820"/></linearGradient>
    </defs>
    <rect y="-65" width="1000" height="480" fill="url(#s-yard-sky)"/>
    <path d="M0 144V85l68-15 37 7v50h40V55h24V34h13v21h39v59l77-17 36 7 42 29 83-6 33-28 84 7v30l54-10V66h61v41l65 12 20 22h66V99h40v50l62-31 56 13v130H0Z" fill="#142b35"/>
    <path d="M0 169v-34l66-25 51 9 38 35 68-10 32-24 70-2 26 27 29-13 38 21 87-8 58-34 34 19 38-10 58 25 78 11 40-34 28 12 39-27 48 23 19 30 55 4v100H0Z" fill="#233d46"/>
    <path d="m48 110 43 9m60-32h46m-46 8h28m485-9h15m180 30h12" fill="none" stroke="#658b8e" stroke-opacity=".31" stroke-width="2"/>
    <path d="M745 146h255v36l-206-19Z" fill="#182e35"/>
    <path d="M784 155h17m22 1h18m22 2h17m22 2h21m20 2h17" stroke="#79908c" stroke-opacity=".24" stroke-width="1.5"/>
    <path d="M0 219c202-11 273 12 439 0s392 8 561-7v203H0Z" fill="url(#s-yard-earth)"/>
  `, 'vignette-art yard-background');

  const yardForeground = stationArtwork(`
    <defs>
      <linearGradient id="s-yard-cone" x2="0" y2="1"><stop stop-color="#badebf" stop-opacity=".32"/><stop offset=".64" stop-color="#9bd2bb" stop-opacity=".17"/><stop offset="1" stop-color="#a9d8bb" stop-opacity=".24"/></linearGradient>
      <linearGradient id="s-yard-bench" x2="0" y2="1"><stop stop-color="#3c5b59"/><stop offset=".72" stop-color="#294446"/><stop offset="1" stop-color="#253a42"/></linearGradient>
      <radialGradient id="s-yard-halo"><stop stop-color="#cffbd9" stop-opacity=".55"/><stop offset="1" stop-color="#a9d8bb" stop-opacity="0"/></radialGradient>
      <radialGradient id="s-yard-light-pool"><stop stop-color="#b4dfb3" stop-opacity=".39"/><stop offset="1" stop-color="#a5c5a4" stop-opacity="0"/></radialGradient>
      <pattern id="s-yard-fence" width="20" height="20" patternUnits="userSpaceOnUse"><path d="m0 0 20 20M20 0 0 20" stroke="#7f9c9b" stroke-opacity=".22" fill="none"/></pattern>
      <clipPath id="s-yard-worktop"><path d="m105 266 57-37h676l63 37-24 12H127Z"/></clipPath>
    </defs>
    <path d="M0 131h1000v102H0Z" fill="url(#s-yard-fence)"/>
    <path d="M0 131h1000M0 226h1000m-889 0V123m212 103V123m250 103V123m204 103V123m169 103V123" fill="none" stroke="#395861" stroke-width="4"/>
    <path d="M0 127h1000m-888-3 2-10m211 11 2-11m251 10 2-10m197 10 2-10m165 10 2-10" fill="none" stroke="#567176" stroke-opacity=".55" stroke-width="1.5"/>
    <path d="M0 236v-67l37 8 24-18 28 8 14 28 36-11 19 34m701 17 14-48 51 6 18-36 58 7v87" fill="#223b42" stroke="#10232b" stroke-width="3"/>
    <g fill="none" stroke="#10242d" stroke-width="6"><ellipse cx="65" cy="212" rx="32" ry="12"/><ellipse cx="65" cy="207" rx="32" ry="12"/><ellipse cx="65" cy="202" rx="32" ry="12"/><ellipse cx="931" cy="224" rx="23" ry="8"/><ellipse cx="931" cy="219" rx="23" ry="8"/></g>
    <path d="m7 241 25-11 31 8 24-5m9 57 27-3 17 7m560 18 30 2 14-7m140-18 26 4 19-11m-13-19 36-4 15-9 26 7m-909-49 11-8m-17 66 11-4 13 5m809 30 11-6 14 2" fill="none" stroke="#8c9e8f" stroke-width="1.5" stroke-opacity=".35" stroke-linecap="round"/>
    <path d="M301 234V69q0-31 33-31h99" fill="none" stroke="#101f26" stroke-width="12"/>
    <path d="M299 228V69q0-29 35-29h95" fill="none" stroke="#4e6463" stroke-width="2.5"/>
    <path d="M127 277h750v15H127Zm19 15h13v45h-13Zm696 0h13v46h-13Z" fill="#1c3039" stroke="#344d50" stroke-width="1.8"/>
    <path d="m105 266 57-37h676l63 37-24 12H127Z" fill="url(#s-yard-bench)" stroke="#627f75" stroke-width="1.6"/>
    <g class="yard-lamp-light">
      <path d="m412 52 44 0 317 185q40 21 8 35H162q-25-3 3-36Z" fill="url(#s-yard-cone)"/>
      <ellipse cx="452" cy="252" rx="352" ry="31" fill="url(#s-yard-light-pool)" clip-path="url(#s-yard-worktop)"/>
      <ellipse cx="433" cy="49" rx="48" ry="29" fill="url(#s-yard-halo)"/>
    </g>
    <path d="m407 48 8-16 29-3 15 19-6 6h-41Z" fill="#354746" stroke="#7e9383" stroke-width="2"/>
    <path class="yard-lamp-light" d="M413 51h39" stroke="#cde9b8" stroke-width="3" stroke-linecap="round"/>
    <path d="m420 36 7-2m20 6 2 3m-32 12v4m29-5v5" stroke="#977a67" stroke-width="1.6" stroke-linecap="round"/>
    <path d="m140 265 24-16m-9 20 34-1 8-3m52-34-31 33m171-14 11-5 19 1m61-15 5 10m-33 30 15-1m186-15 22-2 8-5m115 16 21 2m40-15 11 11m-581 25 25-.7m110 .7 8-.7m336 0 26-.7m75-4-17 4" fill="none" stroke="#b3c1a0" stroke-width="1.6" stroke-opacity=".34" stroke-linecap="round"/>
    <path d="m154 273 9-.2 5-2m68-13 22-2m315 10 13-1 8-6 9 3m186-27 16 1 7 3m-85 47 18 1m23-1 5-1" fill="none" stroke="#be8769" stroke-width="2.3" stroke-linecap="round" opacity=".65"/>
    <path d="M116 290v-14m0 9-9-11m778 19 4-17m30-3 9-21m-14 15-5-10m-683 54 4-14m-7 10-10-10" stroke="#7e9177" stroke-opacity=".59" stroke-width="2" fill="none"/>
  `, 'vignette-art yard-foreground');

  const junkObject = drawing => `<svg viewBox="0 0 160 130" aria-hidden="true" focusable="false">${drawing}</svg>`;

  const plant = junkObject(`
    <path d="m52 87 6 28q22 11 47 0l7-28Z" fill="#9b6f5b" stroke="#d1a383" stroke-width="2"/>
    <path d="m74 94-5 8 7 3-3 13m25-24-4 7 6 6-7 10" fill="none" stroke="#66483e" stroke-width="2.2"/>
    <path d="M51 87q-3-8 29-9 32 0 34 8l-8 5-6-3-6 4-12-3-10 4-7-4-7 2Z" fill="#5a4636" stroke="#bc8f71" stroke-width="2.4"/>
    <path d="m58 103 4 6m19 4 5 2m21-17-2 6m-47-22 7-1m-32 25 6 3-5 5-8-1Z" fill="none" stroke="#d2a487" stroke-width="1.7" stroke-linecap="round"/>
    <path d="M81 85q3-14 0-29" fill="none" stroke="#bccc95" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M82 68c-13-1-22-10-20-18 10 1 18 4 20 18Z" fill="#aeb881"/>
    <g class="plant-growth" data-growth="1"><path d="M81 73q6-14 19-18" fill="none" stroke="#b7c790" stroke-width="2.6"/><path d="M90 62q1-17 20-15-3 13-20 15Z" fill="#a6be86"/></g>
    <g class="plant-growth" data-growth="2"><path d="M82 61q2-14-7-25" fill="none" stroke="#b7c790" stroke-width="2.6"/><path d="M81 49q-17 0-24-12 14-5 24 12ZM84 53q6-16 25-16-4 13-25 16Z" fill="#c3cb8d"/></g>
    <g class="plant-growth" data-growth="3"><path d="M85 57q4-15 1-33" fill="none" stroke="#b7c790" stroke-width="2.6"/><path d="M87 32q-15-11-10-26 14 7 10 26ZM88 39q4-13 20-18-4 16-20 18Z" fill="#bbc88e"/></g>`);

  const screen = junkObject(`
    <path d="m63 39 15-27 8 4m3 24 17-23 4 2 4-7" stroke="#a7aea0" stroke-width="2.1" fill="none" stroke-linecap="round"/>
    <path d="m18 45 9-8 111 2 9 11-2 53-9 9H19l-8-10 1-47Z" fill="#77786d" stroke="#b4b9a3" stroke-width="2.5"/>
    <path d="m124 38-4 9 22 2-7-9m-122 53 11 1 5 8-10 6m98-1 4-8 15 2-8 8m-82 2-2 8H29l2-8m93 0 2 7h11l-4-8" fill="#98644f" stroke="#bd8b71" stroke-width="1.7"/>
    <path d="m15 58 11 2 5-7m79 52 5-7m-51-56 12 1m-62 28 7-4" stroke="#c6b69b" stroke-width="1.4" fill="none"/>
    <rect x="24" y="49" width="93" height="50" rx="12" fill="#193539" stroke="#303d3e" stroke-width="3"/>
    <rect class="crt-glow" x="27" y="52" width="87" height="44" rx="10" fill="#acd8a3"/>
    <path d="M30 58h80m-82 8h84m-84 8h84m-84 8h84m-81 8h77" stroke="#567466" stroke-opacity=".3"/>
    <path d="m94 52-9 11 4 4-12 5 2 8-8 5m15-19 8 4 10-1" stroke="#a2b8a0" stroke-opacity=".6" fill="none" stroke-width="1.2"/>
    <text class="crt-message" text-anchor="middle" x="71" y="71" fill="#173531" font-family="monospace" font-weight="bold" font-size="9"><tspan x="71">SECRET BASE</tspan><tspan x="71" dy="12">SIGNAL FOUND</tspan></text>
    <circle cx="132" cy="64" r="8" fill="#565a50" stroke="#c4c3a7" stroke-width="2"/>
    <path d="m130 59 3 8m-6 14h10m-10 5h8m-8 5h9" stroke="#313b3a" stroke-width="1.6" stroke-linecap="round"/>
    <circle cx="131" cy="99" r="2.2" fill="#bf8263"/>`);

  const controller = junkObject(`
    <path d="M88 70c-12-16-8-23 3-24 18-3 57 5 53-10-3-10-24-14-30-8-7 6 6 13 17 12m13-4 8-2m-8 2 5 4" fill="none" stroke="#898f81" stroke-width="2.8" stroke-linecap="round"/>
    <path d="m11 79 22-14 60-8 25 6 28 33-20 16-97 5-18-15Z" fill="#615969" stroke="#ada0aa" stroke-width="2.3"/>
    <path d="m11 79 18 19 96-7 20 5m-20-5 1 20m-97-13v19m89-54 7 17 9 2 4 7" fill="none" stroke="#a08e9b" stroke-width="1.7"/>
    <path d="M45 85V50m-7-1q-2-7 6-10l8 3-1 9-8 1Z" fill="#b39884" stroke="#c3b5a2" stroke-width="2.4"/>
    <path d="m34 86 11-5 10 5-7 5-10 1Z" fill="#929c91"/>
    <path d="m17 87 7 6-7 5m16 4 20-2-5 7-12 3m73-46 8 4-3 7-9-5" fill="#a5766b"/>
    <circle cx="77" cy="76" r="6" fill="#9cae9e" stroke="#c8c5b0" stroke-width="1.4"/>
    <circle class="controller-lamp" cx="101" cy="78" r="7" fill="#ec9e77" stroke="#ffd4ad" stroke-width="1.6"/>
    <path d="m60 103 15-1m-16 5 9-1m26-5 14-1m-10 5 8-.5m-38-42 8-1m18 26 10-1" stroke="#bbb1ae" stroke-width="1.3"/>`);

  const yardPictures = {
    plant,
    secretbase: screen,
    controllers: controller,
    uprooted: junkObject(`
      <path d="m24 96 16-14 29 2 14-14 30 4 25 15-3 20-34 9-24-5-14 5-37-9Z" fill="#796359" stroke="#a48c77" stroke-width="2"/>
      <path d="m27 95 36 5 15-8 27 5 29-9m-71 13 .3 17m38-22-.3 21m-70-12 21 4m60-3 14-2m-91-15 13-6 10 3m27-4 13-9m22 20 9 5" fill="none" stroke="#c19b83" stroke-width="1.5"/>
      <path d="M95 40q-16 10-14 32c2 12-6 14-20 17l-24 1m44-17c5 6 3 13 12 18l20 1 30 14M78 82l-13 21-23 8m39-26 5 13 12 12 18-2m-22-29 16 4 8 12m-53 8-5 10-13 5" fill="none" stroke="#b09b72" stroke-width="3.8" stroke-linecap="round"/>
      <path d="M95 45 84 39 87 29l10 4 8-2 4 5-11 11Z" fill="#9b9d74" stroke="#c5bf93" stroke-width="1.6"/>
      <path d="m24 116 12 2m90-1 11 2 9-4m-81-30 7-5" stroke="#bd9a81" stroke-width="1.6" fill="none"/>`),
    vampire: junkObject(`
      <path d="M31 58q-18 4-14 37 5 18 32 20m75-57q22 9 18 30l-12 25 10 7" fill="none" stroke="#5e6269" stroke-width="4" stroke-linecap="round"/>
      <path d="m34 59-3-19 23 13 23-7 11 5 32-14 5 21 8 13-14 23-19 1-7 22-13-23-10-3-8 26-10-24-14-5-8-14Z" fill="#756b75" stroke="#b5a4af" stroke-width="2.3" stroke-linejoin="round"/>
      <path d="m41 67 12-6 19 5-13 15-13-3Zm49 0 20-8 13 7-9 15-17-4Z" fill="#182c34" stroke="#9cabb0" stroke-width="2"/>
      <path d="m52 93 11 18 6-19m15 3 9 18 6-18" fill="#c5b69b" stroke="#c9bfa8" stroke-width="1.1"/>
      <path d="m32 44 9 13-6 8 7 7m80-22-9 6 1 6m-42-15 3 12 11 6-9 8 5 8m41 4-10 2-5 6m-54-44 7 4" fill="none" stroke="#cfac9e" stroke-width="1.5"/>
      <circle cx="109" cy="69" r="10.2" fill="#647574" fill-opacity=".45" stroke="#b7a37f" stroke-width="2"/>
      <path d="m113 62-7 11m15 4 6 4m-25-22 4 .5" stroke="#c6c4a1" stroke-width="1.5" stroke-linecap="round"/>
      <path d="m15 100 5 4-4 4-5-4m126 10 7-2 5 4-11 4" fill="#b28a75"/>`),
    realtime: junkObject(`
      <path d="m40 91 21-12 43-3 25 13 7 16-11 9-70 3-22-10Z" fill="#56645f" stroke="#a4aa92" stroke-width="2.2"/>
      <path d="m35 101 21 6 69-5 8-5m-77 10v10m59-28 9 5-6 4m-75 3 7 3m8 5 12-1m38 0 13-2" fill="none" stroke="#ad9076" stroke-width="2"/>
      <path d="m54 93 28-73 32 66-17 14-19 3Z" fill="#426f70" stroke="#a9bda0" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="m82 21-5 79 19-2ZM57 90 78 61l-.7 38Z" fill="#80af9f"/>
      <path d="m82 25 29 58-15 14-6-15 15-2Zm-23 64 18-14-3 21Z" fill="#91a88b"/>
      <path d="m72 48 8 12 8 4-3 12 8 4m-33 6 5-5 6 2m23-33 3 11 5 4" fill="none" stroke="#d1d6a7" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="m91 87 12-2m-43 11 8 2m-16 9-9-3-4 4m75 6-4-6 9 2m11-22-6 3 6 5" fill="none" stroke="#bd8364" stroke-width="2.3"/>
      <circle cx="124" cy="104" r="2" fill="#dcad76"/>`),
    grind: junkObject(`
      <path d="M55 40 42 32l-10 14 14 9m62-13 12-14 10 8-7 16M63 103l-7 16H43l7-22m52 5 9 17h14l-9-23" fill="#77665c" stroke="#b29c85" stroke-width="2.2"/>
      <path d="M88 43V29m-9 1 19-3m-62 6 15 8m65-9 10 10" fill="none" stroke="#c7b097" stroke-width="2.1" stroke-linecap="round"/>
      <circle cx="82" cy="76" r="38" fill="#766a58" stroke="#b6aa8d" stroke-width="3.1"/>
      <circle cx="81" cy="75" r="29" fill="#aaa88a" stroke="#524c4b" stroke-width="2.5"/>
      <path d="m81 50 .1 6m25 19h-6M81 94v6M57 75h5m19-1 5-15m-5 16-10 9" stroke="#463d3b" stroke-width="2.3" stroke-linecap="round"/>
      <path d="m107 58-15 5 4 7-13 7 2 10-10 9m13-24 9 6 10 1" fill="none" stroke="#6b645d" stroke-width="1.4"/>
      <path d="m49 53 7 3-8 14-3 1m60 33-11 4 2 3 11-3m13-61 5-6m-12 67 8 9m-75-9 6-6" fill="none" stroke="#b5775d" stroke-width="2.3" stroke-linecap="round"/>
      <circle cx="81" cy="75" r="2.5" fill="#8e5e51"/>`),
    cleanup: junkObject(`
      <path d="M52 93 113 21l8 4-61 73Z" fill="#8f8069" stroke="#c7b28e" stroke-width="2"/>
      <path d="m105 30 9 5m-13 .2 9 5m-12 0 8 5m-46 37 9 4m-7-1 28-34m-16 19 11-17" stroke="#535d56" stroke-width="1.8" stroke-linecap="round"/>
      <path d="m116 21 1-7 9-7-1 10 6 5-11 5m-64 62 13 6-5 12-17-8Z" fill="#8a8070" stroke="#c2ad88" stroke-width="1.7"/>
      <path d="M51 96q-9-2-19 11l-16 6 5 6 22-1 24 1 11-7-11-10-10-3Z" fill="#818979" stroke="#c0baa0" stroke-width="2.1"/>
      <path d="m48 101-7 8-15 6m25-13-7 13m11-12-5 14m9-14 1 14m3-12 8 9m-36-8 9-6m29 14 5-3" fill="none" stroke="#4f665e" stroke-width="1.8" stroke-linecap="round"/>
      <path d="m130 100 6-2 4 4-4 2-6-2m-7 17 3-3 7 2m-45-5 13-1 9 5 9-7" fill="none" stroke="#baa085" stroke-width="1.8"/>`),
    double: junkObject(`
      <path d="M42 85c-15 8-29 12-22 22 10 14 50-2 62-5 18-4 40 14 63 7 11-4 4-16-9-17l-24-2M33 87c-16-2-22 4-14 11 10 9 22 7 41 3l31-10" fill="none" stroke="#b0a28c" stroke-width="2.1" stroke-linecap="round"/>
      <path d="m27 56 28-9 13 12-11 48-27 8-13-9Z" fill="#716a72" stroke="#b5a6a7" stroke-width="2.2"/>
      <path d="m29 62 29-8-5 22-29 8Z" fill="#446769" stroke="#342f3b" stroke-width="1.8"/>
      <path d="m43 61-3 7 5 2-5 9m-11-8 8-2m9 1 6-2m-21 20 12-4m-15 8 19-5m-20 9 18-5m-21 9 17-4m-15 11 11-3" fill="none" stroke="#b6b8a3" stroke-width="1.55"/>
      <path d="m86 55 23 8 16 44-13 11-25-8-17-44Z" fill="#656e67" stroke="#abb3a0" stroke-width="2"/>
      <path d="m82 62 22 7 8 19-24-7Z" fill="#384e56" stroke="#303841" stroke-width="1.6"/>
      <path d="m92 65 7 10-2 5 7 3m-16-12 6 2m1 13 18 7m-16-2 20 8m-17-2 17 6m-15 0 11 4m-25 .2 7 4m17-42 5 13" stroke="#a6b19c" stroke-width="1.6" fill="none"/>
      <path d="m34 54-5-19 2-5m64 26 4-22 3-2m-83 59 3-9 7-2m79 35 5-5 6-1" stroke="#c59277" stroke-width="2" fill="none" stroke-linecap="round"/>`),
    goodday: junkObject(`
      <path d="M27 83q-13 15 2 25c24 17 83 14 102-5 8-8 5-16-3-24Z" fill="#725b55" stroke="#b39b80" stroke-width="2.1"/>
      <path d="M25 93c4 5 5 6 10 8m17 6 12 2m21 1 13-1m20-6 9-5" stroke="#c99b81" stroke-width="4.5"/>
      <path d="M23 86c3-14 25-27 56-27 19 1 43 7 51 17l-7 3 4 7 8-1-3 10c-11 13-42 21-73 17-21-2-38-13-36-26Z" fill="#a48069" stroke="#d2b596" stroke-width="2"/>
      <ellipse cx="78" cy="86" rx="37" ry="18" fill="#6f7d68" stroke="#c9b592" stroke-width="2"/>
      <path d="M55 92q25-16 49-1m-44 4q21-12 41-1m-30 4q12-5 23-2m-29-16 5 3m5-6 3 5m8-6-.5 5m10-4-3 6" fill="none" stroke="#c9c9a2" stroke-width="1.6" stroke-linecap="round"/>
      <path d="m33 76 9-5m6 35 10 2m58-38-8 4m-1 26 12-3m-87-8 8 4m80-13 6 7m-46-26 13 1-4 4" fill="none" stroke="#d6b99d" stroke-width="2.6"/>`),
    museum: junkObject(`
      <path d="m22 94 9-24 39-25 44 4 25 30-3 12 6 12-25 15-54-1-38-5-10-11Z" fill="#68766a" stroke="#a9ad93" stroke-width="2.2"/>
      <path d="m30 72 16 5-11 11m74-37-3 14 16-1m15 23-17 4 10 12-12 13m-91-7 18-10 15 3 8 13m-20-49 10 8m65 2 7 4m-54 29 13 1" fill="none" stroke="#a5a78f" stroke-width="1.6"/>
      <path d="M81 100c-21 2-37-8-31-24 6-18 30-24 47-14 17 10 14 35-5 41-14 4-30-4-30-14 0-8 8-16 17-16 10 0 17 6 14 15-2 5-12 8-17 3-4-5 2-10 7-8" fill="none" stroke="#bfaa86" stroke-width="6.3" stroke-linecap="round"/>
      <path d="m50 75 5 3m-3-9 7 4m1-11 4 5m3-9 4 6m6-8 .9 7m8-5-1 5m8-2-2 5m10-.6-5 5m11 1-6 2m8 5-7 1m5 6-6-2m3 8-6-3m1 11-4-5m-4 8-1-5m-8 4 1-5m-11 2 3-5" stroke="#87755e" stroke-width="1.45"/>`),
    oceanside: junkObject(`
      <path d="m51 90 17-47 21-3 31 14-4 38-22 25-44-7-12-11Z" fill="#4c6d6f" stroke="#9aafa1" stroke-width="2.3"/>
      <path d="m70 46-17 46 32 13 18-16 11-34m-30 50 10 12m-12-15 16-14 7-29-30-10" fill="#668888" stroke="#a6b9a7" stroke-width="1.6"/>
      <path d="m80 45 3-15 19 5 5 15m-5-15 8 13 3 .5 2-5-4-5m-69 59-19 11-8-1-6 7 4 3 11-2 5-6m96-26 11 16 12-3" fill="none" stroke="#9ea79a" stroke-width="2.4" stroke-linecap="round"/>
      <path d="m85 63-10 18 11-1-4 15 13-19-10 1 5-12Z" fill="#c4cb94" stroke="#537672" stroke-width="1.1"/>
      <path d="m66 56 7-4m-9 14 5-3m34 35 5-6 10-4m-64 15 13 3 5 6m41-50-6 11 5 3m-21-34 7 6" fill="none" stroke="#b58a72" stroke-width="2.4" stroke-linecap="round"/>
      <path d="m65 87 5 1m-7 3 5 2m33-33 2 4m10 22 3-4m-32 30 7 2" stroke="#bbc5a5" stroke-width="1.5" stroke-linecap="round"/>
      <circle cx="103" cy="69" r="2" fill="#cab17f"/>`)
  };

  const yardSlots = ['27%', '48%', '68%'];

  function experimentsMarkup() {
    return `<button type="button" class="yard-look" data-yard-approach>
      <svg viewBox="0 0 142 86" aria-hidden="true"><path d="M32 32v48m75-48v48" fill="none" stroke="#586f72" stroke-width="5"/><path d="M6 11h128v46H6Z" fill="#253d44" stroke="#789c9b" stroke-width="3"/><path d="M12 18h116v32H12Z" fill="#142c33" stroke="#507c7b"/><path d="m102 27 10 7-10 7" fill="none" stroke="#9bd7cf" stroke-width="2" stroke-linecap="round"/><circle cx="13" cy="14" r="2" fill="#d6a174"/><circle cx="127" cy="53" r="2" fill="#d6a174"/></svg>
      <span>Look closer</span>
    </button>
    <div class="vignette-window yard-closeup" data-yard-closeup hidden>
      <div class="vignette-field yard-field">
        ${yardBackground}
        <div class="yard-directions-layer" data-yard-directions></div>
        ${yardForeground}
        <div class="yard-objects" data-yard-objects></div>
        <button type="button" class="yard-lever" data-yard-shuffle aria-label="Pull lever for the next three objects">
          <svg viewBox="0 0 108 119" aria-hidden="true" focusable="false">
            <ellipse cx="53" cy="109" rx="49" ry="5" fill="#06161c" opacity=".66"/>
            <path d="m9 92 15-8h49l24 11-8 14H14Z" fill="#314a4b" stroke="#859b89" stroke-width="2"/>
            <path d="m10 96 10 6 65 1 11-7m-76 6v7m55-21 12 6-11 .5m-52-6 8-.2m-14 10 7-1 12 2" fill="none" stroke="#a2a78e" stroke-width="1.5"/>
            <circle cx="24" cy="93" r="2.7" fill="#c1b49a"/><circle cx="84" cy="98" r="2.7" fill="#b9a98e"/>
            <path d="M35 94V76l9-8 22 2 9 9v15l-14 7H44Z" fill="#516960" stroke="#adb6a0" stroke-width="2"/>
            <path d="m35 78 12 7 22 1 6-8m-28 7v14m-6-28 5 3 9-1m9 26 9-4" fill="none" stroke="#979a80" stroke-width="1.6"/>
            <path d="m18 106 11 1 4-4m30-33 4 4 5 1m-36 14 4 7" fill="none" stroke="#bd846c" stroke-width="2.3"/>
            <circle cx="58" cy="86" r="9" fill="#354446" stroke="#8b9583" stroke-width="1.4"/>
            <g class="yard-lever-arm">
              <path d="m54 86 6-57 7 .6-5 57q-4 5-8-.6Z" fill="#8c9990" stroke="#485e5b" stroke-width="2"/>
              <path d="m57 84 6-54m-4 41 3-8m-2-9 2-6" fill="none" stroke="#d0c4a4" stroke-width="1.5"/>
              <path class="yard-lever-knob" d="M51 27c-1-9 4-16 13-15 8 .5 13 7 12 15-1 7-7 10-13 10-8-.4-12-4-12-10Z" fill="#a66e58" stroke="#dbaf88" stroke-width="2"/>
              <path d="m54 28 5-3 8 2m-10-9 4-2 5 1m7 12-4 2m-15 0 4 2" fill="none" stroke="#e0b28c" stroke-width="1.5" stroke-linecap="round"/>
            </g>
            <circle class="yard-lever-led" cx="33" cy="95" r="2" fill="#9ea76f"/>
          </svg>
            <span class="yard-shuffle-label"><strong>SHUFFLE</strong><small>3 new finds ↻</small></span>
        </button>
        <p class="sr-only" data-yard-status role="status"></p>
      </div>
    </div>`;
  }

  function setupExperiments(root, popup) {
    const approach = root.querySelector('[data-yard-approach]');
    const closeup = root.querySelector('[data-yard-closeup]');
    const lever = root.querySelector('[data-yard-shuffle]');
    const objects = root.querySelector('[data-yard-objects]');
    const status = root.querySelector('[data-yard-status]');
    const catalog = window.experimentCatalog ?? ['plant', 'secretbase', 'controllers'].map(id => ({ id, ...previews[id] }));
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let deck = [];
    let lastBatch = [];
    let pullTimer;
    lever.hidden = catalog.length <= yardSlots.length;

    function shuffleDeck() {
      const cards = [...catalog];
      for (let index = cards.length - 1; index > 0; index--) {
        const other = Math.floor(Math.random() * (index + 1));
        [cards[index], cards[other]] = [cards[other], cards[index]];
      }
      const lastIds = new Set(lastBatch.map(card => card.id));
      return [...cards.filter(card => !lastIds.has(card.id)), ...cards.filter(card => lastIds.has(card.id))];
    }

    function addObject(entry, index) {
      const picture = yardPictures[entry.id];
      const item = document.createElement('button');
      item.dataset.experimentId = entry.id;
      item.type = 'button';
      item.className = 'yard-object';
      item.style.setProperty('--yard-slot', yardSlots[index]);
      item.setAttribute('aria-haspopup', 'dialog');
      item.setAttribute('aria-expanded', 'false');
      item.innerHTML = `${picture}<span class="yard-object-tag"></span>`;
      const tag = item.querySelector('.yard-object-tag');
      const label = ({ plant: 'Water the plant', secretbase: 'Switch on the TV', controllers: 'Test the controller' })[entry.id];
      tag.textContent = label ?? entry.title;
      if (label) item.setAttribute('aria-label', `${label} · ${entry.title}`);

      let press = 0;
      item.addEventListener('click', event => {
        let line;
        if (entry.id === 'plant') {
          press = Math.min(3, press + 1);
          item.querySelector(`[data-growth="${press}"]`).classList.add('plant-grown');
          line = ['A new leaf.', 'Two more leaves.', 'The roots have soaked up the water.'][press - 1];
        } else if (entry.id === 'controllers') {
          const lamps = [
            { color: '#c1e097', name: 'green' }, { color: '#e6a5df', name: 'pink' },
            { color: '#9cdedc', name: 'blue' }, { color: '#ec9e77', name: 'amber' }
          ];
          const lamp = lamps[press % lamps.length];
          press++;
          item.querySelector('.controller-lamp').style.fill = lamp.color;
          line = `The light turns ${lamp.name}.`;
        } else if (entry.id === 'secretbase') {
          item.classList.add('has-signal');
          line = 'A hidden signal comes through.';
        }
        popup.project(item, entry.id, { side: 'above', preview: { ...entry, picture }, focus: event.detail === 0, line });
      });
      objects.append(item);
    }

    function showBatch() {
      popup.close();
      if (!deck.length) deck = shuffleDeck();
      lastBatch = deck.splice(0, yardSlots.length);
      objects.replaceChildren();
      lastBatch.forEach(addObject);
      status.textContent = `On the bench: ${lastBatch.map(card => card.title).join(', ')}.`;
    }

    function finishPull() {
      clearTimeout(pullTimer);
      pullTimer = undefined;
      lever.classList.remove('is-pulling');
      lever.removeAttribute('aria-disabled');
      showBatch();
    }

    approach.addEventListener('click', event => {
      approach.hidden = true;
      closeup.hidden = false;
      root.dispatchEvent(new CustomEvent('portfolio-on-foot',{bubbles:true}));
      showBatch();
      root.dispatchEvent(new CustomEvent('portfolio-yard-ready', { bubbles: true }));
      if (event.detail === 0) objects.querySelector('button')?.focus({ preventScroll: true });
    });
    lever.addEventListener('click', () => {
      if (pullTimer) return;
      if (root.dataset.motion === 'false' || reducedMotion.matches) {
        showBatch();
        return;
      }
      lever.classList.add('is-pulling');
      lever.setAttribute('aria-disabled', 'true');
      pullTimer = window.setTimeout(finishPull, 370);
    });
    return {
      pause() { if (pullTimer) finishPull(); },
      destroy() { clearTimeout(pullTimer); }
    };
  }

  const previews = {
    hotpot: {
      title: 'Hot Pot For One',
      text: 'A quiet cooking game about spending Christmas away from home and making yourself a meal.',
      picture: '<svg viewBox="0 0 180 108" aria-hidden="true"><rect width="180" height="108" fill="#603c39"/><path d="M0 75h180v33H0Z" fill="#906248"/><path d="M16 12h47v38H16Z" fill="#27344b" stroke="#a78570" stroke-width="3"/><path d="M39 12v38M16 31h47" stroke="#a78570" stroke-width="2"/><path d="M76 48c-5-8 7-9 3-19m17 16c5-9-7-9-3-18m18 20c-2-7 7-9 4-14" fill="none" stroke="#ffd5ad" stroke-width="2" stroke-linecap="round"/><path d="M60 60H49v13h15m68-13h12v13h-16M59 61h75l-11 24H69Z" fill="#d68b68" stroke="#c17454" stroke-width="3"/><ellipse cx="97" cy="60" rx="38" ry="9" fill="#ecac79"/><ellipse cx="97" cy="60" rx="31" ry="6" fill="#9d5041"/><path d="m79 61 7-4 5 3m8 1 6-4 7 4" stroke="#b6c88d" stroke-width="3" stroke-linecap="round"/></svg>'
    },
    nothing: {
      title: 'Nothing to See Here!',
      text: 'A card game about awkward situations, improvised stories, and unlikely excuses.',
      picture: window.caughtRoomArt.thumbnail
    },
    behemoth: {
      title: 'Skydance’s BEHEMOTH',
      text: 'I owned the Dredstag boss encounter from alpha through ship, refining its pacing and readability in VR.',
      picture: '<svg viewBox="0 0 180 108" aria-hidden="true"><rect width="180" height="108" fill="#a87757"/><path d="M0 74q54-23 103 0t77-9v43H0Z" fill="#5b4740"/><path d="M22 87 17 8m5 50L7 33m13 14 15-19m122 61 8-78m-4 39 12-19" fill="none" stroke="#523b36" stroke-width="4" stroke-linecap="round"/><path d="M83 63c-1-10 6-16 16-16l13 10-5 19 12 16H74l10-16Zm4-8-13-14-2-20m4 25-15-10m10-9-9-10m43 39 12-16 7-20m-9 23 13-6m-6-10 12-12" fill="#322b30" stroke="#322b30" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M90 63h3m9 0h3" stroke="#e9c98a" stroke-width="2" stroke-linecap="round"/></svg>'
    },
    plant: {
      title: 'Realistic Plant-Growing Simulator',
      text: 'A solo experiment about observing a plant and waiting for it to grow.',
      picture: plant
    },
    secretbase: {
      title: 'Secret Base',
      text: 'A small game about finding your way into a secret base in the woods.',
      picture: screen
    },
    controllers: {
      title: 'Alt-Controller Games',
      text: 'A collection of games built around physical inputs and unusual controllers.',
      picture: controller
    }
  };

  function stationPopup(root, options) {
    const element = root.querySelector('.station-popover');
    const content = root.querySelector('.station-popover-content');
    const closeButton = root.querySelector('[data-preview-close]');
    const discovered = new Set();
    let anchor;
    let preferredSide;
    let projectId;
    let afterClose;

    function position() {
      if (!anchor || element.hidden) return;
      const stationRect = root.getBoundingClientRect();
      const objectRect = anchor.getBoundingClientRect();
      const x = objectRect.left - stationRect.left;
      const y = objectRect.top - stationRect.top;
      const cx = x + objectRect.width / 2;
      const cy = y + objectRect.height / 2;
      const inCar=!root.closest('.on-foot');
      const wheel=document.querySelector('.steering-wheel')?.getBoundingClientRect();
      const availableHeight=root.classList.contains('vignette-behemoth')&&inCar&&wheel
        ? Math.min(stationRect.height*.8,wheel.top-stationRect.top-12)
        : stationRect.height*(inCar?.8:1);
      element.style.maxHeight=`${Math.max(120,availableHeight-24)}px`;
      const width = element.offsetWidth;
      const height = element.offsetHeight;
      const margin = 12;
      const gap = 12;
      const left = x - width - gap;
      const right = x + objectRect.width + gap;
      const above = y - height - gap;
      const below = y + objectRect.height + gap;
      const maxLeft = stationRect.width - width - margin;
      const visibleHeight = availableHeight;
      const maxTop = visibleHeight - height - margin;
      if (preferredSide === 'center') {
        element.style.left = `${Math.max(margin,(stationRect.width-width)/2)}px`;
        element.style.top = `${Math.max(margin,(visibleHeight-height)/2)}px`;
        element.dataset.side = 'center';
        return;
      }
      const positions = {
        above: { x: cx - width / 2, y: above, fits: above >= margin },
        below: { x: cx - width / 2, y: below, fits: below <= maxTop },
        left: { x: left, y: cy - height / 2, fits: left >= margin },
        right: { x: right, y: cy - height / 2, fits: right <= maxLeft }
      };
      const side = [preferredSide, 'above', 'left', 'right', 'below'].find(key => positions[key].fits) ?? 'above';
      const clampedX = Math.max(margin, Math.min(maxLeft, positions[side].x));
      const clampedY = Math.max(margin, Math.min(maxTop, positions[side].y));
      element.style.left = `${clampedX}px`;
      element.style.top = `${clampedY}px`;
      element.style.setProperty('--tip-x', `${Math.max(17, Math.min(width - 17, cx - clampedX))}px`);
      element.style.setProperty('--tip-y', `${Math.max(17, Math.min(height - 17, cy - clampedY))}px`);
      element.dataset.side = side;
    }

    function close(restoreFocus = false) {
      if (element.hidden) return;
      const formerAnchor = anchor;
      const onClose=afterClose;afterClose=null;
      anchor?.setAttribute('aria-expanded', 'false');
      element.hidden = true;
      anchor = null;
      projectId = null;
      if (restoreFocus) formerAnchor?.focus({ preventScroll: true });
      options.onPopupChange?.(false);
      onClose?.();
    }

    function open(target, config, id) {
      if (anchor?.matches('button') && anchor !== target) anchor.setAttribute('aria-expanded', 'false');
      anchor = target;
      afterClose=config.onClose;
      preferredSide = config.side;
      element.classList.toggle('station-centered', preferredSide === 'center');
      projectId = id;
      if (target.matches('button')) target.setAttribute('aria-expanded', 'true');
      element.hidden = false;
      options.onPopupChange?.(true);
      position();
      if (config.focus) (content.querySelector('[data-station-details]') ?? closeButton).focus({ preventScroll: true });
    }

    function say(target, line, config) {
      element.setAttribute('aria-label', 'Scene dialogue');
      element.classList.add('station-dialogue-popup');
      closeButton.setAttribute('aria-label', 'Close dialogue');
      content.innerHTML = '<p data-scene-dialogue role="status"></p>';
      content.firstElementChild.textContent = line;
      open(target, config);
    }

    function project(target, id, config) {
      const info = config.preview ?? previews[id];
      const meta = window.portfolioPreviewData?.[id];
      element.setAttribute('aria-label', info.title);
      element.classList.remove('station-dialogue-popup');
      closeButton.setAttribute('aria-label', 'Close project preview');
      content.innerHTML = `<div class="station-preview-image" data-preview-art="${id}">${info.picture}</div>
        <h2>${info.title}</h2>
          <ul class="project-tags" aria-label="Project type, platform and tools">${(meta?.tags||[]).map(tag=>`<li>${tag}</li>`).join('')}</ul>
        ${config.line ? `<p class="station-preview-reaction" role="status">${config.line}</p>` : ''}
          <p>${meta?.text||info.text}</p>
        <button type="button" data-station-details="${id}">Read project <span aria-hidden="true">→</span></button>`;
      open(target, config, id);
      if (!discovered.has(id)) {
        discovered.add(id);
        options.onDiscover?.(id);
      }
    }

    function escape(event) {
      if (event.key !== 'Escape' || element.hidden || document.querySelector('dialog[open]')) return;
      event.preventDefault();
      event.stopPropagation();
      close(true);
    }

    const observer = new ResizeObserver(position);
    observer.observe(root);
    observer.observe(element);
    closeButton.addEventListener('click', () => close(true));
    element.addEventListener('click', event => {
      if (projectId && event.target.closest('[data-station-details]')) options.onDetails?.(projectId);
    });
    document.addEventListener('keydown', escape);
    return {
      say,
      project,
      close,
      isAnchoredTo: target => target === anchor,
      destroy() {
        observer.disconnect();
        document.removeEventListener('keydown', escape);
      }
    };
  }

  const stations = {
    hotpot: {
      title: 'Hot Pot For One',
      markup: hotpotMarkup,
      setup: setupHotpot
    },
    nothing: {
      title: 'Nothing to See Here!',
      markup: houseMarkup,
      setup: setupHouse
    },
    behemoth: {
      title: 'Something is moving.',
      markup: behemothMarkup,
      setup: setupBehemoth
    },
    experiments: {
      title: 'The Experimental Detours',
      markup: experimentsMarkup,
      setup: setupExperiments
    }
  };

  function destroy() {
    activeStation?.cleanup?.destroy?.();
    activeStation?.popup.destroy();
    activeStation?.root.remove();
    activeStation = null;
  }

  function mount(id, container, options = {}) {
    destroy();
    const station = stations[id];
    if (!station || !container) return null;

    const root = document.createElement('section');
    root.className = `journey-vignette vignette-${id}`;
    root.dataset.motion = String(options.motion !== false);
    root.setAttribute('aria-labelledby', 'journey-vignette-heading');
    root.innerHTML = `
      <h1 class="sr-only" id="journey-vignette-heading" tabindex="-1">${station.title}</h1>
      ${station.markup()}
      <section class="station-popover" role="dialog" hidden>
        <button type="button" class="station-popover-close" data-preview-close aria-label="Close preview">×</button>
        <div class="station-popover-content"></div>
      </section>`;
    container.replaceChildren(root);

    const popup = stationPopup(root, options);
    activeStation = { root, popup, cleanup: station.setup(root, popup, options.motion !== false) };
    return root;
  }

  function setMotion(motion) {
    if (!activeStation) return;
    activeStation.root.dataset.motion = String(motion);
    if (!motion) activeStation.cleanup?.pause?.();
  }

  window.portfolioStations = { mount, destroy, setMotion, previewArtwork: id => id==='experiments' ? `<div class="stop-object-montage">${plant}${screen}${controller}</div>` : previews[id]?.picture || yardBackground, closePreview: () => activeStation?.popup.close() };
}());
