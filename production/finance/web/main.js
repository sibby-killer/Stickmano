import * as THREE from './lib/three.module.js';
import * as T from './toon.js';
import * as P from './paint.js';
import { SHOTS, TOTAL, shotAt, camAt, dofAt, LIGHTS, lightFor, actorsAt, worldAt, fxAt } from './story.js';

const W = 1080, H = 1920;
const canvas = document.getElementById('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(W, H, false);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.NoToneMapping;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(40, W / H, 0.08, 1500);
const rx = (a) => a * Math.PI / 180;

// ---------- materials ----------
const grad = (() => { const d = new Uint8Array([90, 90, 90, 255, 255, 255, 255, 255]); const t = new THREE.DataTexture(d, 2, 1); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; })();
const toon = (opts) => new THREE.MeshToonMaterial({ gradientMap: grad, ...opts });
const texM = (c, rx_ = 1, ry_ = 1, color = '#ffffff') => toon({ map: P.tex(c, rx_, ry_), color });
const M = {
  plank: texM(P.planks(1), 1, 6), beam: texM(P.beam(2), 1, 2), beamDark: texM(P.beam(3, [28, 36, 30]), 1, 2),
  rot: texM(P.rotten(4), 1, 1), rotB: texM(P.rotten(14), 1, 1),
  stone: texM(P.stone(4), 1, 1), stoneMoss: texM(P.mossy(P.stone(4), 5, 1.2), 1, 1),
  grass: texM(P.grass(6), 40, 40), dirt: texM(P.dirt(7), 6, 30), plaster: texM(P.plaster(8), 1, 1), plaster2: texM(P.plaster(18, 28), 1, 1),
  roof: texM(P.roof(9), 2, 2), marble: texM(P.marble(10), 1, 1), marbleTop: toon({ color: '#ece2cf' }),
  trunk: toon({ color: '#6a4a32' }), cypress: toon({ color: '#3f6b36' }), pine: toon({ color: '#5c8a3c' }), bush: toon({ color: '#6c9a42' }),
  hill: toon({ color: '#7aa64c' }), hillFar: toon({ color: '#86ad60' }), mount: toon({ color: '#8fa7b8' }), snow: toon({ color: '#f4f6fa' }),
  iron: toon({ color: '#5c5a57' }), bronze: toon({ color: '#b08a4a' }), wood: toon({ color: '#7a5434' }), door: toon({ color: '#5a3a24' }),
  window: toon({ color: '#2b2430' }), red: toon({ color: '#b8282b' }),
};
M.banner = new THREE.MeshToonMaterial({ gradientMap: grad, map: P.tex(P.banner()), alphaTest: 0.5, side: THREE.DoubleSide });
// helmet
const helmetIn = P.tex(P.helmetInside()); helmetIn.wrapS = helmetIn.wrapT = THREE.ClampToEdgeWrapping;
M.helmIn = new THREE.MeshToonMaterial({ gradientMap: grad, map: helmetIn, side: THREE.BackSide });
M.helmOut = toon({ color: '#8f8a7e' });

// ---------- ink / normal-depth contract ----------
const NOINK = 'noink'; // userData flag: never outlined (cards, fx, water handled specially)
const ndMat = new THREE.ShaderMaterial({
  vertexShader: `varying vec3 vN; varying float vD; void main(){ vN = normalize(normalMatrix*normal); vec4 mv = modelViewMatrix*vec4(position,1.); vD = -mv.z; gl_Position = projectionMatrix*mv; }`,
  fragmentShader: `varying vec3 vN; varying float vD; void main(){ vec3 n = normalize(vN); if(!gl_FrontFacing) n = -n; gl_FragColor = vec4(n*.5+.5, vD); }`,
  side: THREE.DoubleSide,
});
const cardNd = (map) => new THREE.ShaderMaterial({
  uniforms: { map: { value: map } },
  vertexShader: `varying vec2 vUv; varying float vD; void main(){ vUv=uv; vec4 mv = modelViewMatrix*vec4(position,1.); vD=-mv.z; gl_Position=projectionMatrix*mv; }`,
  fragmentShader: `uniform sampler2D map; varying vec2 vUv; varying float vD; void main(){ if(texture2D(map,vUv).a<.5) discard; gl_FragColor=vec4(0.,0.,0.,vD); }`,
  side: THREE.DoubleSide,
});
const waterNd = new THREE.ShaderMaterial({
  vertexShader: `varying float vD; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.); vD=-mv.z; gl_Position=projectionMatrix*mv; }`,
  fragmentShader: `varying float vD; void main(){ gl_FragColor=vec4(.5,1.,.5,vD); }`,
});

// ---------- helpers ----------
const add = (geo, mat, x = 0, y = 0, z = 0, parent = scene, opts = {}) => {
  const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = opts.cast ?? true; m.receiveShadow = true; parent.add(m); return m;
};
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const uvScale = (geo, su, sv) => { const uv = geo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * su, uv.getY(i) * sv); return geo; };
/** box with world-scaled UVs per face (texel density 1 tile per `t` metres) */
const tbox = (w, h, d, t = 2) => {
  const g = box(w, h, d), uv = g.attributes.uv;
  const dims = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
  for (let f = 0; f < 6; f++) for (let k = 0; k < 4; k++) { const i = f * 4 + k; uv.setXY(i, uv.getX(i) * dims[f][0] / t, uv.getY(i) * dims[f][1] / t); }
  return g;
};

