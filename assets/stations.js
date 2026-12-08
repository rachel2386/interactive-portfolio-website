(function () {
  'use strict';

  let activeStation;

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

  const hotPotExterior = `<svg class="vignette-art" viewBox="0 0 1440 848" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="apt-window-glow">
        <stop stop-color="#eda777" stop-opacity=".28"/>
        <stop offset="1" stop-color="#eda777" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <path fill="#263951" d="M0 0h1440v848H0Z"/>
    <path fill="#30455d" d="M0 360 509 198l931 68v582H0Z"/>
    <path fill="#3e576d" d="M0 520 440 419l1000 85v344H0Z"/>
    <circle cx="240" cy="182" r="31" fill="#c3d2ce"/>
    <path fill="#34495e" d="M0 374 82 349v-35h89v17l51-12 51 24v52l74-38 81 10v299H0Z"/>
    <path fill="#2d3c52" d="m0 470 134-50 116 11v-74h77v85l91-11v291H0Z"/>
    <path fill="#728798" d="m0 468 133-54 120 13 3 8-120-10-136 49Zm260-116h79l-9 8h-70Z"/>
    <path fill="#b69c86" d="M52 495h12v18H52Zm39-15h12v19H91Zm201-94h10v16h-10Z"/>

    <path fill="#493e49" d="m350 263 227-151v556L350 719Z"/>
    <path fill="#62515b" d="m577 112 719 46v565l-719-55Z"/>
    <path fill="#3b3444" d="m1296 158 144 80v513l-144-28Z"/>
    <path fill="#706471" d="m339 263 238-169 723 52 140 82v12l-147-74-717-43-226 151Z"/>
    <path fill="#a4aab4" d="m339 262 237-173 725 52 139 81v7l-145-76-718-49-230 162Z"/>
    <path fill="#74606b" d="m577 270 719 34v10l-719-34Zm0 157 719 38v8l-719-35Zm0 157 719 44v9l-719-44Z"/>
    <path fill="#594b59" d="m350 410 227-140v10L350 418Zm0 129 227-112v11L350 547Zm0 123 227-78v9L350 670Z"/>
    <path fill="#344052" d="m402 327 59-33v70l-59 31Zm105-63 48-24v74l-48 23Zm-105 218 59-30v65l-59 25Zm104-51 49-24v69l-49 19Z"/>
    ${[0,1,2].flatMap(row => [0,1,2,3].map(column => {
      if (row === 1 && column === 1) return '';
      const x = 623 + column * 162;
      const y = 164 + row * 155 + column * 9;
      return `<path fill="#77616a" d="M${x} ${y}l106 6v100l-106-6Z"/>
        <path fill="#354456" d="M${x + 7} ${y + 8}l92 5v82l-92-5Z"/>
        <path fill="#425269" d="M${x + 62} ${y + 11}l37 2v48l-37 17Z"/>
        <path stroke="#534958" stroke-width="5" d="M${x + 53} ${y + 10}v82m-46-31 92 5"/>
        <path fill="#a3a6af" d="M${x - 4} ${y + 98}l113 6v5l-113-5Z"/>`;
    })).join('')}
    <ellipse cx="839" cy="389" rx="245" ry="209" fill="url(#apt-window-glow)"/>
    <path fill="#a47f71" d="m785 325 106 6v100l-106-6Z"/>
    <path fill="#efb785" d="m793 333 90 5v85l-90-5Z"/>
    <path fill="#ffc991" d="m800 338 72 5-11 62-49 6Z"/>
    <path fill="#b27964" d="m793 333 21 1-7 40-14 40Zm90 5-16-1 6 48 10 31Z"/>
    <path fill="#836052" d="m807 404 62 3v8l-62-4Zm11-6 7-4 23 1 7 4-7 7-24-1Z"/>
    <path stroke="#fff0ca" stroke-width="2" fill="none" d="M831 392c-7-6 7-7 2-14m8 14c5-4-3-7 1-11"/>
    <path stroke="#986a5c" stroke-width="4" d="M837 335v86"/>
    <path fill="#d6cbc7" d="m780 424 117 6v6l-117-5Z"/>
    <path fill="#514750" d="m800 666 1-54 66 4v55Z"/>
    <path fill="#344251" d="m809 663 1-45 48 3v46Z"/>
    <path fill="#718392" d="m0 699 213-11 137 24 228-55 718 56 144 28v107H0Z"/>
    <path fill="#a8b1ba" d="m0 701 213-15 137 24 229-56 713 55 148 30v14l-149-32-709-56-232 56-135-25-215 17Z"/>
    <path fill="#46596d" d="m0 759 360-9 225-33 710 42 145 26v63H0Z"/>
    <path fill="#657b8d" d="m0 748 360-9 225-30 710 42 145 25v9l-145-26-710-42-225 33-360 9Z"/>
    <path fill="#344050" d="M306 707V485l9-4h55l-3 7h-46l-6 9v209Z"/>
    <path fill="#d4ac8e" d="M348 488h22l-3 6h-18Z"/>
    <path fill="#e2b38c" opacity=".14" d="m350 494 17 0 65 229-125 16-43-8Z"/>
    <g fill="#d8e1e1">
      ${Array.from({ length: 106 }, (_, index) => {
        const x = (index * 307 + index * index * 17) % 1440;
        const y = (index * 61 + index * index * 13) % 848;
        const size = index % 10 === 0 ? 3 : 1 + index % 3 / 2;
        return `<path opacity="${.3 + (index % 5) * .11}" d="M${x} ${y}h${size * 1.6}l-${size / 2} ${size}h-${size * 1.6}Z"/>`;
      }).join('')}
    </g>
  </svg>`;

  const hotPotArt = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 848" class="vignette-art" aria-hidden="true" focusable="false">
    <defs>
      <clipPath id="station-hotpot-window"><path d="M124 166 447 183v253L124 450Z"/></clipPath>
    </defs>
    <path fill="#22232a" d="M0 0h1440v848H0Z"/>
    <path fill="#413534" d="M0 77 488 122h853v439H488L0 646Z"/>
    <path fill="#523d35" d="M488 122h853v439H488Z"/>
    <path fill="#312b30" d="M1341 122 1440 89v540l-99-68Z"/>
    <path fill="#362d31" d="m0 646 488-85h853l99 68v219H0Z"/>
    <path fill="#2b282d" d="m0 0 1440 0v89l-99 33H488L0 77Z"/>
    <path fill="#322c31" d="M0 631 488 550h853l99 66v13l-99-68H488L0 646Z"/>
    <path d="m683 560-138 288m283-288-34 288m179-288 99 288m62-288 184 288M0 736l488-142h898" fill="none" stroke="#503c38" stroke-width="2" opacity=".55"/>

    <g clip-path="url(#station-hotpot-window)">
      <path fill="#3a5a72" d="M100 155h370v307H100Z"/>
      <path fill="#4e7186" d="M100 264 470 199v263H100Z"/>
      <path fill="#688a9a" d="M100 362 470 313v149H100Z"/>
      <circle cx="213" cy="233" r="26" fill="#bdc9c6"/>
      <path fill="#567487" d="m99 353 64-37 44 21 55-64 35 19 66-48 106 75v144H99Z"/>
      <path fill="#293f53" d="m101 383 30-14v-26h44v32l42-19 27 12v-31h38v44l36-15v-36h42v24l33-9v-40h39v54l35-22v125H101Z"/>
      <path fill="#536c7a" d="m112 401 100-12 115 6 134-25v92H112Z"/>
      <path fill="#8fabb2" d="m112 417 79-15 100 9 168-16v67H112Z"/>
      <path fill="#d8d9cb" d="m137 388 58-13 51 1 44 12-36 4-65-7-52 10Zm195-17 52-11 60 4-47 5-55 9Z"/>
      <path d="M154 355v9m10-9v9m91-19v9m13-9v9m62-14v9m80-31v9m12-9v9" stroke="#d2ae7b" stroke-width="5"/>
      <path d="M149 201h2m25 50h4m58-61h3m6 55h3m62-42h4m58 10h2m45 43h4m-28 18h2m-102-28h4m-83 30h2m-100-3h5m37 36h3m54-12h4m44 27h3m49-50h3m31 41h4m43 44h3m-147 16h5m-104-22h3m-30 33h4m88 24h3m84-22h4m66 28h3" fill="none" stroke="#dce0d5" stroke-width="3"/>
      <path fill="#bdcbd0" opacity=".16" d="m116 170 71 3 119 285h-47Zm153 12 33 3 116 272h-27Z"/>
    </g>
    <path fill="#705b53" d="m109 151 353 21v276l-353 18Zm15 15v284l323-14V183Z" fill-rule="evenodd"/>
    <path fill="#534c49" d="m275 172 10 1v278l-10 1ZM119 309l333 4v9l-333-3Z"/>
    <path fill="#a18a76" d="m104 456 357-17 16 8-357 21-16-3Z"/>
    <path fill="#52616a" opacity=".23" d="m123 467 338-19 131 122-99 11L0 635v-41Z"/>

    <path fill="#483531" d="M1066 140h237v419h-237Z"/>
    <path fill="#5d4135" d="M1080 157h209v399h-209Z"/>
    <path fill="#684838" d="M1093 171h183v146h-183Zm0 162h183v211h-183Z"/>
    <path fill="#4d3933" d="M1104 182h161v124h-161Zm0 162h161v188h-161Z"/>
    <path fill="#a07851" d="M1108 357h6v26h-6Z"/>
    <path fill="#d99959" opacity=".13" d="m711 197 108-2 262 373 121 200H356l99-207Z"/>
    <path fill="#d3985b" opacity=".17" d="m711 197 108-2 183 366 126 171H414l116-171Z"/>
    <path fill="#a37350" opacity=".26" d="m530 561 472 0 126 171-133 42H480l-66-42Z"/>
    <path d="M765 0v156" stroke="#30262a" stroke-width="5"/>
    <path fill="#7e4e38" d="m744 151 40-1 29 21 20 27-132 2 19-28Z"/>
    <path fill="#b8794a" d="m744 151 40-1 29 21 20 27-68-9-64 11 19-28Z"/>
    <path fill="#f8c68a" d="m701 199 64-10 68 9-24 12h-82Z"/>
    <path fill="#ffe2ac" d="M739 199h57l-11 5h-40Z"/>

    <path fill="#30252a" d="m1136 598 133-28 135 52-48 27-188-22Z"/>
    <path fill="#584143" d="m1192 566 110-5 24 33-23 25h-108l-17-25Z"/>
    <path fill="#4c3837" d="M1238 529h16v59h-16Z"/>
    <path fill="#303f3a" d="m1247 245-56 114 19-2-52 75 25-2-73 105 86 28 97-9 78-26-63-101 27 5-49-77 17 6Z"/>
    <path fill="#465547" d="m1247 245-56 114 43-7-76 80 52-4-100 107 86 28 44-26-22-75 37-43-19-10 24-51Z"/>
    <path fill="#394a41" d="m1236 409 19 10-37 43 22 75 30 20 101-29-63-101 27 5-49-77-26 3Z"/>
    <path d="m1203 349 42 22 53-9m-126 70 63 26 91-35m-190 97 65 21 66 1 83-28" fill="none" stroke="#a58457" stroke-width="2"/>
    <path fill="#dfb575" d="m1247 224 5 13 15 2-12 9 3 14-11-8-12 8 4-14-12-9 15-2Z"/>
    <g fill="#b87262">
      <circle cx="1216" cy="356" r="7"/><circle cx="1258" cy="370" r="7"/><circle cx="1203" cy="449" r="8"/><circle cx="1293" cy="442" r="7"/><circle cx="1313" cy="523" r="8"/><circle cx="1245" cy="543" r="6"/><circle cx="1156" cy="527" r="6"/>
    </g>
    <g fill="#e7b670">
      <circle cx="1242" cy="369" r="4"/><circle cx="1285" cy="367" r="4"/><circle cx="1186" cy="439" r="4"/><circle cx="1221" cy="455" r="4"/><circle cx="1271" cy="449" r="4"/><circle cx="1310" cy="434" r="4"/><circle cx="1174" cy="532" r="4"/><circle cx="1209" cy="541" r="5"/><circle cx="1276" cy="539" r="4"/><circle cx="1338" cy="520" r="4"/>
    </g>

    <path fill="#32282c" d="m388 683 174-38 399-15 102 57-101 55-389 29-149-24Z"/>
    <path fill="#60443b" d="m618 552 22-115 104-12 38 117-16 3-34-97-77 8-19 99Z"/>
    <path fill="#755746" d="m639 468 108-8 5 15-116 10Z"/>
    <path fill="#5e4340" d="m607 619-17 112h16l27-104Zm232 18 15 113h18l-6-118Zm78-82 17 99h15l-3-101Z"/>
    <path fill="#69463b" d="m448 571 91 73 406-3 100-71-110-44-362 1Z"/>
    <path fill="#ad7857" d="m448 564 125-45 362-1 110 44-100 61-406 3Z"/>
    <path fill="#c18a63" d="m448 564 125-45 362-1 48 19-28 52-360 24-56 13Z"/>
    <path fill="#593b35" d="m539 626 406-3 100-61v16l-100 64-406 2-91-66v-14Z"/>
    <path fill="#875c49" d="m936 587 76-16-48 25-85 7Z"/>
    <path fill="#704c40" d="m530 584 76-1 36 17-79 8Z"/>
    <path fill="#735449" d="m647 607 3-3 101-11 2 4Zm16 5 3-3 91-5 2 4Z"/>
  </svg>`;

  function hotpotMarkup() {
    return `<button type="button" class="hotpot-look-up" data-hotpot-approach><span aria-hidden="true">↑ </span>Look up</button><div class="vignette-window hotpot-exterior" data-hotpot-exterior hidden><div class="vignette-field hotpot-field">${hotPotExterior}<div class="vignette-objects apartment-entry">
      <button type="button" class="hotpot-entrance" data-hotpot-entrance aria-label="Look inside the lit apartment window"><span>Look inside</span></button>
    </div></div></div>
    <div class="vignette-window hotpot-dining" data-hotpot-dining hidden><div class="vignette-field hotpot-kitchen-field">${hotPotArt}<div class="kitchen-directions-layer" data-kitchen-directions></div><div class="vignette-objects">
      ${ingredients.map(ingredient => `<button type="button" class="vignette-ingredient" data-ingredient="${ingredient.id}" aria-label="Add ${ingredient.name.toLowerCase()} to the hot pot">
        <svg class="ingredient-plate" viewBox="0 0 68 26" aria-hidden="true"><path fill="#94664e" d="m5 12 55-1 7 6-11 6H15L1 18Z"/><path fill="#eed0a5" d="m4 12 9-6 42-1 9 6-8 7-43 1Z"/><path fill="#cd9e76" d="m12 12 8-4h31l6 4-8 3H21Z"/></svg>
        <svg class="ingredient-food" viewBox="0 0 58 48" aria-hidden="true">${ingredient.art}</svg><span class="ingredient-label">+ ${ingredient.name}</span>
      </button>`).join('')}
      <div class="vignette-pot" data-vignette-pot tabindex="-1" role="img" aria-label="Hot pot — add all three ingredients">
        <svg viewBox="0 0 160 124" aria-hidden="true">
          <g class="pot-steam" fill="none" stroke="#ffdfb0" stroke-width="3.2" stroke-linecap="round">
            <path d="M55 57c9-10-11-15-5-26 3-5 7-5 7-11"/>
            <path d="M79 53c-7-13 13-18 5-33-3-5-5-7-4-12"/>
            <path d="M105 57c-8-9 9-14 7-23-1-4-6-7-5-13"/>
          </g>
          <path fill="#9d664c" d="m15 108 31-9 72 1 28 11-39 9-65-1Z"/>
          <path fill="#503d39" d="m30 98 101 1-8 14-20 5H54l-19-7Z"/>
          <path fill="#353137" d="m32 78-17-2-5 4 7 10 21 2v-6l-17-3Zm96 1 17-3 5 4-7 10-21 2v-6l17-3Z"/>
          <path d="M28 74h104l-12 27-15 7H54l-16-8Z" fill="#312f32"/>
          <path d="M28 74h52v34H54l-16-8Z" fill="#695049"/>
          <ellipse cx="80" cy="74" rx="52" ry="14" fill="#dcc090"/>
          <ellipse cx="80" cy="74" rx="44" ry="10" fill="#ac6650"/>
          <path d="m45 75 15-3 15 3 12-4 21 3m-15 5 16-2 10 1" fill="none" stroke="#e0a36b" stroke-width="1.4"/>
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

  const nothingExterior = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 848" preserveAspectRatio="xMidYMid slice" class="vignette-art" aria-hidden="true" focusable="false">

    <path fill="#f4e7d0" d="M0 0h1440v848H0z"/>
    <path fill="#e9dfc9" d="M0 270l490-7 392 15 558-24v260H0z"/>
    <circle fill="#fff4ce" cx="163" cy="104" r="35"/>
    <path fill="#fff5df" d="m370 116 92-4 34-12 79 6 29 13 91 5-23 9-268-2zm553 69 81-7 46-13 69 7 22 13 95 4-25 12-279-4z"/>
    <path fill="#a6b9ae" d="m0 335 104-12 92 13 125-10 91 15 104-14 92 10 118-12 104 9 106-13 70 18 119-8 102 8 113-17v138H0z"/>
    <path fill="#8da496" d="M0 357l89-11 125 9 128-13 106 15 87-10 131 17 97-13 123 5 155-14 119 17 141-17 139 13v91H0z"/>
    <path fill="#a6af9c" d="m0 353 195-14 134 15 167-13 344 24 237-17 363 30v470H0z"/>

    <g transform="translate(-151 251) scale(1.75 1.5)">
      <path fill="#a19b9b" d="m0 71 33-8 8 21-6 66H0z"/>
      <path fill="#c3b4ac" d="m35 78 158 7v65H35z"/>
      <path fill="#ab959a" d="m-9 77 58-47 147 27 21 31-171-8z"/>
      <path fill="#7c7c88" d="m-9 77 58-47-12 50z"/>
      <path fill="#d9d5be" d="m57 101 32 1v15l-32-1z"/>
      <path fill="#6a566a" d="m112 99 26 2v47h-26z"/>
    </g>
    <path fill="#aaa993" d="m0 420 211-11 337 33 333-24 292 33 267-17v414H0z"/>
    <path fill="#ded5b5" d="m0 517 212-39 353 5 164-6-190 39-307-16L0 551z"/>
    <path fill="#c7c6a8" d="m0 606 276-47 116 33-134 22L0 721zm760-23 277-80 249 12 154-12v202l-292 6z"/>
    <path fill="#bbae9d" d="m0 756 515-257 212-13 120 14L530 848H0z"/>
    <path fill="#e5d2b1" d="m0 766 532-260 222-16 89 11L494 848H0z"/>
    <path fill="#99828b" d="m63 735 56-27 415-8-32 32zm171-87 43-21 346-18-18 19z"/>
    <path fill="#846776" d="m853 537 199-30 388 92v155l-278-127-354-47z"/>
    <path fill="#927b88" d="m1130 663 310 99v86h-121l-155-103-179-63z"/>
    <g transform="translate(-817 -182) scale(1.59)">
    <path fill="#846776" d="m731 416 237-17 412 36 60 64-248 26-441-64-76-27z"/>
    <path fill="#846776" d="m755 329 129 14 19 109-154-25z"/>
    <path fill="#a97178" d="m753 369 121 8v69l-123-19z"/>
    <path fill="#684f62" d="m753 377 123 11v17l-123-18z"/>
    <path fill="#72586a" d="m769 392 77 8v13l-77-11z"/>
    <path fill="#d09b8e" d="m871 344 397-25 98 33v108l-495-12z"/>
    <path fill="#f8e7cc" d="m897 369 305-14v103l-305-11z"/>
    <path fill="#d09b8e" d="m1202 355 164-9v114l-164-2z"/>
    <path fill="#a97178" d="m897 438 469 13v12l-469-13z"/>
    <path fill="#967584" d="m897 369 310-20 159-3v24l-480 13z"/>
    <path fill="#846776" d="m897 383 305-13-305 37z"/>
    <path fill="#f0dbc1" d="m1175 375 24-3v77l-24-1z"/>
    <path fill="#6a5166" d="m733 348 125-56 326 42-287 43z"/>
    <path fill="#a97178" d="m858 292 393 12 132 27-497 35z"/>
    <path fill="#d8b7ac" d="m858 292 393 12 132 27-500 24z"/>
    <path fill="#5c4759" d="m731 344 127-52 29 69 498-30v10l-499 34-155-20z"/>
    <path fill="#5c4759" d="m885 361 500-30v10l-500 34z"/>
    <path fill="#a07c77" d="m1143 303 2-48 21-4 17 8v46z"/>
    <path fill="#c99d8c" d="m1145 255 21-4v53l-23-1z"/>
    <path fill="#785d6b" d="m1142 253 24-5 19 8v5l-19-6-24 4z"/>
    <path fill="#785b69" d="m898 386 109-7v70l-109-2z"/>
    <path fill="#624956" d="m908 389 89-7v65l-89-2z"/>
    <path fill="#466761" d="m957 389 35-2v60h-35z"/>
    <path fill="#658880" d="m961 391 26-1v55h-26z"/>
    <path fill="#7e555a" d="m979 419 6-.3v2.3h-6z"/>
    <path fill="#c19484" d="m911 407 24-1v37l-24-1z"/>
    <path fill="#e3a77f" d="M925 399h4v5h-4z"/>
    <path fill="#d0aa91" d="m893 449 108 1 26 11-133-3z"/>
    <path fill="#b38982" d="m894 458 133 3v5l-133-3z"/>
    <path fill="#74535d" d="m1021 384 151-6v58l-151-2z"/>
    <path fill="#7d9690" d="m1027 389 139-6v47l-139-1z"/>
    <path fill="#b6c2ac" d="m1027 389 139-6v12l-139 4z"/>
    <path fill="#658880" d="m1027 418 139-2v14l-139-1z"/>

      <path fill="#443b47" d="m1043 430 4-9 10-5 6 1 2-3-2-4 1-6 5-4 6 1 3 3-1 5 3 3-4 3 2 4 8 5 4 6z"/>
      <path fill="#443b47" d="m1110 429 5-8 10-5 9 1 9-6 2-6 7-4 6 3 1 7-4 6 1 4 10 9z"/>
      <path fill="#d8cbb9" d="m1030 391 11-1-2 27-9 9zm130-6 6-1v39l-9-9z"/>

    <path fill="#785760" d="m1071 387 3-.2v43l-3-.1zm47-2 3-.1v45h-3z"/>
    <path fill="#e9c4a3" d="m1018 435 157 1v3l-157-1z"/>
    <path fill="#a97178" d="m1203 383 163-8v85l-163-2z"/>
    <path fill="#493d4b" d="m1214 391 152-7v76l-152-4z"/>
    <path fill="#665060" d="m1220 420 146-9v49l-146-4z"/>
    <path fill="#ae837d" d="m1214 391 9-.5v66l-9-.3zm137-6 10-.5v74l-10-.3z"/>
    <path fill="#694c5d" d="m1197 378 186-11 16 8-184 13z"/>
    <path fill="#a27b78" d="m1215 388 184-13v8l-184 12z"/>
    <path fill="#806072" d="m1383 376 16-1v8l-16 1z"/>
    <path fill="#624d5c" d="m879 448 18-2v12l-19-1z"/>
    <path fill="#574858" d="m1253 453 15-12 33-1 10 6 16 3 5 8-1 6-12 3-64-1-8-4z"/>
    <path fill="#a68985" d="m1267 449 9-6 22-1 10 6z"/>
    <path fill="#5e4858" d="m1277 442 2 7-3 .2-1-6z"/>
    <path fill="#c78a79" d="m1326 454 5 1 1 4-6-.2z"/>
    <path fill="#466761" d="m1042 448 21-6 65 2 38-1 22 10-31 5-115-4z"/>
    <path fill="#658880" d="m1048 451 9-7 13 2 7-5 25 6 12-4 18 2 14-4 24 8-15 3z"/>
    <path fill="#b6827b" d="m905 442 11-1-2 8h-7z"/>
    <path fill="#658880" d="m909 443-3-10 4 4 3-8 2 1-2 13z"/>
  </g>
    <path fill="#846776" d="m0 552 65-13 181 46 50 38-93-18L0 574z"/>
    <path fill="#5e4b60" d="m0 232 27-47 16-14 8 9-28 43-8 93-15 16zm16 45 58-68 32-22 7 5-37 31-63 82z"/>
    <path fill="#758b7e" d="m0 132 54-19 48 20 39-2 51 33-40 11-40-4-55 25-57 6zm0 53 23-8 36 18 50 1 27 13-60 18-49-12-27 10z"/>

    <g transform="translate(950 665) scale(1.24)">
      <path fill="#63586a" d="m-2 1 42 6-17 2-28-6z"/>
      <path fill="#513e55" d="M-1-22h2v23h-2zm8-1h2L6-10l9 7-1 2L4-9z"/>
      <path fill="#d17b79" d="m-17-31 14 3 11-4 1-15 5-8 9 1 6 7-4 4-8-4-1 17-7 10-16 1z"/>
      <path fill="#f0bc9f" d="m25-50 7 5 2 7-4-2-5-4z"/>
    </g>
    <path fill="#a97f76" d="m977 662 12-5 11 3 5 10-16 4-11-5z"/>
    <path fill="#dfae85" d="m982 660 7 13-5-1-5-10z"/>
    <g font-family="Consolas, monospace" font-size="22">
      <path fill="#fff5df" stroke="#5c4759" stroke-width="2" d="M750 344h182a9 9 0 0 1 9 9v30a9 9 0 0 1-9 9h-34l-15 22-1-22H750a9 9 0 0 1-9-9v-30a9 9 0 0 1 9-9Z"/>
      <path fill="#fff5df" stroke="#5c4759" stroke-width="2" d="M983 369h82a9 9 0 0 1 9 9v30a9 9 0 0 1-9 9h-21l-16 19 1-19h-46a9 9 0 0 1-9-9v-30a9 9 0 0 1 9-9Z"/>
      <text fill="#413544" x="757" y="376">They’re back!</text>
      <text fill="#413544" x="990" y="401">Hide!</text>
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
    return `<button type="button" class="house-approach" data-house-approach><span>Walk to the house →</span><small>Surely this is the right address.</small></button><div class="vignette-window" data-house-front hidden><div class="vignette-field house-front-field">${nothingExterior}
      <p class="sr-only">Voices inside say, “They’re back!” and “Hide!”</p>
      <button type="button" class="house-front-door" data-house-door><span>Go inside</span></button>
    </div></div>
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
      art.applyDaylight(field.querySelector('.caught-room-art'));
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

  const yardBackground = `<svg class="vignette-art yard-background" viewBox="0 0 1440 848" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">
    <path fill="#15232c" d="M0 0h1440v848H0z"/>
    <path fill="#25383d" d="M0 173 254 129 559 151 913 94 1440 153v315H0Z"/>
    <path fill="#30464a" d="m0 244 307-29 408 28 420-42 305 40v230H0Z"/>
    <!-- A distant repair shed and angular scrap piles beyond the fence. -->
    <path fill="#172b32" d="m951 192 265-38 224 93v188H941Z"/>
    <path fill="#3c5050" d="m929 195 285-53 226 85v15l-224-76-277 44Z"/>
    <path fill="#344a49" d="m1004 235 126-15v133l-126 11Z"/>
    <path fill="#0f242c" d="m1018 242 97-13v127l-97 8Z"/>
    <path fill="#819a84" d="m1039 244 50-6v8l-50 6Z"/>
    <path fill="#755e4d" d="m1260 234 62 15v34l-62-11Z"/>
    <path fill="#1b3036" d="M0 370 71 316 107 324 155 265 217 290 231 345 289 316 353 372 438 338 499 401H0Z"/>
    <path fill="#32474a" d="m65 319 42 5 48-59 17 52-64 48Zm164 27 60-30 28 27-56 27Z"/>
    <path fill="#3b4741" d="m0 415 529-27 371 17 540-19v462H0Z"/>
    <path fill="#273737" d="m0 520 619-76 821 39v365H0Z"/>
    <path fill="#485149" d="m285 848 273-402 176-31 122 19 221 414Z"/>
    <path fill="#343f3c" d="m406 848 227-410 39-8-158 418Zm384-418 26 3 139 415h-66Z"/>
    <g fill="none" stroke="#52625b" stroke-width="2" opacity=".48"><path d="m0 324 1440 35M0 404l1440 12"/>${Array.from({length:24},(_,i)=>`<path d="m${i*64-62} 328 84 82m0-82-84 82"/>`).join('')}</g>
    <path fill="#728075" d="M94 319h5v102h-5Zm319 9h5v84h-5Zm398 10h5v76h-5Zm396 7h5v83h-5Z"/>
    <!-- Cables frame the clearing; the lamp is the single dominant light. -->
    <path d="M-20 31Q330 192 707 101T1460 65M-20 49Q325 207 707 114T1460 83" fill="none" stroke="#0c1b24" stroke-width="6"/>
    <path fill="#182d32" d="M704 145h14v300h-14Z"/>
    <path fill="#57716b" d="M704 145h3v300h-3Z"/>
    <path fill="#344d4c" d="m707 146-85-17 4-12 89 14Z"/>
    <g class="yard-lamp-light">
      <path fill="#637466" opacity=".32" d="m627 133 67 3 438 529-922-44Z"/>
      <path fill="#9ba083" opacity=".22" d="m641 135 41 1 286 464-638-22Z"/>
      <path fill="#d9d3a4" d="m622 128 74 8-6 8-70-7Z"/>
    </g>
    <path fill="#152a30" d="m10 537 91-73 102 37 50 131-144 31Zm1185-35 111-62 134 73v168l-205-57Z"/>
    <path fill="#3f5552" d="m10 537 91-73 39 19-60 67Zm1200-43 96-54 42 25-101 55Z"/>
    <path fill="#806958" d="m56 557 52-14 33 22-56 13Zm1237-40 64-22 17 13-56 24Z"/>
    <g fill="none" stroke="#0e252c" stroke-width="18"><ellipse cx="1245" cy="605" rx="49" ry="36"/><ellipse cx="1195" cy="635" rx="38" ry="29"/></g>
    <!-- Long, hard shadows anchor the bench and its found objects. -->
    <path fill="#182b2e" d="m281 592 810 11 276 217-284 28-506-5-390-35Z"/>
    <path fill="#627064" d="m213 541 149-37 684 2 166 57-119 29-763-12Z"/>
    <path fill="#83907b" d="m213 541 149-37 431 1-53 55-410 20Z"/>
    <path fill="#4a5b54" d="m793 505 253 1 166 57-119 29-353-32Z"/>
    <path fill="#223b3e" d="m230 580 863 12 119-29v24l-119 30-863-13Z"/>
    <path fill="#9aa48a" d="m230 580 863 12v3l-863-12Z"/>
    <path fill="#142b31" d="M278 601h23l-21 163h-30Zm766 12h23l25 151h-31Z"/>
    <path fill="#4f665d" d="M278 601h4l-23 163h-9Zm766 12h4l21 151h-8Z"/>
    <path fill="#0b2029" d="m0 733 126-35 182 150H0Zm1157 115 128-115 155 26v89Z"/>
    <path class="junk-edge" d="m44 734 81-22 61 50m1105-10 43 10" stroke="#78a89c" stroke-width="2" fill="none"/>
  </svg>`;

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
    shield: junkObject(`
      <path d="m41 44 11-15 57 1 14 13-6 44-13 19-23 15-26-18-12-24Z" fill="#685954" stroke="#ac9483" stroke-width="3"/>
      <path d="m46 40 16-14 46 1 12 12-6 43-11 19-22 15-24-18-12-24Z" fill="#79776b" stroke="#bfb299" stroke-width="2.6"/>
      <path d="m52 44 12-11 40 1 10 9-5 34-9 18-19 13-19-15-10-23Z" fill="#434f4d" stroke="#9f9b83" stroke-width="2"/>
      <path d="m53 50 23 9m36-9-22 9M59 82l16-7m29 11-15-11m-8 8v23m1-69v18" fill="none" stroke="#9a9480" stroke-width="2"/>
      <path d="m47 57 9 4-2 6m55-32-6 8m-6 56-1-8 8-3m-47 5 11-4 5 5" fill="none" stroke="#bc8069" stroke-width="2"/>
      <circle cx="81" cy="67" r="13" fill="#302f35" stroke="#beb096" stroke-width="2"/>
      <circle class="controller-lamp" cx="81" cy="67" r="8" fill="#ec9e77" stroke="#ffd4ad" stroke-width="2"/>
      <path d="m69 112-3 5-12-2m53-1 12-4m-84 2 7-3" stroke="#ad947b" fill="none" stroke-width="2"/>`),
    movingout: junkObject(`
      <path d="m22 78 69-30 45 23 2 17-70 29-44-19Z" fill="#8d745d" stroke="#bba68c" stroke-width="2.5"/>
      <path d="m22 78 68-31 47 24-70 31Z" fill="#a2886c" stroke="#cab59a" stroke-width="2.1"/>
      <path d="m33 82 18 8 71-27-16-8Zm45 16 11-5 2 14-11 5Z" fill="#766a5a" opacity=".85"/>
      <path d="m67 101 1 16m-43-28 39 17m8 2 63-26m-95-6 8-4m8-4 4-2m43 18 17-7-6-4m-80 19 5 6 12 2m77-16 8-4" fill="none" stroke="#c5ad91" stroke-width="1.6"/>
      <path d="m64 72 15-9 15 5-15 9Z" fill="#626d6a" stroke="#b2a899" stroke-width="1.7"/>
      <path d="m69 71 10-6 10 3-10 6Z" fill="#345254"/>
      <path d="m19 85 3-6 7 2m93-13 4 8 11 1m-17 17 3-5 12-6" fill="none" stroke="#a76652" stroke-width="2"/>`),
    ihateyou: junkObject(`
      <path d="M104 83c35 8 22 23 3 27-25 6-68-7-87 1l-7 6m103-15c18-3 28 4 21 12l-9 2" fill="none" stroke="#9e9d8b" stroke-width="2.5" stroke-linecap="round"/>
      <path d="m46 57 18-22 51 47-2 9-8 5Z" fill="#625a66" stroke="#aa9aaa" stroke-width="2.5"/>
      <path d="m57 58 52 32m-22-21 9 6-3 4-8-7Zm-10-8 11 10" fill="none" stroke="#b5a5ae" stroke-width="1.7"/>
      <path d="M42 61c-17-8-21-19-13-31 7-10 22-13 33-4 11 8 10 20 2 29l-9 8Z" fill="#777a71" stroke="#bbb6a1" stroke-width="2.5"/>
      <path d="m27 41 31 17M30 34l33 17M35 28l32 16m-25-20 24 13M31 49l21 11m-15-8 15-26m-8 31 17-26m-8 28 14-22" fill="none" stroke="#3c5152" stroke-width="1.4"/>
      <path d="m48 60 9-3 7 4-6 5m43 24 4-4 11-1m-20-17 5 4" fill="none" stroke="#c18369" stroke-width="2"/>`),
    myecho: junkObject(`
      <path d="m28 85 30-15 45 13-1 26-54 8-25-14Z" fill="#5d706c" stroke="#a6ac95" stroke-width="2.2"/>
      <path d="m31 85 18 10 52-11m-52 11v21m55-19 22 3 13-9 10 4m-115 4 8 5m-8 1 9 6" fill="none" stroke="#afb39b" stroke-width="1.6"/>
      <path d="M55 84q14-3 15-20l-5-15 10-8 16 14-9 17-8 18Z" fill="#967e68" stroke="#bda98d" stroke-width="2"/>
      <path d="m70 67-4-18 56-27 17 32-12 22-53-1Z" fill="#9b7f66" stroke="#baa38a" stroke-width="2.4"/>
      <ellipse cx="126" cy="47" rx="14" ry="28" transform="rotate(13 126 47)" fill="#6d6659" stroke="#cfb295" stroke-width="2.5"/>
      <ellipse cx="127" cy="47" rx="8" ry="19" transform="rotate(13 127 47)" fill="#31494a"/>
      <path d="m71 55 41-20m-34 29 30-9m-18-13 6 4 8-7m20-17 4 9 10 4m-47 54 5 7-5 6" fill="none" stroke="#be9b80" stroke-width="2"/>
      <path d="m58 101 13-2m-11 7 10-2m9-6 13-2m-11 6 10-2" stroke="#3a514e" stroke-width="1.7"/>`),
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
    const catalog = window.experimentCatalog ?? ['plant', 'secretbase'].map(id => ({ id, ...previews[id] }));
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let deck = [];
    let lastBatch = [];
    let pullTimer;
    lever.hidden = catalog.length <= yardSlots.length;

    function shuffleDeck(recentCards) {
      const cards = [...catalog];
      for (let index = cards.length - 1; index > 0; index--) {
        const other = Math.floor(Math.random() * (index + 1));
        [cards[index], cards[other]] = [cards[other], cards[index]];
      }
      const lastIds = new Set(recentCards.map(card => card.id));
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
      const label = ({ plant: 'Water the plant', secretbase: 'Switch on the TV', shield: 'Test the shield' })[entry.id];
      tag.textContent = label ?? entry.title;
      if (label) item.setAttribute('aria-label', `${label} · ${entry.title}`);

      let press = 0;
      item.addEventListener('click', event => {
        let line;
        if (entry.id === 'plant') {
          press = Math.min(3, press + 1);
          item.querySelector(`[data-growth="${press}"]`).classList.add('plant-grown');
          line = ['A new leaf.', 'Two more leaves.', 'The roots have soaked up the water.'][press - 1];
        } else if (entry.id === 'shield') {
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
      const batch = deck.splice(0, yardSlots.length);
      const batchSize = Math.min(catalog.length, yardSlots.length);
      if (batch.length < batchSize) {
        deck = shuffleDeck([...lastBatch, ...batch]);
        const batchIds = new Set(batch.map(card => card.id));
        const nextCards = deck.filter(card => !batchIds.has(card.id)).slice(0, batchSize - batch.length);
        batch.push(...nextCards);
        const usedIds = new Set(nextCards.map(card => card.id));
        deck = deck.filter(card => !usedIds.has(card.id));
      }
      lastBatch = batch;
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
    let disposed=false, revealing=false;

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

    async function project(target, id, config) {
      if(revealing||disposed)return;
      if(!discovered.has(id)){
        revealing=true;
        element.hidden=true;
        options.onPopupChange?.(true);
        try{await options.onDiscover?.(id);}finally{revealing=false;}
        if(disposed||!target.isConnected)return;
        discovered.add(id);
      }
      const info = config.preview ?? previews[id];
      const meta = window.portfolioPreviewData?.[id];
      element.setAttribute('aria-label', info.title);
      element.classList.remove('station-dialogue-popup');
      closeButton.setAttribute('aria-label', 'Close project preview');
      content.innerHTML = `<div class="station-preview-image" data-preview-art="${id}">${meta?.picture || info.picture}</div>
        <h2>${info.title}</h2>
          <ul class="project-tags" aria-label="Project type, platform and tools">${(meta?.tags||[]).map(tag=>`<li>${tag}</li>`).join('')}</ul>
        ${config.line ? `<p class="station-preview-reaction" role="status">${config.line}</p>` : ''}
          <p>${meta?.text||info.text}</p>
        <button type="button" data-station-details="${id}">Read project <span aria-hidden="true">→</span></button>`;
      open(target, config, id);
    }

    function escape(event) {
      if (event.key !== 'Escape' || element.hidden || document.querySelector('dialog[open]')) return;
      event.preventDefault();
      event.stopPropagation();
      close(true);
    }

    function dismissOutside(event) {
      if (element.hidden || !element.classList.contains('station-dialogue-popup') ||
          element.contains(event.target) || document.querySelector('dialog[open]')) return;
      // Dismiss once, without also activating the scene control beneath the click.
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
    document.addEventListener('click', dismissOutside, true);
    return {
      say,
      project,
      close,
      isAnchoredTo: target => target === anchor,
      destroy() {
        disposed=true;
        observer.disconnect();
        document.removeEventListener('keydown', escape);
        document.removeEventListener('click', dismissOutside, true);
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
      <h1 class="sr-only" id="journey-vignette-heading" tabindex="-1">${window.portfolioChapters?.[id]?.name||station.title}</h1>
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

  function previewArtwork(id) {
    const picture = window.portfolioPreviewData?.[id]?.picture;
    if (picture) return picture;
    if (id === 'experiments') return `<div class="stop-object-montage">${plant}${screen}${controller}</div>`;
    return previews[id]?.picture || yardBackground;
  }

  window.portfolioStations = { mount, destroy, setMotion, previewArtwork, closePreview: () => activeStation?.popup.close() };
}());
