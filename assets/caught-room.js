(function () {
  'use strict';

  const bookcase = `
    <path d="M3 0h83l9 8v152h-9Z" fill="#e4c9cf"/>
    <path d="M5 149h13v13H5Zm57 0h14v13H62Z" fill="#e5cbd1"/>
    <rect x="2" y="1" width="84" height="151" rx="2" fill="#f1dfe1"/>
    <path d="M9 10h69v132H9Z" fill="#e7cfd4"/>
    <g stroke-width="1.1">
      <path d="M13 17h10v28H13Z" fill="#c9a4b1"/>
      <path d="M24 13h8v32h-8Z" fill="#eec6bb"/>
      <path d="M33 21h12v24H33Z" fill="#f8ebdc"/>
      <path d="m48 16 8-2 8 29-8 2Z" fill="#d5b7bf"/>
      <path d="M15 22h6m5-3h4m5 8h7m9-5 5-1" fill="none"/>
      <path d="M14 67h10v25H14Z" fill="#f8ebdc"/>
      <path d="M25 60h10v32H25Z" fill="#d3aeb5"/>
      <path d="M36 65h9v27h-9Z" fill="#f0cec0"/>
      <path d="M17 73h4m7-6h4m6 4h5" fill="none"/>
      <path d="M17 131h47v9H17Z" fill="#d0a8b6"/>
      <path d="M22 123h49v8H22Z" fill="#f7e5d9"/>
      <path d="M19 115h38v8H19Z" fill="#dfb6b2"/>
      <path d="M21 135h36m-31-8h38m-41-8h27" fill="none"/>
    </g>
    <path d="M7 44h73v6H7Zm0 47h73v6H7Zm0 48h73v6H7Z" fill="#f4e2e3"/>
    <path d="M3 1h82v7H3Z" fill="#f8ebea"/>
  `;

  const svg = `<svg class="vignette-art caught-room-art" viewBox="0 -65 1000 480" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">
    <path d="M0-65h1000v480H0Z" fill="#fcf8f4"/>
    <path d="M0-65h1000v58L884 49H118L0-7Z" fill="#faeeed"/>
    <path d="M0-7 118 49v207L0 309Zm1000 0L884 49v207l116 53Z" fill="#f8eeee"/>
    <path d="M0 309l118-53h766l116 53v106H0Z" fill="#f5e8e7"/>
    <g fill="none" stroke="#dec0c9" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round">
      <path d="M0-7 118 49h766l116-56M118 49v207m766-207v207M0 309l118-53h766l116 53"/>
      <path d="M0 294l118-45h766l116 45M118 61h766M118 53h766"/>
      <path d="M94 74v152m829-157v159M153 71v146m686-146v77" opacity=".42"/>
      <path d="m186 259-105 82m202-82-49 125m136-125-15 120m201-119 13 124m114-125 59 125m37-125 115 100" opacity=".46"/>
      <path d="M26 356h132m687-6h126m-80 30h75m-888 11h99m215-81h46m-23 64h158" opacity=".6"/>
    </g>
    <path d="M173 49h650v10H173Z" fill="#f1dce0" stroke="#d9b6c2" stroke-width="1.35"/>
    <path d="M178 51h640" stroke="#fffaf6" stroke-width="1.2"/>

    <g fill="none" stroke="#d5b0bc" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
      <path d="M171 83h60v66h-60Z" fill="#f1dce0"/>
      <path d="M177 89h48v54h-48Z" fill="#fffaf5"/>
      <path d="M181 129c7-7 13-11 20-14 5 4 11 7 20 7v16h-40Z" fill="#eed6d9"/>
      <path d="M181 132c13-8 22-2 40-6"/>
      <circle cx="208" cy="104" r="6.5" fill="#f4ded0"/>
      <circle cx="477" cy="140" r="20" fill="#f0dbe0"/>
      <circle cx="477" cy="140" r="15" fill="#fffaf5"/>
      <path d="M477 129v12l7 3" stroke="#b8899d"/>
      <path d="M140 249c-7-38 5-67 18-72 4 14-5 28-13 42m-5 30c-7-23-23-30-30-28 1 13 11 22 27 25m8-9c4-19 18-27 27-25-1 14-9 19-27 25" fill="#e8dddb"/>
      <path d="M120 243h38l-5 23h-28Z" fill="#efd3cd"/>
      <path d="M118 243h42v5h-42Z" fill="#f9e5dc"/>
    </g>

    <g transform="translate(-55 -34)" stroke="#caa3b0" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
      <path d="M784 174h80v7h-80Z" fill="#eed7db"/>
      <path d="M797 181v12m55-12v12" fill="none"/>
      <path d="M798 181v17c0 7-7 3-9 7-3 7 13 11 19 5l3-28Z" fill="#d495a8"/>
      <path d="M821 181v18c0 7-7 4-9 8-3 7 12 10 18 4l4-29Z" fill="#efd1ce"/>
      <path d="M845 181v19c-1 7-7 3-10 8-2 6 12 9 18 3l4-29Z" fill="#d495a8"/>
      <path d="M797 181h15v6h-15Zm23 0h15v6h-15Zm24 0h15v6h-15Z" fill="#fff5ed"/>
    </g>

    <g fill="none" stroke="#dbb9c3" stroke-width="1.4">
      <path d="M398 273c41-19 108-24 218-24s185 7 232 24c14 5 16 15 2 22-38 20-135 30-238 30s-188-10-221-29c-13-7-10-16 7-23Z" fill="#edd5d9"/>
      <path d="M410 276c43-16 105-20 207-20s188 8 220 22c10 4 10 9 0 14-41 19-137 24-225 24-98 0-171-8-208-24-11-5-11-10 6-16Z" stroke="#f8e8e7" stroke-width="2"/>
      <path d="m418 293-9 5m28 1-6 5m31 1-5 6m30-2-3 6m32-3-3 6m34-4-1 6m33-5v6m34-6v6m33-6 1 6m34-7 2 6m33-8 3 6m31-9 5 6m31-10 6 5m24-10 8 5"/>
    </g>

    <!-- The bookcase faces overlap the monk at both shoulders. -->
    <path d="M322 102h54v150h-54Z" fill="#dcc3c9"/>
    <g data-caught-art="monk" fill="#fffaf5" stroke="#965e70" stroke-width="2.15" stroke-linejoin="round" stroke-linecap="round">
      <path d="M322 257c12-10 43-9 52-3 18 2 18 8 5 11-9 2-25 2-33 1-7 3-22 2-27-1-6-3-4-6 3-8Z" fill="#e8dce5" stroke="#b68ca5" stroke-width="1.25"/>
      <path d="M337 236c-4 6-6 12-7 18 2 6 13 6 18 2l2-18m7-3c3 7 8 12 11 18-3 6-14 8-20 2l-1-16"/>
      <path d="M336 242c1 3 11 3 20 0l8-19-2-78c-7-5-18-8-27-3-13 6-18 31-15 51 2 18 13 30 16 49Z"/>
      <path d="M332 148c2 18 22 34 33 45l4 18c-15-4-28-13-39-26m26 25-5 25m-17-20 6 15m-15-61 5 19" fill="none" stroke-width="1.45"/>
      <path d="M349 143c-2 5 0 15 5 21 6 1 8-8 7-16l1-11Z"/>
      <path d="M324 143c-3-11-1-24 7-32-4-8-12-20-14-29-2-7 2-10 7-5 8 7 14 20 18 29l6-1c0-16 4-30 10-32 5-2 7 3 6 9-1 9-5 17-7 24 11 4 16 15 16 28 1 11-4 21-11 25-11 5-23 4-31-2-4-4-6-9-7-14Z"/>
      <path d="M336 110c-6-7-11-17-13-25m29 19c1-9 3-17 7-24" fill="none" stroke="#bc96a6" stroke-width="1.55"/>
      <path d="M332 127c2-8 8-14 17-14 11-1 17 7 18 17 2 12-2 23-11 27-10 3-21-4-23-13-2-6-2-11-1-17Z"/>
      <path d="M338 132c2-2 4-2 6-1m12-2c2-2 4-1 6 1m-10 4 2 6-4 1m-3 7c3-3 7-3 10-1" fill="none" stroke-width="1.45"/>
      <path d="M341 136v2m19-3v2" fill="none" stroke-width="2.4"/>
      <path d="M334 157c3 9 8 17 18 19 7 0 10-6 11-16" fill="none" stroke-width="1.3"/>
      <g fill="#9a6572" stroke-width=".85">
        <circle cx="336" cy="161" r="1.8"/><circle cx="339" cy="166" r="1.8"/><circle cx="343" cy="171" r="1.8"/><circle cx="349" cy="175" r="1.8"/><circle cx="356" cy="175" r="1.8"/><circle cx="361" cy="170" r="1.8"/>
      </g>
      <path d="M331 101c-3 4-3 7-1 8 2 0 3-3 1-8Zm36 45c-3 4-4 7-1 8 2 0 4-4 1-8Zm-36 14c-3 4-4 7-1 8 3 1 4-4 1-8Z" stroke="#b68ca5" stroke-width="1.3"/>
      <path d="M361 183c1 6-1 12-1 14m-23-3c-4 7-2 11-1 12m26 25-2 8m-36 15 5-1m35 10 5-1" fill="none" stroke="#b68ca5" stroke-width="1.55"/>
    </g>
    <g stroke="#ba8fa0" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">
      <g transform="translate(231 93)">${bookcase}
        <path d="M52 89c0-5 3-6 6-9v-5h-2v-4h10v4h-2v5c2 2 5 5 5 9Z" fill="#f8e5dc"/>
        <path d="M57 70c-6-6-12-4-11-11 9-1 9 4 13 8m3 2c2-7 5-10 10-10 2 6-3 8-7 10" fill="none"/>
      </g>
      <g transform="translate(369 93)">${bookcase}
        <path d="M51 88h22v-12H51Z" fill="#f7eadc"/>
        <path d="m56 84 5-4 7 4" fill="none" stroke-width="1.1"/>
      </g>
    </g>
    <g fill="#fffaf5" stroke="#965e70" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M330 184c-6-1-11 0-12 3s2 4 6 4l-3 2c2 4 9 3 12-1Z"/>
      <path d="M368 178c4-3 9-3 10 0 1 1-2 3-4 4 3 0 5 0 4 3-2 4-10 5-12 2Z"/>
      <path d="m323 188 4 0m46-7-3 1" fill="none"/>
    </g>

    <!-- The tape wraps each mitten and boot against the ceiling trim. -->
    <g data-caught-art="santa" transform="translate(75 12) scale(.82)" fill="#fffaf5" stroke="#96566d" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round">
      <path d="M635 80c-24-7-60-18-110-25l-3 14c39 9 60 19 97 33l40 1c32-14 48-24 83-33l-3-15c-39 8-72 16-104 25Z"/>
      <path d="M535 66c26 5 50 14 75 24m61 0c22-9 42-17 60-22" fill="none" stroke="#b98da0" stroke-width="1.5"/>
      <g transform="translate(490 57) rotate(-44)">
        <rect x="-4" y="-29" width="8" height="41" rx="4" fill="#ddadbc" stroke-width="1.7"/>
        <circle cx="0" cy="-31" r="8" fill="#f2d4db" stroke-width="1.7"/>
        <path d="M-4-32c0-2 2-4 4-4M-1-11h2m-2 4h2" fill="none" stroke="#fff5ed" stroke-width="1.5"/>
      </g>
      <path d="M527 54c-7-4-9-14-16-13-4 1-3 10 0 14-8-2-19-8-24-2-5 8 21 13 37 16Z"/>
      <path d="M738 54c6-3 10-13 15-12 4 1 4 9 0 14 8-3 18-8 24-1 4 7-22 13-38 15Z"/>
      <path d="M488 55c5 4 13 6 19 7m269-6c-6 5-13 7-19 8" fill="none" stroke-width="1.25"/>
      <path d="m526 52 10 3-5 17-10-3Zm203 4 11-3 5 16-11 4Z"/>
      <path d="M616 98c-21-6-41-6-60-28l-11 7c9 19 33 31 72 40m42-21c23-5 34-11 49-29l11 6c-7 19-25 33-58 43"/>
      <path d="M555 72c2-4 0-10-3-10-2-1-2 2-3 4-3-4-5-7-9-5-7 3-3 12 4 16Z"/>
      <path d="M708 70c-2-4-1-10 2-10 3-1 3 2 4 4 3-4 6-6 9-3 6 5 1 10-6 15Z"/>
      <path d="m544 77 10-8 8 8-11 9Zm156 0 7-9 12 7-7 9Z"/>
      <path d="M620 86c-5 9-10 22-7 31 4 11 36 16 49 5 7-6 5-26-2-34-7-6-33-9-40-2Z"/>
      <path d="M635 108c-1-9 1-16 3-24l7 1-3 24Z" stroke-width="1.1"/>
      <path d="m617 88 45 4 2 9-50-4Z"/>
      <rect x="634" y="91" width="11" height="9" rx="1" transform="rotate(5 639 95)"/>
      <path d="M637 95h5m-20-3 8 1m19 2 8 1" fill="none" stroke-width="1.15"/>
      <path d="M616 116c1-5 6-5 9-8 13-7 22 1 32 6 5 3 8 9 2 14-5 8-17 8-24 5-7 1-16-3-19-9-4-1-3-5 0-8Z"/>
      <path d="M620 117c3-3 7-3 9-1m1-4c4-4 10-3 12 0m4 4c5-2 9 0 11 3" fill="none" stroke="#bc96a6" stroke-width="1.2"/>
      <path d="M627 130c-8 6-5 17 3 20 12 4 24-2 25-11 0-5-3-8-8-9-6-7-16-6-20 0Z"/>
      <path d="M637 134c-4-4-10-5-13-3m15 3c5-4 11-2 14 1" fill="none" stroke-width="1.5"/>
      <path d="M632 140v-2m12 3v-2" fill="none" stroke-width="2.6"/>
      <path d="M635 135c-1 3 3 5 6 3" fill="none" stroke-width="1.25"/>
      <path d="M623 147c12 7 25 6 35-1 6 5 2 11-2 14-13 10-31 8-38 1-2-5 0-11 5-14Z"/>
      <path d="M620 160c-6 3-7 9 0 15 8 6 22 8 30-2l7-13c-11 7-26 6-37 0Z"/>
      <circle cx="616" cy="174" r="5.25"/>
      <path d="M626 168c4 3 13 3 18 0" fill="none" stroke="#bc96a6" stroke-width="1.25"/>
      <g fill="#f2e5da" stroke="#b28b91" stroke-width="1.2">
        <path d="m506 44 9-4 12 28-9 4Zm241-3 9 4-12 28-9-4Zm-209 7 9-3 10 29-9 3Zm175-3 9 3-10 27-9-3Z"/>
        <path d="m510 49 6-2m-3 9 6-2m-3 9 6-2m231-13-5-2m2 9-5-2m2 9-5-2m-200-7 6-2m-3 9 5-2m165-6-6-2m3 10-5-2" fill="none" stroke="#f7e9db"/>
      </g>
    </g>

    <g transform="translate(15 42) scale(.85)" stroke="#b9849a" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round">
      <path d="M540 245c48-9 184-9 217 3l-4 16H545Z" fill="#d6aebd" stroke="none" opacity=".62"/>
      <path d="M552 224h13l-3 33h-9Zm187 0h14l-2 33h-9Z" fill="#c498a8"/>
      <path d="M548 208v-29c0-16 11-25 23-25h161c17 0 25 10 25 24v30Z" fill="#e2b7c4"/>
      <path d="M566 183c7-13 28-16 57-15 14 0 26 3 29 13 4-10 15-13 30-13 26 0 47 2 57 14v33H566Z" fill="#efccd4"/>
      <path d="M572 205c13-4 42-6 80-2 35-4 66-3 83 2v16H572Z" fill="#f5dade"/>
      <path d="M548 205c-4-7-11-7-15-1-4 7-3 26 1 36 55 3 158 3 223 0 6-9 8-27 5-35-3-8-12-9-17-2-4 4-3 14-3 16-54 3-144 4-188 0-1-6-2-11-6-14Z" fill="#dfb3c0"/>
      <path d="M537 232c57 4 157 4 213 0m-98-49v36m-83-35c8-5 24-7 35-7m116 3 12 4" fill="none" stroke="#c695a6" stroke-width="1.3"/>
      <path d="M578 198c3-9 6-16 4-24 14 1 27 7 35 15-3 10-8 17-14 21-9-3-16-9-25-12Z" fill="#d29aac"/>
      <path d="m586 189 19 12m-13-17 18 11" fill="none" stroke="#efc5cf" stroke-width="1.4"/>
    </g>

    <ellipse cx="752" cy="259" rx="61" ry="10" fill="#d9b8c4" opacity=".56"/>
    <g fill="#dcbac1" stroke="#b68da0" stroke-width="1.5" stroke-linejoin="round">
      <path d="M713 225h9l-4 36h-6Zm65 0h9l-2 36h-6Z"/>
    </g>

    <!-- The driver crawls behind the two front legs. -->
    <g data-caught-art="delivery" transform="translate(410 122) scale(.5)" fill="#fffaf5" stroke="#975e72" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
      <path d="M622 248c-16-3-37-9-49-7-15 2-29 11-41 12l-6 9c19 5 41-3 52-6 13 7 27 11 40 10Z"/>
      <path d="M529 252c-8-3-14-7-22-6-8 1-8 7-2 10 7 3 15 10 22 8 4-3 6-9 2-12Z"/>
      <path d="M625 260c-16 6-36 7-52 7-16 0-27 8-43 8l-2 10c19 4 37-4 49-4 19 4 37 0 52-4Z"/>
      <path d="M531 275c-5-1-11-2-18-1-8 1-11 5-4 9 6 4 15 4 22 3 4-3 4-8 0-11Z"/>
      <path d="m508 251 4 2m4 26 5 1m55-10 6 3" fill="none" stroke-width="1.05"/>
      <path d="M627 241c12-5 24-8 42-3l9 35c-16 9-40 11-59 9l-5-14-8-2 4-21Z"/>
      <path d="M613 267c12-1 23-4 30-10m-19 20 11-2m24-34 7 35m-47-31 1 14m6-17 2 13m6-15 3 12" fill="none" stroke="#b98da0" stroke-width="1.9"/>
      <path d="M666 237c16 2 33 0 46-4 13-4 26 2 34 9l11 1 6 16-18 2c-14 12-27 16-44 13l-29 1c-8-7-8-25-6-38Z"/>
      <path d="M683 255c11-1 19-6 21-10m-12 22 1 1m24-26c-4 3-7 9-6 15m16-15c7 3 11 7 11 12" fill="none" stroke-width="1.65"/>
      <path d="M720 253c5 9 13 16 22 24 5 5 22 6 40 4 5 4 15 5 21 0 2-2 2-4-2-5 4-3 0-7-4-5-7-1-12 0-16 2-9-3-17-4-26-4l-12-18"/>
      <path d="m795 274 5 2m-2 3 4 0" fill="none" stroke-width="1.15"/>
      <path d="M749 246c1-8 11-17 21-16 14-1 26 8 29 19l6 6-6 4c-1 9-11 14-24 12-11-1-20-6-22-15-8 1-10-8-4-10Z"/>
      <path d="M749 246c-4-13 5-24 19-21 11-1 20 5 24 14l-22 1-10 8-3-5Z"/>
      <path d="M771 239c12-3 25-3 35 1 4 2 3 5-3 5l-29-1Z"/>
      <path d="m769 229 5 6-9-1Z" stroke-width="1.5"/>
      <path d="M782 248c4-2 8-1 10 1m-4 3 1 2m-12 9c4-4 9-4 13-1m-14 3 1 2m7-2 1 3" fill="none" stroke-width="1.9"/>
    </g>

    <g stroke="#b68da0" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">
      <path d="M699 227h9l-4 40h-6Z" fill="#e5c9cd"/>
      <path d="M789 226h8l-4 42h-6Z" fill="#e5c9cd"/>
      <path d="M697 224h101v16H697Z" fill="#e5c9cd"/>
      <path d="M699 235h96" fill="none" stroke-width="1.05"/>
      <path d="m691 221 10-6h96l5 6v7H691Z" fill="#f1dedf"/>
      <path d="M692 221h109" fill="none"/>
      <path d="M752 215v-25m-9 25h19" fill="none"/>
      <path d="m736 192 7-22h18l8 22c-8 3-24 3-33 0Z" fill="#f6e5da"/>
      <path d="m745 174-4 15m17-15 5 15" fill="none" stroke="#d3aaaf" stroke-width="1"/>
    </g>

    <g stroke="#b48698" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">
      <g transform="translate(-19 2)">
        <path d="m806 281 28-10 24 10-27 12-25-8Z" fill="#f1d9cb"/>
        <path d="m806 281 24 10 28-10v6l-28 11-24-11Zm24 10v7" fill="#e2bcb4"/>
        <path d="m821 281 14-5 4 9Z" fill="#fff1de"/>
        <path d="m826 281 1 1m7-2 1 1" fill="none" stroke="#bb7887"/>
      </g>
      <g transform="translate(735 297) rotate(-10)">
        <path d="M-1 0c9-1 20-10 29-8m-29 8c10 1 22-4 33-3m-33 3c11 1 20 3 32 3m-32-3c10 4 20 8 28 9m-28-9c7 4 13 9 21 12" fill="none" stroke="#825b70" stroke-width="1.65"/>
        <rect x="-20" y="-3.5" width="21" height="7" rx="2.5" fill="#997081" stroke="#825b70"/>
        <path d="M-16-2v4m4-4v4m4-4v4m4-4v4" fill="none" stroke="#e8c2cc" stroke-width="1.1"/>
      </g>
      <g transform="translate(855 273) rotate(12)" stroke="#534550" stroke-width="1.15">
        <path d="M-16-2c-8-5-9 3-3 6m35-6c8-5 9 3 3 6" fill="none"/>
        <path d="M-17-4c5-4 11-3 17 1 6-4 12-5 17-1l-2 8c-2 5-10 5-15 0-5 5-13 5-15 0ZM-13-1c0 4 6 6 9 2-3-3-6-3-9-2ZM13-1c-3-1-6-1-9 2 3 4 9 2 9-2Z" fill="#534550" fill-rule="evenodd"/>
      </g>
      <g data-room-prop="briefs" transform="translate(205 315) rotate(-9) scale(1.45)">
        <path d="M-18-8c12 2 24 2 36 0l-2 8C10 0 6 3 4 9h-8c-2-6-6-9-12-9Z" fill="#dc9eb0"/>
        <path d="M-18-8c12 2 24 2 36 0l-1 4c-11 2-23 2-34 0Z" fill="#f2d0d8"/>
        <path d="M-13 0c5 2 7 5 9 9m17-9c-5 2-7 5-9 9" fill="none" stroke="#f6dbe1" stroke-width="1"/><path data-briefs-heart d="M0 5C-1 3-6 1-5-2c1-3 4-3 5 0 1-3 4-3 5 0C6 1 1 3 0 5Z" fill="#fff5ef" stroke="#b96e8b" stroke-width=".6"/>
      </g>
    </g>
  </svg>`;

  const thumbnail = `<svg viewBox="0 0 180 108" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
    <path d="M0 0h180v108H0Z" fill="#fcf8f4"/>
    <path d="M0 0h180v16H0Zm0 80h180v28H0Z" fill="#f4e4e4"/>
    <g stroke="#ad7c90" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round">
      <path d="M0 16h180M0 80h180" stroke="#d9b6c2"/>
      <path d="M51 49c-9 3-9 19-6 29h13c3-13 2-25-7-29Z" fill="#fffaf5"/>
      <path d="M46 40c-4-5-8-12-6-14 3-2 8 6 10 11l2-1c0-6 3-12 5-11 3 0 0 8-1 13 6 4 6 12 1 15-7 4-13-1-13-7 0-3 0-4 2-6Z" fill="#fffaf5"/>
      <path d="M48 41c2-3 7-3 9 0 2 5-1 9-4 9-4 0-6-3-5-9Zm1 3h1m4 0h1" fill="none" stroke-width=".85"/>
      <path d="M19 30h26v49H19Zm38 0h26v49H57Z" fill="#ecd6da"/>
      <path d="M23 45h18m-18 15h18m-18 14h18m20-29h18m-18 15h18m-18 14h18M25 44v-9m4 9v-7m5 7v-10m5 24v-9m-6 9v-8m29-6v-9m4 9v-6m6 6v-9m4 23v-9m-6 9v-7" fill="none"/>
      <g transform="translate(11 2) scale(.87)" fill="#fffaf5">
        <path d="m87 20-5-7" fill="none" stroke="#c7879b" stroke-width="2.5"/>
        <circle cx="81" cy="12" r="2.5" fill="#f2d4db" stroke-width=".9"/>
        <path d="m113 24-26-8-2 6 26 10m15-8 26-8 2 6-26 10m-17-5c-9-1-15-5-19-11m35 11c8-1 13-5 17-11"/>
        <path d="M111 24h15l2 13c-5 4-12 4-19 0Z"/>
        <path d="M110 36c3-5 14-4 17 1-1 6-5 8-9 8s-8-3-8-9Z"/>
        <path d="M113 42c2-4 8-4 10 0 2 6-8 7-10 0Z"/>
        <path d="M112 45c4 3 10 3 13 0-1 5-6 8-12 6Z"/>
        <path d="m86 14 5 1-1 8-5-1Zm64 1 5-1 1 8-5 1Zm-58-2 4 1-1 6-4-1Zm51 1 4-1 1 6-4 1Z" fill="#f2e5da" stroke="#b28b91" stroke-width=".7"/>
      </g>
      <path d="M91 77V65c0-4 3-6 7-6h21c4 0 7 2 7 6v12m-38 2v-9c0-3 3-4 5 0l3 4h28l2-4c2-4 5-3 5 0v9Zm4 0v6m36-6v5" fill="#e4b9c6"/>
      <g fill="#fffaf5">
        <path d="M132 83c9 0 13-3 19-3 6-1 10 2 12 5-8 5-20 0-31 2Z"/>
        <path d="M146 81h6l3 5-8 1Z"/>
        <circle cx="165" cy="82" r="5"/>
        <path d="M160 81c1-4 6-6 9-2l3 2Z"/>
      </g>
      <path d="M136 71h28v5h-28Zm3 5h3v11h-3Zm21 0h2v12h-2Z" fill="#ecd6da"/>
      <path d="M150 71v-6m-7 0 3-8h7l4 8Z" fill="#f2e5da"/>
      <path d="m158 91 8-3 7 3-7 4Z" fill="#eac7b8"/>
      <g data-room-prop="briefs" transform="translate(21 96) rotate(-9) scale(1.45)"><path d="M-5-3q5 1 10 0L4 0Q1 0 1 3h-2Q-1 0-4 0Z" fill="#dc9eb0" stroke-width=".6"/><path data-briefs-heart d="M0 1.6c-4-2-2.5-4 0-2.5 2.5-1.5 4 .5 0 2.5Z" fill="#fff5ef" stroke="none"/></g>
      <path d="m141 95 5-1m0 0 7-3m-7 3 8-1m-8 1 7 2" fill="none" stroke="#825b70" stroke-width=".85"/>
      <path d="M169 98q2-2 4 0 2-2 4 0l-1 2q-2 1-3-1-1 2-3 1Z" fill="#534550" stroke="none"/>
    </g>
  </svg>`;

  const hotspots = [
    { id: 'monk', label: 'Monk', x: 314, y: 71, width: 69, height: 196 },
    { id: 'delivery', label: 'Pizza delivery driver', x: 650, y: 233, width: 164, height: 44 },
    { id: 'santa', label: 'Santa', x: 470, y: 42, width: 248, height: 118 }
  ];

  const rgb = color => [1, 3, 5].map(offset => parseInt(color.slice(offset, offset + 2), 16));
  const daylightPalette = [
    ['#fffaf5', '#fff3dc'], ['#f8eeee', '#eed9c1'], ['#f1dfe1', '#d5b3ac'],
    ['#e4c9cf', '#bf9195'], ['#c9a4b1', '#9f7e8d'], ['#eac7b8', '#d09b8e'],
    ['#d2e3db', '#a3b5a4'], ['#dfc3a0', '#d9bd9c'], ['#a77c90', '#846776'],
    ['#5e4b58', '#5c4759']
  ].map(([original, daylight]) => [rgb(original), daylight]);

  function applyDaylight(room) {
    room.querySelectorAll('[fill]').forEach(node => {
      const fill = node.getAttribute('fill');
      if (!/^#[\da-f]{6}$/i.test(fill)) return;
      const original = rgb(fill);
      let nearest;
      let distance = Infinity;
      for (const [candidate, daylight] of daylightPalette) {
        const delta = candidate.reduce((sum, channel, i) => sum + (channel - original[i]) ** 2, 0);
        if (delta < distance) {
          nearest = daylight;
          distance = delta;
        }
      }
      node.setAttribute('fill', nearest);
    });
   const surfaces=[...room.children].filter(n=>n.tagName.toLowerCase()==='path').slice(0,4);
   ['#edd7bd','#dac0b2','#bc999d','#c1b09f'].forEach((c,i)=>surfaces[i].setAttribute('fill',c));
   const light=document.createElementNS('http://www.w3.org/2000/svg','g');light.setAttribute('data-room-light','daylight');light.setAttribute('pointer-events','none');
   light.innerHTML='<path fill="#fff0d2" d="M118 61H468L674 256H118Z"/><path fill="#e8d3b0" d="M118 256h556l206 159H0v-106Z"/><path fill="#937e83" d="m235 256 79-2 96 63-127-22zM474 257l139-7 165 91-134-15zM747 256l45 5 139 81-46 4z"/><path fill="#a88c91" d="M173 59h650v11H183Z"/>';
   surfaces[3].after(light);
   room.querySelectorAll('g[transform="translate(231 93)"],g[transform="translate(369 93)"]').forEach(shelf=>{
    shelf.querySelectorAll(':scope > path,:scope > rect').forEach(n=>{const c=n.getAttribute('fill');if(c==='#d5b3ac')n.setAttribute('fill','#9eafa0');else if(c==='#bf9195')n.setAttribute('fill','#658880');});
   });
   room.querySelectorAll('[stroke]').forEach(n=>{const c=n.getAttribute('stroke');if(c&&c!=='none'&&c!=='#fffaf6')n.setAttribute('stroke',n.closest('[data-caught-art]')?'#b5718b':'#c18f9f');});
   // Small costume accents; retain every original curve and character expression.
   const characterColors={
    monk:{base:'#f7dfd0',paths:[['M336 242','#b8ccc0'],['M324 143','#fff0e6'],['M332 127','#f5d7c9'],['M349 143','#f5d7c9']]},
    santa:{base:'#fff0e6',paths:[['M635 80','#e4b0b6'],['M616 98','#e4b0b6'],['M620 86','#dfa2ad'],['M627 130','#f2d2c2'],['M620 160','#dfa2ad'],['m617 88','#a88799']]},
    delivery:{base:'#f4d9c9',paths:[['M627 241','#b8ccc0'],['M749 246c-4','#dfa2ad'],['M771 239','#e4b0b6'],['M529 252','#c2a4b1'],['M531 275','#c2a4b1']]}
   };
   for(const [id,colors] of Object.entries(characterColors)){
    const character=room.querySelector(`[data-caught-art="${id}"]`);character.setAttribute('fill',colors.base);
    character.querySelectorAll(':scope > path').forEach(path=>{
     const accent=colors.paths.find(([start])=>path.getAttribute('d')?.startsWith(start));if(accent)path.setAttribute('fill',accent[1]);
    });
   }
  }

  window.caughtRoomArt = { svg, hotspots, thumbnail, applyDaylight };
}());
