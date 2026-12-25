/* ===== Sections + projects (company name only for now) ===== */
window.SECTIONS = [
  { id:'home',        icon:'home',   group:'general' },
  { id:'marketing',   icon:'chart',  group:'portfolio', projects:[
      'Unimed','Almanza','Darkmatter','Zeta Marketing','Workfit.pt','Mamma Jamma',
      'Algar','Artists','Mr Fritz','Equilíbrio Studio',
      'Musa Foods','Dori Finance','Feat Social','Laboratório CheckUp','O Tal Catering'
  ]},
  { id:'branding',    icon:'pen',    group:'portfolio', projects:[
      'Nevata','Musa','Tattool','EL Jóias'
  ]},
  { id:'ai',          icon:'spark',  group:'portfolio', projects:[
      'Sklad','Combaine','Marketrix'
  ]},
  { id:'communities', icon:'users',  group:'portfolio', pat:['bn-e','bn-a','bn-d','bn-c','bn-e'], projects:[
      'Edublin','Founders Running Club','351 Startup','MotoGP Brasil','Co.Labora'
  ]},
  { id:'offtopic',    icon:null,     group:'portfolio', hideCount:true, titleKey:'offtopic_title', projects:[
      'Drummer','Motorcyclist','Triathlete','Barista'
  ]},
];

/* card metadata: theme label + icon */
window.PROJECT_META = {
  'Unimed':        { theme:'Health',             icon:'doctor' },
  'Almanza':       { theme:'Insurance',          icon:'contract' },
  'Darkmatter':    { theme:'AI Consulting',      icon:'robot' },
  'Workfit.pt':    { theme:'Health',             icon:'nurse' },
  'Zeta Marketing':{ theme:'Advertising',        icon:'computer' },
  'Mamma Jamma':   { theme:'Food',               icon:'meal' },
  'Mr Fritz':      { theme:'Food & Franchising', icon:'meal' },
  'Algar':         { theme:'Tech Consulting',    icon:'laptop' },
  'Artists':       { theme:'Entertainment',      icon:'mic' },
  'Equilíbrio Studio':{ theme:'Fitness & Pilates', icon:'gym' },
  'Musa Foods':    { theme:'Fresh Foods',        icon:'bowl' },
  'Dori Finance':  { theme:'Fintech',            icon:'coins' },
  'Feat Social':   { theme:'Digital Marketing', icon:'chatheart' },
  'Laboratório CheckUp':{ theme:'Diagnostics',   icon:'doctor' },
  'O Tal Catering':{ theme:'Catering',           icon:'meal' },
  'Nevata':        { theme:'Artisanal Ice Creams', icon:'icecream' },
  'Musa':          { theme:'Fresh Foods',        icon:'bowl' },
  'Tattool':       { theme:'SaaS',               icon:'tablet' },
  'EL Jóias':      { theme:'Handmade Jewelry',   icon:'diamond' },
  'Edublin':       { icon:'clover' },
  'Founders Running Club':{ icon:'sneaker' },
  '351 Startup':   { icon:'computer' },
  'Co.Labora':     { icon:'handshake' },
  'MotoGP Brasil': { icon:'moto' },
  'Drummer':       { icon:'drum' },
  'Motorcyclist':  { icon:'moto' },
  'Triathlete':    { icons:['swim','sneaker','bike'] },
  'Barista':       { icon:'bean' },
  'Marketrix':     { icon:'matrix' },
  'Combaine':  { icon:'hanger' },
  'Sklad':         { icon:'chatglobe' }
};

/* projects that have a presentation to view in-card (no download) */
/* IMAGE GALLERIES (preferred — bulletproof). Fill once page images are added:
   'Nevata': { dir:'assets/nevata/', count:33, ext:'jpg' }  → expects page-01.jpg … page-33.jpg */
window.PROJECT_GALLERIES = {
  'Nevata':   { dir:'assets/nevata/pages/',  count:33, ext:'jpg' },
  'EL Jóias': { dir:'assets/eljoias/pages/', count:10, ext:'jpg' },
  'Tattool':  { dir:'assets/tattool/pages/', count:15, ext:'jpg' },
  'Musa':     { dir:'assets/musa/pages/',    count:26, ext:'jpg' },
};

/* PDF fallback (works in a real browser; can render imperfectly on some files) */
window.PROJECT_DOCS = {};
window.DOC_LABEL = { en:'Presentation', ptbr:'Apresentação', ptpt:'Apresentação', es:'Presentación', fr:'Présentation', de:'Präsentation', it:'Presentazione' };

