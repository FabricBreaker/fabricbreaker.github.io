const byId = id => document.getElementById(id);
const layers = byId('layers');
let seed = 67;
function random() {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
}

// Project each data tile onto an isometric plane, drawing distant tiles first.
function plane(y, broken, healed) {
  let svg = '<g transform="translate(267 '+y+')">';
  for (let row=0; row<10; row++) {
    for (let col=0; col<10; col++) {
      const x = (col-row)*18;
      const z = (col+row-9)*8.9;
      const split = broken && Math.abs(x + z*.65) < 62;
      const offset = split ? (random()-.5)*86 : 0;
      const angle = split ? (random()-.5)*65 : 0;
      const front = split ? '#ff572d' : healed ? '#183ce5' : '#7496ea';
      const side = split ? '#bd351c' : healed ? '#112d9a' : '#4869bd';
      const top = split ? (random()>.5?'#ff7547':'#ffae77') : healed ? 'url(#solid)' : 'url(#sheet)';
      svg += `<g transform="translate(${x+(split?(random()-.5)*53:0)} ${z+offset}) rotate(${angle})" stroke-width=".65" stroke-linejoin="round">
        <path d="M-17 0v10l17 8.5v-10Z" fill="${front}" stroke="${front}"/>
        <path d="M17 0v10L0 18.5v-10Z" fill="${side}" stroke="${side}"/>
        <path d="M-17 0 0-8.5 17 0 0 8.5Z" fill="${top}" stroke="${split?'#ffd4ba':'#fff'}"/></g>`;
    }
  }
  return svg+'</g>';
}
layers.innerHTML = '<path d="M267 340 440 418 267 497 94 418Z" fill="#3958cf" opacity=".24" filter="url(#shadow)"/><path d="M87 109V396M447 109V396M267 109V396" stroke="#7794da" stroke-dasharray="4 5"/>' +
  plane(392,false,true) + plane(250,true,false) + plane(105,false,false);
