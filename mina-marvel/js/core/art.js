/* رسومات SVG أصلية (خيالية) */
window.Art = (function () {
  const tree = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-7" y="0" width="14" height="22" fill="#5b3a29"/>
    <path d="M0-120 34-70H18L48-30H28L62 4H-62L-28-30H-48L-18-70H-34Z" fill="#14503f"/>
    <path d="M-30-62Q0-48 30-66M-42-22Q0-6 44-26" stroke="#e9c46a" stroke-width="2.5" fill="none"/>
    ${[[-16,-78,"#e2485a"],[14,-86,"#f4cf7a"],[-24,-42,"#f4cf7a"],[20,-40,"#e2485a"],[-40,-6,"#8fb4ff"],[36,-8,"#f4cf7a"],[0,-16,"#e2485a"]]
      .map(([a,b,k])=>`<circle class="twinkle" cx="${a}" cy="${b}" r="4.5" fill="${k}"/>`).join("")}
    <path d="M0-136 5-124 17-123 8-115 11-103 0-110-11-103-8-115-17-123-5-124Z" fill="#f4cf7a"/></g>`;
  const gift = (x, y, col) => `<g transform="translate(${x} ${y})"><rect width="30" height="24" rx="2" fill="${col}"/>
    <rect x="12" width="6" height="24" fill="#f4cf7a"/><path d="M15 0C2-14 0 0 15 0C30 0 28-14 15 0" fill="none" stroke="#f4cf7a" stroke-width="3"/></g>`;
  const house = (x, y) => `<g transform="translate(${x} ${y})"><rect width="80" height="55" fill="#1b2450"/>
    <path d="M-8 2 40-34 88 2Z" fill="#e9eefc"/><rect class="glow" x="12" y="14" width="18" height="18" fill="#ffc869"/>
    <rect class="glow" x="50" y="14" width="18" height="18" fill="#ffc869"/><path d="M21 14v18M12 23h18M59 14v18M50 23h18" stroke="#1b2450" stroke-width="2"/></g>`;

  /* ولد وبنت واقفين، هي ساندة راسها على كتفه وهو حاضنها */
  const couple = `<g stroke="#f4cf7a" stroke-width="1.6" stroke-linejoin="round">
    <g fill="#070a1c">
      <path d="M196 246h15l-2 72h8v6h-18zM218 246h15l-3 72h8v6h-18z"/>
      <path d="M192 156q22-13 46 0 9 6 9 20l-4 76h-52l-4-76q0-14 5-20z"/>
      <circle cx="212" cy="126" r="21"/>
    </g>
    <g fill="#8e2340">
      <path d="M150 180q22-12 40 3l5 40 23 87q-48 13-96 0l24-90z"/>
    </g>
    <g fill="#070a1c">
      <path d="M152 311h9v13h-13zM176 312h9v12h-9z"/>
      <path d="M170 131c-30-4-37 24-34 42 2 14-6 24-13 30 18 6 34-1 38-14q22 0 29-17c6-22-2-39-20-41z"/>
      <circle cx="178" cy="153" r="17" fill="#f1c9a5"/>
      <path d="M160 156c-1-19 14-27 28-22 8 3 11 9 11 14q-18 2-27-9-3 12-12 17z"/>
      <path d="M236 168q6 28-12 44l-44 9q-9-2-4-10l39-13 3-28z"/>
    </g>
    <path d="M196 160q-22 8-36 28" fill="none" stroke="#070a1c" stroke-width="10" stroke-linecap="round"/>
  </g>
  <path d="M199 149q13 9 27 1l-3 13-9-4-7 22-8-3 5-21z" fill="#e2485a"/>
  <path d="M189 96c-7-11-23-1 0 13 23-14 7-24 0-13z" fill="#e2485a"/>`;

  const scene = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 360" role="img" aria-label="رسمة ولد وبنت حاضنين بعض في ليلة شتوية">
    <defs><linearGradient id="nt" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#0d1438"/><stop offset="1" stop-color="#4a2350"/></linearGradient></defs>
    <rect width="360" height="360" fill="url(#nt)"/><circle cx="276" cy="70" r="46" fill="#f7e2a8"/>
    <g fill="#fff">${Array.from({length:34},(_,i)=>`<circle cx="${(i*97)%360}" cy="${(i*53)%270}" r="${1+i%3*0.7}"/>`).join("")}</g>
    <g stroke="#e9c46a" stroke-width="1.5" fill="none"><path d="M0 24Q90 62 180 24T360 24"/></g>
    ${Array.from({length:11},(_,i)=>`<circle class="twinkle" cx="${15+i*33}" cy="${i%2?40:34}" r="5" fill="${["#e2485a","#f4cf7a","#8fb4ff"][i%3]}"/>`).join("")}
    ${house(8,252)}${tree(308,292,1.05)}
    <path d="M0 312Q90 290 190 314T360 306V360H0Z" fill="#e9eefc"/>
    ${couple}${gift(262,300,"#b7283c")}${gift(296,312,"#27509b")}${gift(96,316,"#b7283c")}</svg>`;

  const village = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 190" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    ${house(60,110)}${tree(200,160,0.8)}${house(270,125)}${tree(470,170,0.55)}${house(740,122)}${tree(900,162,0.95)}${house(990,105)}${tree(1130,165,0.7)}
    <path d="M0 160Q200 140 420 168T820 160T1200 162V190H0Z" fill="#dfe6fb"/>${gift(215,150,"#b7283c")}${gift(915,152,"#27509b")}</svg>`;

  const santa = `<svg viewBox="0 0 300 80" aria-hidden="true"><g fill="#070a1c" stroke="#e9c46a" stroke-width="1.2">
    ${[0,62,124].map(x=>`<g transform="translate(${x} 0)"><path d="M14 38q14-8 34 0l10-14 8 4-8 8-4 14-4 16h-4l1-16-18 1-8 16h-4l4-20z"/><path d="M58 24l-6-14m6 14 8-14m-11 7-7-3" fill="none"/></g>`).join("")}
    <path d="M222 36h20q4 14 26 10l14-16v30q-16 12-58 2z" fill="#b7283c"/><circle cx="252" cy="24" r="9" fill="#b7283c"/>
    <path d="M243 20l12-14 5 15z" fill="#b7283c"/><path d="M212 70h76q10 0 10-10M64 44 222 52" fill="none"/></g></svg>`;

  const person = (x, h, col, dress) => `<g transform="translate(${x} 250)" fill="${col}"><circle cy="${-h}" r="${h*0.14}" fill="#f1c9a5"/>
    ${dress ? `<path d="M0 ${-h*0.84}L${h*0.3} 0H${-h*0.3}Z"/>` : `<path d="M${-h*0.16} ${-h*0.82}h${h*0.32}V${-h*0.35}H${h*0.12}V0h${-h*0.09}V${-h*0.3}h${-h*0.06}V0h${-h*0.09}V${-h*0.35}H${-h*0.16}Z"/>`}</g>`;
  const dreamBase = inner => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 270" role="img"><rect width="320" height="270" rx="18" fill="#17204a"/>
    <circle cx="160" cy="130" r="100" fill="#f4cf7a" opacity=".14"/>${inner}<path d="M0 250h320v2a18 18 0 0 1-18 18H18A18 18 0 0 1 0 252Z" fill="#e9eefc"/></svg>`;
  const wedding = dreamBase(`<path d="M80 250V120a80 80 0 0 1 160 0v130" stroke="#e9c46a" stroke-width="5" fill="none"/>
    <path d="M135 100q-30 30-28 100l30-40z" fill="#fff" opacity=".6"/>${person(137,150,"#fff",true)}${person(185,168,"#070a1c")}
    <circle cx="160" cy="182" r="9" fill="#c43a4d"/>`);
  const family = dreamBase(`${tree(282,240,0.8)}${person(75,165,"#27509b")}${person(122,100,"#e9c46a")}${person(162,82,"#c43a4d",true)}${person(200,92,"#2f8a68")}${person(245,150,"#b7283c",true)}${gift(20,228,"#b7283c")}`);

  return { scene, village, santa, wedding, family,
    url: svg => "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg.replace(/class="[^"]*"/g, "")) };
})();