/* per-project partnership credit — replaces the "Presentation" tag. {name,url} */
window.PROJECT_CREDITS = {
  'Nevata':   { name:'Raphael Lalli',  url:'https://raphalalli.com.br/' },
  'Musa':     { name:'Raphael Lalli',  url:'https://raphalalli.com.br/' },
  'Tattool':  { name:'Paulo Ribeiro',  url:'https://pauloribeiro.me/' },
  'EL Jóias': { name:'V. Neto',        url:'https://www.valdivinoneto.squarespace.com' },
};

/* ===== Capas do deck (js/deck.js): uma por projeto =====
   PROJECT_LOGOS: logo do site oficial, com fundo transparente. bg = cor do card, w = largura em %.
   PROJECT_SHOTS: imagem 5:6 (600x720) em assets/deck/.
   PROJECT_POSTERS: cartaz tipográfico para quem não tem site. l = layout (stack, wall, crop, vertical). */
window.PROJECT_LOGOS = {
  'Unimed':         { src:'assets/logos/unimed.webp',     bg:'#00995d', w:74 },
  'Almanza':        { src:'assets/logos/almanza.webp',    bg:'#3c405d', w:46 },
  'Darkmatter':     { src:'assets/logos/darkmatter.webp', bg:'#0b0b0c', w:74 },
  'Mamma Jamma':    { src:'assets/logos/mammajamma.webp', bg:'#0a1512', w:72 },
  'Algar':          { src:'assets/logos/algar.webp',      bg:'#2ebca4', w:70 },
  'Mr Fritz':       { src:'assets/logos/mrfritz.webp',    bg:'#fed51b', w:82 },
  'Equilíbrio Studio':{ src:'assets/logos/equilibrio.webp', bg:'#ffffff', w:76 },
  'Musa Foods':     { src:'assets/logos/musa.webp',       bg:'#3a2230', w:72 },
  'Dori Finance':   { src:'assets/logos/dori.webp',       bg:'#dcf7e8', w:78 },
  'Feat Social':    { src:'assets/logos/featsocial.webp', bg:'#f8f6f3', w:44 },
  'Laboratório CheckUp':{ src:'assets/logos/checkup.webp', bg:'#0062a9', w:74 },
  'O Tal Catering': { src:'assets/logos/otal.webp',       bg:'#e9cfb0', w:54 },
  'Sklad':          { src:'assets/logos/sklad.webp',      bg:'#111a30', w:66 },
  'Combaine':       { src:'assets/logos/combaine.webp',   bg:'#d6cafc', w:74 },
  'Marketrix':      { src:'assets/logos/marketrix.webp',  bg:'#ffe9d8', w:74 },
  'Edublin':        { src:'assets/logos/edublin.webp',    bg:'#00a541', w:72 },
  'Founders Running Club':{ src:'assets/logos/frc.webp',  bg:'#0b0b0c', w:78 },
  '351 Startup':    { src:'assets/logos/351.webp',        bg:'#338edf', w:76 },
  'Co.Labora':      { src:'assets/logos/colabora.webp',   bg:'#000000', w:64 },
};
window.PROJECT_SHOTS = {
  'Nevata':      'assets/deck/nevata-1.jpg',
  'Musa':        'assets/deck/musa-1.jpg',
  'Tattool':     'assets/deck/tattool-1.jpg',
  'EL Jóias':    'assets/deck/eljoias-1.jpg',
  'Drummer':     'assets/deck/drummer-1.jpg',
  'Motorcyclist':'assets/deck/motorcyclist-1.jpg',
  'Triathlete':  'assets/deck/triathlete-1.jpg',
  'Barista':     'assets/deck/barista-1.jpg',
};
window.PROJECT_POSTERS = {
  'Zeta Marketing': { l:'crop',     big:'Z', w:400, bg:'#1f4e8c', fg:'#cfe1f6' },
  'Workfit.pt':     { l:'crop',     big:'W', w:640, bg:'#84bd14', fg:'#1f2d05' },
  'Artists':        { l:'wall',     words:['Dino Fonseca','Jhean Marcell','Alex Cohen','Ivan Barreto'], hi:4, bg:'#7a55c6', fg:'#f1e9ff' },
  'MotoGP Brasil':  { l:'vertical', icon:'moto', bg:'#f2c521', fg:'#17130a' },
};