// ---------- sky ----------
const skyU = { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, sunDir: { value: new THREE.Vector3() }, sunCol: { value: new THREE.Color() }, sunSize: { value: 0 } };
const sky = new THREE.Mesh(new THREE.SphereGeometry(1200, 32, 16), new THREE.ShaderMaterial({
  uniforms: skyU, side: THREE.BackSide, depthWrite: false, fog: false,
  vertexShader: `varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `uniform vec3 top, hor, sunDir, sunCol; uniform float sunSize; varying vec3 vP;
    void main(){ float h = clamp(vP.y,0.,1.); vec3 c = mix(hor, top, pow(h, .55)); if(vP.y<0.) c = hor;
      float s = dot(normalize(vP), normalize(sunDir)); c += sunCol * (smoothstep(1.-sunSize, 1.-sunSize*.6, s) + .35*pow(max(s,0.), 24.)*step(.001,sunSize));
      gl_FragColor = vec4(c,1.); }`,
}));
sky.userData.sky = true; scene.add(sky);

// ---------- lights ----------
const hemi = new THREE.HemisphereLight('#ffffff', '#ffffff', 1); scene.add(hemi);
const sun = new THREE.DirectionalLight('#ffffff', 2); sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03; sun.shadow.radius = 2;
scene.add(sun); scene.add(sun.target);
scene.fog = new THREE.Fog('#ffffff', 40, 600);

// ---------- world ----------
const DECK = 0, waterU = {deep:{value:new THREE.Color()},shal:{value:new THREE.Color()},glint:{value:new THREE.Color()}};
const world = new THREE.Group();scene.add(world);const clouds=[];
const wall=toon({color:'#e5bf92'}), trim=toon({color:'#745041'}), lightwood=toon({color:'#c49264'}), darkwood=toon({color:'#604039'}), paper=toon({color:'#fff1d8'}), blue=toon({color:'#69a5b5'}), deepblue=toon({color:'#344556'});
const floor=add(tbox(13,.18,13,.9),M.plank,0,-.1,0,world);floor.material=texM(P.planks(1),8,8,'#c39873');
add(tbox(12,6,.22,2),wall,0,3,-4,world); add(tbox(.2,6,8,2),wall,-6,3,0,world);add(tbox(12,.2,.3,2),trim,0,.18,-3.84,world);
// Window: painted frame, split panes, distant hill and sun.
add(tbox(3.4,3.5,.2,1),trim,-3.3,3.75,-3.85,world);add(tbox(3.08,3.15,.08,1),toon({color:'#91cce4'}),-3.3,3.75,-3.7,world);
add(tbox(.12,3.15,.12,1),paper,-3.3,3.75,-3.61,world); add(tbox(3.08,.12,.12,1),paper,-3.3,3.75,-3.61,world);
let sunDisk=add(new THREE.CircleGeometry(.42,32),toon({color:'#ffdfa1'}),-4.2,4.7,-3.57,world);
for(let i=0;i<7;i++){let h=add(new THREE.SphereGeometry(.7,16,8),toon({color:i%2?'#92b981':'#7faf8e'}),-4.6+i*.45,2.38,-3.58,world);h.scale.set(1.2,.35,.06)}
// Desk and stool: substantial painted wood, hand-sized set dressing.
const desk=new THREE.Group();world.add(desk);add(tbox(3.6,.18,1.55,.7),M.plank,.4,1.48,-1.75,desk);for(let x of [-1.15,1.95])for(let z of [-2.35,-1.15])add(tbox(.16,1.45,.16,.5),darkwood,x,.73,z,desk);
// Keep foreground clear so the character is never hidden by furniture.
// Phone with physical glass, earpiece, button and screen notification.
const phone=new THREE.Group();world.add(phone);phone.position.set(.55,1.63,-1.64);phone.rotation.x=-.12;
add(tbox(.62,1.07,.10,.3),deepblue,0,.56,0,phone);add(new THREE.PlaneGeometry(.52,.88),toon({color:'#8fd0dc'}),0,.58,.057,phone);add(new THREE.PlaneGeometry(.43,.25),paper,0,.79,.062,phone);
add(tbox(.21,.02,.01,.2),trim,0,.66,.073,phone);add(tbox(.31,.018,.01,.2),trim,0,.59,.073,phone);add(new THREE.CircleGeometry(.035,12),paper,0,.13,.063,phone);
const cup=new THREE.Group();world.add(cup);cup.position.set(-.55,1.66,-1.78); add(new THREE.CylinderGeometry(.16,.12,.3,24),paper,0,.15,0,cup);let handle=add(new THREE.TorusGeometry(.085,.025,8,18),paper,.16,.16,0,cup);handle.rotation.y=Math.PI/2;
// Shelves and books
add(tbox(2.0,.13,.45,.5),darkwood,3.1,3.9,-3.58,world);for(let i=0;i<6;i++){const b=add(tbox(.16,.6,.28,.5),toon({color:['#c45c50','#dfa04d','#5c8299','#597f72','#d9b678','#965a76'][i]}),2.35+i*.19,4.25,-3.55,world);b.rotation.z=(i-2)*.025}
const books=new THREE.Group();world.add(books);books.position.set(1.48,1.64,-1.62);for(let i=0;i<3;i++)add(tbox(.52,.09,.39,.3),toon({color:['#ad6353','#668596','#d8af6b'][i]}),0,i*.11,0,books);
// Potted plant, wall clock and rug
add(new THREE.CylinderGeometry(.26,.18,.46,20),toon({color:'#be735c'}),3.5,.23,-2.9,world);for(let i=0;i<7;i++){const a=i*Math.PI*2/7,m=add(new THREE.SphereGeometry(.23,12,8),toon({color:i%2?'#538c65':'#7fae6d'}),3.5+Math.cos(a)*.24,.8+Math.sin(i)*.12,-2.9+Math.sin(a)*.18,world);m.scale.set(.62,1.55,.55)}
const clock=new THREE.Group();world.add(clock);clock.position.set(3.25,3.0,-3.68);add(new THREE.CircleGeometry(.49,32),trim,0,0,0,clock);add(new THREE.CircleGeometry(.43,32),paper,0,0,.01,clock);const clockHand=add(tbox(.025,.35,.02,.2),trim,0,.13,.03,clock);add(tbox(.27,.025,.02,.2),trim,.1,0,.03,clock);
const rug=add(new THREE.CircleGeometry(1.55,48),toon({color:'#b47772'}),0,.015,0,world);rug.rotation.x=-Math.PI/2;rug.scale.set(1.45,.8,1);
// Responsive message monster: separate pivot for squash, looming and reveal.
const monster=new THREE.Group();scene.add(monster);const monsterBody=add(tbox(1.35,1.15,.36,.5),toon({color:'#53415f'}),0,0,0,monster);for(const side of [-1,1]){let horn=add(new THREE.ConeGeometry(.16,.48,4),toon({color:'#342b3b'}),side*.48,.78,0,monster);horn.rotation.z=side*-.2;add(new THREE.SphereGeometry(.13,16,12),paper,side*.32,.12,.21,monster);add(new THREE.SphereGeometry(.052,12,8),toon({color:'#241a2d'}),side*.32,.12,.32,monster);let brow=add(tbox(.30,.055,.04,.2),toon({color:'#241a2d'}),side*.32,.34,.23,monster);brow.rotation.z=side*.25}add(tbox(.50,.06,.03,.2),toon({color:'#241a2d'}),0,-.26,.21,monster);
const broom=new THREE.Group();scene.add(broom);add(new THREE.CylinderGeometry(.025,.025,1.7,10),lightwood,0,.8,0,broom);add(new THREE.ConeGeometry(.25,.55,4),toon({color:'#d49c51'}),0,-.05,0,broom);
const notes=[];for(let i=0;i<6;i++){let n=new THREE.Group();scene.add(n);add(new THREE.CircleGeometry(.10,16),toon({color:'#ee825b'}),0,0,0,n);add(tbox(.035,.36,.025,.2),toon({color:'#ee825b'}),.08,.16,0,n);notes.push(n)}
const videoCards=[];for(let i=0;i<10;i++){let v=new THREE.Group();scene.add(v);add(tbox(.52,.36,.05,.3),toon({color:'#de806d'}),0,0,0,v);let play=add(new THREE.CircleGeometry(.07,3),paper,0,0,.04,v);play.rotation.z=-Math.PI/2;videoCards.push(v)}
// In-world finance ledger; this is a prop, not subtitles.
const ledgerCanvas=document.createElement('canvas');ledgerCanvas.width=1024;ledgerCanvas.height=1024;const ledgerCtx=ledgerCanvas.getContext('2d');const ledgerTexture=new THREE.CanvasTexture(ledgerCanvas);ledgerTexture.colorSpace=THREE.SRGBColorSpace;
const ledger=new THREE.Group();scene.add(ledger);ledger.position.set(.55,2.05,-1.30);
add(tbox(1.48,1.48,.10,.5),deepblue,0,0,0,ledger);const ledgerScreen=add(new THREE.PlaneGeometry(1.36,1.36),new THREE.MeshBasicMaterial({map:ledgerTexture}),0,0,.06,ledger);let lastLedger='';
function drawLedger(kind){if(kind===lastLedger)return;lastLedger=kind;let c=ledgerCtx;c.fillStyle='#f8f0dc';c.fillRect(0,0,1024,1024);c.fillStyle='#24364c';c.fillRect(0,0,1024,150);c.fillStyle='#fff';c.font='bold 68px sans-serif';c.textAlign='center';c.fillText('ACCOUNT',512,102);c.fillStyle='#526271';c.font='bold 54px sans-serif';c.fillText(kind==='rate'?'INTEREST RATE':kind==='interest'?'INTEREST ADDED':kind==='payment'?'PAYMENT':kind==='paid'?'TOTAL PAID':'BALANCE',512,280);c.fillStyle=kind==='interest'?'#b65049':'#22384d';c.font='bold 160px sans-serif';c.fillText(kind==='rate'?'24%':kind==='interest'?'+$20':kind==='payment'?'−$20':kind==='paid'?'$240':'$1,000',512,490);c.font='bold 52px sans-serif';c.fillStyle='#637277';c.fillText(kind==='rate'?'APR / YEAR':kind==='paid'?'12 PAYMENTS':kind==='balance'?'STILL OWED':'ILLUSTRATIVE EXAMPLE',512,620);c.fillStyle='#c7d8d3';c.fillRect(130,720,764,30);c.fillRect(130,790,540,25);ledgerTexture.needsUpdate=true;}
const coins=[];for(let i=0;i<12;i++){const c=add(new THREE.CylinderGeometry(.115,.115,.035,24),toon({color:'#eabf57'}),0,0,0,scene);c.rotation.x=Math.PI/2;coins.push(c)}
const calendar=new THREE.Group();scene.add(calendar);calendar.position.set(-2.9,3.3,-3.55);add(tbox(1.1,1.2,.12,.4),paper,0,0,0,calendar);add(tbox(1.1,.25,.14,.4),toon({color:'#bd655c'}),0,.48,.02,calendar);for(let i=0;i<12;i++)add(tbox(.16,.10,.02,.2),toon({color:'#73848a'}),-.35+(i%4)*.22,.16-Math.floor(i/4)*.2,.08,calendar);
const helmet=new THREE.Group();scene.add(helmet);helmet.visible=false;
// ---------- cards ----------
const CW = 1200, CH = 2000, CM = 2.25; // canvas px, card height in metres (design 600x1000 -> 2.25 m)
const cardGeo = new THREE.PlaneGeometry(CM * 0.6, CM); cardGeo.translate(0, CM / 2 - CM * 0.025, 0);
const blobTex = P.tex(P.radial('20,14,30', 0.6));
class Card {
  constructor(scale = 1) {
    [this.c, this.g] = (() => { const c = document.createElement('canvas'); c.width = CW; c.height = CH; return [c, c.getContext('2d')]; })();
    this.t = new THREE.CanvasTexture(this.c); this.t.colorSpace = THREE.SRGBColorSpace; this.t.anisotropy = 4;
    this.mat = new THREE.MeshBasicMaterial({ map: this.t, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide, fog: true });
    this.mesh = new THREE.Mesh(cardGeo, this.mat); this.mesh.userData.nd = cardNd(this.t); this.mesh.castShadow = true;
    this.mesh.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: this.t, alphaTest: 0.5 });
    this.blob = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, depthWrite: false, fog: true }));
    this.blob.rotation.x = -Math.PI / 2; this.blob.userData.ndSkip = true; this.blob.renderOrder = 1;
    scene.add(this.mesh); scene.add(this.blob); this.key = ''; this.mesh.visible = this.blob.visible = false;
  }
  draw(key, fn) {
    if (key === this.key) return; this.key = key;
    const g = this.g; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, CW, CH); g.setTransform(CW / 600, 0, 0, CH / 1000, 0, 0);
    const p = new T.Pen(g); fn(p); this.t.needsUpdate = true;
  }
}
const cards = []; const getCard = (i) => cards[i] || (cards[i] = new Card());

// ---------- render targets & post ----------
const rtColor = new THREE.WebGLRenderTarget(W, H, { samples: 4, type: THREE.HalfFloatType });
const rtNd = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
const rtInk = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType });
const fsCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), fsGeo = new THREE.PlaneGeometry(2, 2);
const fs = (mat) => { const s = new THREE.Scene(); s.add(new THREE.Mesh(fsGeo, mat)); return s; };
const inkU = { col: { value: rtColor.texture }, nd: { value: rtNd.texture }, res: { value: new THREE.Vector2(W, H) }, px: { value: 1.6 }, fogCol: { value: new THREE.Color() },
  sat: { value: 1.08 }, lift: { value: new THREE.Color(0, 0, 0) }, gain: { value: new THREE.Color(1, 1, 1) }, vig: { value: 0.22 }, flash: { value: 0 } };
const inkScene = fs(new THREE.ShaderMaterial({ uniforms: inkU, vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,
  fragmentShader: `uniform sampler2D col, nd; uniform vec2 res; uniform float px, sat, vig, flash; uniform vec3 fogCol, lift, gain; varying vec2 vUv;
  float edgeAt(vec2 uv, float r){
    vec4 c = texture2D(nd, uv); if (dot(c.rgb,c.rgb) < .01) return 0.; float d = c.a; vec3 n = c.rgb*2.-1.;
    float e = 0.; float rr = r * clamp(7./d, .62, 1.25);
    for (int i=0;i<16;i++){ float a = float(i)*.785398 + (i>7 ? .39 : 0.); float k = i>7 ? .5 : 1.;
      vec2 o = vec2(cos(a), sin(a))*rr*k/res; vec4 s = texture2D(nd, uv+o);
      float ds = s.a; bool card = dot(s.rgb,s.rgb) < .01;
      if (card && ds > 0.) continue;            // character cards: never outlined by the world ink
      if (card) ds = 1e4;                        // sky
      vec3 ns = s.rgb*2.-1.;
      e = max(e, smoothstep(.006, .02, (ds - d)/d));                           // depth jump, near side only
      if (!card && abs(ds-d)/d < .06) e = max(e, smoothstep(.88, .72, dot(n, ns)) * .9); // crease
    }
    return e * (1. - smoothstep(140., 520., d)*.8);
  }
  void main(){
    vec3 c = texture2D(col, vUv).rgb;
    float e = edgeAt(vUv, px);
    c = mix(c, vec3(.012,.01,.014), e);
    if (flash < -0.5) c = vec3(e);
    float l = dot(c, vec3(.299,.587,.114)); c = mix(vec3(l), c, sat);
    c = c*gain + lift;
    vec2 q = vUv-.5; c *= 1. - vig*dot(q*vec2(1.,.75), q*vec2(1.,.75))*2.2;
    c = mix(c, vec3(1.), flash);
    gl_FragColor = vec4(c,1.); }` }));
const dofU = { src: { value: rtInk.texture }, nd: { value: rtNd.texture }, res: { value: new THREE.Vector2(W, H) }, focus: { value: 5 }, cinf: { value: 0 }, near: { value: 1 } };
const dofScene = fs(new THREE.ShaderMaterial({ uniforms: dofU, vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,
  fragmentShader: `uniform sampler2D src, nd; uniform vec2 res; uniform float focus, cinf, near; varying vec2 vUv;
  float coc(vec2 uv){ float d = texture2D(nd, uv).a; if (d <= 0.) d = 2000.; float k = 1. - focus/d; return k > 0. ? cinf*k : min(-k*cinf*near, cinf*1.4); }
  void main(){
    float c0 = coc(vUv);
    if (cinf < .5 || c0 < .6) { gl_FragColor = linearToOutputTexel(vec4(texture2D(src, vUv).rgb, 1.)); return; }
    vec3 acc = vec3(0.); float wsum = 0.;
    for (int i=0;i<48;i++){ float fi = float(i); float r = sqrt((fi+.5)/48.); float a = fi*2.39996;
      vec2 o = vec2(cos(a), sin(a))*r*c0/res; float cs = coc(vUv+o);
      float w = smoothstep(r*c0-1.5, r*c0+.5, cs + .5);
      acc += texture2D(src, vUv+o).rgb*w; wsum += w; }
    gl_FragColor = linearToOutputTexel(vec4(acc/max(wsum,1e-3), 1.)); }` }));
// final copy with sRGB handled by the renderer output (we render to screen with linear->sRGB in the shader chunk)
dofScene.children[0].material.toneMapped = false;

// ---------- per-frame state ----------
const tmpV = new THREE.Vector3();
function applyLight(L, f) {
  hemi.color.set(L.sky); hemi.groundColor.set(L.ground); hemi.intensity = L.hemi;
  sun.color.set(L.sun); sun.intensity = L.sunI;
  scene.fog.color.set(L.fog); scene.fog.near = L.fogNear; scene.fog.far = L.fogFar;
  skyU.top.value.set(L.skyTop); skyU.hor.value.set(L.skyHor); skyU.sunCol.value.set(L.sunDisc || '#000'); skyU.sunSize.value = L.sunSize || 0;
  inkU.sat.value = L.sat; inkU.gain.value.set(L.gain || '#ffffff'); inkU.lift.value.set(L.lift || '#000000');
  waterU.deep.value.set(L.waterDeep); waterU.shal.value.set(L.waterShal); waterU.glint.value.set(L.glint);
}
function placeSun(L, focus) {
  // sun direction from azimuth/elevation in world space
  const az = rx(L.az), el = rx(L.el); tmpV.set(Math.cos(el) * Math.cos(az), Math.sin(el), Math.cos(el) * Math.sin(az));
  skyU.sunDir.value.copy(tmpV);
  sun.position.copy(focus).addScaledVector(tmpV, 80); sun.target.position.copy(focus);
  const ext = L.shadowExt || 30, sc = sun.shadow.camera; sc.left = -ext; sc.right = ext; sc.top = ext; sc.bottom = -ext; sc.near = 1; sc.far = 200; sc.updateProjectionMatrix();
}

function worldState(S, f) {
 const t=f/30;drawLedger(t<4.12?'balance':t<8.94?'rate':t<17.96?'balance':t<21.7?'interest':t<23.24?'payment':t<27.15?'balance':t<29.54?'paid':'balance');ledger.visible=true;phone.visible=false;calendar.scale.setScalar(t>=26.1&&t<32?1.4:1);coins.forEach((c,i)=>{c.visible=(t>=19.12&&t<23.24&&i===0)||(t>=26.12&&t<32&&i<Math.min(12,Math.floor((t-26.12)*3)+1));c.position.set(t>=26.12?1.75+(i%3)*.25:.55,t>=26.12?1.66+Math.floor(i/3)*.08:2.9+.15*Math.sin(t*5),t>=26.12?-1.25:-1.0)});const fear=t<4?1.0:t<17.96?.001:t<23.24?.65:t<32?1.05:t<37.75?.65:.001;
 monster.visible=fear>.01;monster.scale.setScalar(fear);monster.position.set(1.55,2.6+fear*.2,-2.5);monster.rotation.z=Math.sin(t*2.5)*.05;
 broom.visible=false;broom.position.set(-.42,.45,.68);broom.rotation.z=-.35+Math.sin(t*11)*.22;
 clockHand.rotation.z=-t*.2;
 cup.position.set(t>=10.3&&t<11.6?-.65:-.55,t>=10.3&&t<11.6?1.65:1.66,t>=10.3&&t<11.6?.6:-1.78);cup.rotation.z=t>=10.3&&t<11.6?-.18+.1*Math.sin(t*5):0;
 notes.forEach((n,i)=>{n.visible=false;n.position.set(-.7+Math.sin(t*3+i)*.5,1.8+i*.19,-.4-i*.03);n.rotation.z=Math.sin(t*4+i)*.15});
 for(let i=0;i<videoCards.length;i++){const v=videoCards[i];v.visible=false;v.position.set(Math.sin(i*2.4+t*.6)*1.55,2.0+(i%4)*.54,-2.6-i*.03);v.rotation.z=Math.sin(t*2+i)*.12;}
 books.rotation.z=t>26.6&&t<28.35?.22*Math.sin(t*7):0;books.position.x=t>26.6&&t<28.35?1.48+.3*Math.sin((t-26.6)*3):1.48;phone.rotation.z=t>44.4?.06*Math.sin(t*24):-.08;
}

function drawActors(list, cam) {
  cards.forEach((c) => { c.mesh.visible = c.blob.visible = false; });
  list.forEach((a, i) => {
    const c = getCard(i);
    c.draw(a.key, a.draw);
    c.mesh.visible = true; c.mesh.position.set(a.x, a.y, a.z);
    const s = a.s || 1; c.mesh.scale.set(s * (a.flip ? -1 : 1), s, s);
    c.mesh.rotation.set(0, Math.atan2(cam.position.x - a.x, cam.position.z - a.z) + (a.yaw || 0), a.roll || 0);
    c.mat.color.set(a.tint || '#ffffff'); c.mat.opacity = a.alpha ?? 1;
    c.mesh.castShadow = a.shadow !== false;
    c.mesh.renderOrder = a.order || 2;
    if (a.blob !== false && a.y < DECK + 0.5) { c.blob.visible = true; c.blob.position.set(a.x, (a.ground ?? DECK) + 0.02, a.z); c.blob.scale.set(0.95 * s, 0.6 * s, 1); }
  });
}

const helmetState = (h) => {
  helmet.visible = !!h; if (!h) return;
  helmet.position.set(h.x, h.y, h.z); helmet.rotation.set(h.rx || 0, h.ry || 0, h.rz || 0); helmet.scale.setScalar(h.s || 0.17);
};

const swapForNd = (on) => {
  scene.traverse((o) => {
    if (!o.isMesh) return;
    if (on) {
      o.userData.mat0 = o.material;
      if (o.userData.ndSkip) { o.userData.vis0 = o.visible; o.visible = false; return; }
      if (o === sky || o.userData.sky) { o.userData.vis0 = o.visible; o.visible = false; return; }
      o.material = o.userData.nd || ndMat;
    } else {
      o.material = o.userData.mat0; if (o.userData.vis0 !== undefined) { o.visible = o.userData.vis0; delete o.userData.vis0; }
    }
  });
};

window.renderFrame = (f) => {
  const S = shotAt(f), L = lightFor(S, f), C = camAt(f);
  applyLight(L, f);
  camera.position.set(...C.pos); camera.up.set(0, 1, 0); camera.lookAt(...C.look); camera.rotateZ(rx(C.roll || 0));
  camera.fov = C.fov; camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  const W_ = worldAt(f); worldState(W_, f);
  placeSun(L, new THREE.Vector3(...(C.shadowAt || C.look)));
  drawActors([...actorsAt(f, T), ...fxAt(f, T)], camera);
  helmetState(W_.helmet);
  sky.position.copy(camera.position);
  for (const c of clouds) c.quaternion.copy(camera.quaternion);
  // pass A: colour
  renderer.setRenderTarget(rtColor); renderer.setClearColor(0x000000, 1); renderer.clear(); renderer.render(scene, camera);
  // pass B: normal + depth
  const fog = scene.fog; scene.fog = null; const sm = renderer.shadowMap.enabled; renderer.shadowMap.enabled = false; renderer.shadowMap.autoUpdate = false;
  swapForNd(true); renderer.setRenderTarget(rtNd); renderer.setClearColor(0x000000, 0); renderer.clear(); renderer.render(scene, camera); swapForNd(false);
  scene.fog = fog; renderer.shadowMap.enabled = sm; renderer.shadowMap.autoUpdate = true;
  if (window.DEBUG_ND) { const dm = new THREE.MeshBasicMaterial({ map: rtNd.texture }); const ds = fs(dm); renderer.setRenderTarget(null); renderer.render(ds, fsCam); return true; }
  // ink + grade
  const D = dofAt(f);
  inkU.px.value = 2.5; inkU.flash.value = window.DEBUG_E ? -1 : (C.flash || 0); inkU.vig.value = L.vig ?? 0.22;
  renderer.setRenderTarget(rtInk); renderer.render(inkScene, fsCam);
  // lens
  dofU.focus.value = D.focus; dofU.cinf.value = D.cinf; dofU.near.value = D.near ?? 1;
  renderer.setRenderTarget(null); renderer.render(dofScene, fsCam);
  return true;
};
window.TOTAL = TOTAL;
window.ready = true;
