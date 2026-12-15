import * as T from './three.module.js';
const W=540,H=960;
const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});renderer.setSize(W,H);renderer.setPixelRatio(1);renderer.outputColorSpace=T.SRGBColorSpace;renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;document.body.appendChild(renderer.domElement);
const scene=new T.Scene();scene.background=new T.Color('#a6d9eb');scene.fog=new T.Fog('#a6d9eb',18,50);
const camera=new T.PerspectiveCamera(37,W/H,.1,100); const hemi=new T.HemisphereLight('#fff7da','#665572',2.2);scene.add(hemi);const sun=new T.DirectionalLight('#fff2d0',3);sun.position.set(-5,9,5);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.camera.left=-8;sun.shadow.camera.right=8;sun.shadow.camera.top=8;sun.shadow.camera.bottom=-8;scene.add(sun);
const mats={};function mat(c){return mats[c]||(mats[c]=new T.MeshToonMaterial({color:c}));}function box(w,h,d,c,x,y,z){let m=new T.Mesh(new T.BoxGeometry(w,h,d),mat(c));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;scene.add(m);return m}function sphere(r,c,x,y,z){let m=new T.Mesh(new T.SphereGeometry(r,24,16),mat(c));m.position.set(x,y,z);m.castShadow=true;scene.add(m);return m}function cyl(r1,r2,h,c,x,y,z){let m=new T.Mesh(new T.CylinderGeometry(r1,r2,h,20),mat(c));m.position.set(x,y,z);m.castShadow=true;scene.add(m);return m}
box(22,.2,22,'#b8895b',0,-.1,0);for(let x=-10;x<11;x+=1) box(.025,.012,20,'#886041',x,.01,0);
box(12,7,.2,'#e2a970',0,3.5,-4.5);box(.2,7,12,'#dd9d70',-5.8,3.5,0);box(12,.18,.35,'#775140',0,6.5,-4.3);
// window and view
box(3.7,3.6,.12,'#714e46',-3.2,4,-4.34);box(3.35,3.25,.12,'#83cde9',-3.2,4,-4.24);box(.12,3.25,.08,'#f5e5c8',-3.2,4,-4.13);box(3.35,.12,.08,'#f5e5c8',-3.2,4,-4.13);sphere(.55,'#f5d17c',-4.2,4.95,-4.1);
// furniture desk
box(4,.25,1.8,'#805037',0,1.6,-1.8);for(let x of [-1.75,1.75])for(let z of [-2.5,-1.2])box(.18,1.55,.18,'#563e34',x,.8,z);box(1.7,.12,1,'#e1bb8c',.55,1.77,-1.8);
// plant and shelf
box(2.2,.14,.5,'#694735',3.6,4.3,-4.1);for(let i=0;i<5;i++){let b=box(.19,.7,.32,['#547786','#e58264','#d6c16d','#597a68','#c2706c'][i],2.9+i*.23,4.7,-4.05);b.rotation.z=(i-2)*.04}cyl(.35,.25,.6,'#d88763',4.15,1,-3.2);for(let i=0;i<5;i++){let a=i*6.28/5;let leaf=sphere(.3,'#538456',4.15+Math.cos(a)*.27,1.55+Math.sin(a)*.18,-3.2+Math.sin(a)*.18);leaf.scale.set(.6,1.6,.55)}
// phone as a 3d prop
const phone=new T.Group();scene.add(phone);const pb=new T.Mesh(new T.BoxGeometry(.72,1.3,.12),mat('#292838'));pb.position.z=0;phone.add(pb);const screen=new T.Mesh(new T.PlaneGeometry(.62,1.12),new T.MeshBasicMaterial({color:'#9bdfed'}));screen.position.z=.065;phone.add(screen);const panel=new T.Mesh(new T.PlaneGeometry(.5,.32),new T.MeshBasicMaterial({color:'#fff7e9'}));panel.position.set(0,.21,.07);phone.add(panel);phone.position.set(.7,2.38,-1.55);phone.rotation.z=-.1;
// cup
const cup=new T.Group();scene.add(cup);let cm=new T.Mesh(new T.CylinderGeometry(.2,.15,.36,20),mat('#f3efe4'));cup.add(cm);cup.position.set(-.8,1.95,-1.8);
// simple bean-style character card as canvas, redrawn for facial changes
const cvs=document.createElement('canvas');cvs.width=600;cvs.height=950;const ctx=cvs.getContext('2d');const tex=new T.CanvasTexture(cvs);tex.colorSpace=T.SRGBColorSpace;const character=new T.Mesh(new T.PlaneGeometry(2.2,3.48),new T.MeshBasicMaterial({map:tex,transparent:true,side:T.DoubleSide,depthWrite:false}));character.position.set(-.55,1.74,-.05);scene.add(character);
function drawActor(mode,t){const c=ctx;c.clearRect(0,0,600,950);c.lineCap='round';c.lineJoin='round';c.strokeStyle='#322735';c.lineWidth=14;const bob=Math.sin(t*3)*4;c.save();c.translate(0,bob); // legs
c.beginPath();c.moveTo(250,715);c.lineTo(235,905);c.moveTo(351,715);c.lineTo(370,905);c.stroke();c.beginPath();c.moveTo(205,905);c.lineTo(250,905);c.moveTo(355,905);c.lineTo(402,905);c.stroke();
c.fillStyle='#598eaa';c.beginPath();c.roundRect(207,468,184,272,62);c.fill();c.stroke();
c.beginPath();c.moveTo(218,510);c.quadraticCurveTo(160,560,155,665);c.moveTo(381,510);if(mode==='proud')c.quadraticCurveTo(460,480,470,395);else c.quadraticCurveTo(448,580,477,600);c.stroke();
c.fillStyle='#fcf4e8';c.beginPath();c.ellipse(300,288,173,180,0,0,Math.PI*2);c.fill();c.stroke();c.fillStyle='#3b303c';c.beginPath();c.ellipse(225,270,13,20,0,0,7);c.ellipse(365,270,13,20,0,0,7);c.fill();c.lineWidth=12;c.beginPath();if(mode==='worried'){c.moveTo(200,220);c.lineTo(253,233);c.moveTo(340,233);c.lineTo(393,220);c.moveTo(265,359);c.quadraticCurveTo(300,335,338,359)}else{c.moveTo(205,225);c.lineTo(252,225);c.moveTo(340,225);c.lineTo(390,225);c.moveTo(265,345);c.quadraticCurveTo(300,mode==='proud'?385:358,338,345)}c.stroke();c.restore();tex.needsUpdate=true;}
// fear monster: a physical envelope with face and horns, more menacing as day passes
const monster=new T.Group();scene.add(monster);function mp(geo,color,x,y,z){let m=new T.Mesh(geo,mat(color));m.position.set(x,y,z);monster.add(m);return m}mp(new T.BoxGeometry(1.65,1.25,.4),'#5a446a',0,0,0);for(let s of [-1,1]){let h=mp(new T.ConeGeometry(.19,.55,4),'#39293f',s*.57,.85,0);h.rotation.z=s*.25;mp(new T.SphereGeometry(.12,16,12),'#f7e6ce',s*.38,.12,.24);mp(new T.SphereGeometry(.055,12,8),'#322335',s*.38,.12,.34)}mp(new T.BoxGeometry(.65,.08,.05),'#2b2233',0,-.3,.25);
// clock
cyl(.52,.52,.1,'#f4e7cd',3.7,3,-4.2).rotation.x=Math.PI/2;let hands=box(.03,.38,.05,'#533b37',3.7,3.12,-4.1);let hand2=box(.03,.32,.05,'#533b37',3.82,3,-4.08);hand2.rotation.z=1.5;
const extra=[];for(let i=0;i<8;i++){let tile=box(.66,.46,.08,'#e98e72',0,0,0);extra.push(tile);let tri=new T.Mesh(new T.ConeGeometry(.11,.2,3),mat('#fff6dc'));tri.rotation.z=-Math.PI/2;tri.position.z=.06;tile.add(tri)}
function render(t){let fear=t<5?1.5:t<18?.12:t<32?Math.min(2.05,.5+(t-18)*.11):t<40?Math.max(.02,1.9-(t-32)*.3):t>45?.9:.02;monster.visible=fear>.05;monster.scale.setScalar(fear);monster.position.set(1.25,2.9+fear*.18,-2.4);monster.rotation.z=Math.sin(t*3)*.06;let worried=(t>17&&t<39)||t>45;drawActor(t>40&&t<45?'proud':worried?'worried':'normal',t);character.rotation.z=Math.sin(t*1.7)*.025;character.position.y=1.74+Math.sin(t*2)*.025;
phone.rotation.z=-.1+Math.sin(t*2)*.035;cup.visible=t>9&&t<13;for(let i=0;i<extra.length;i++){extra[i].visible=t>13&&t<18;extra[i].position.set(Math.sin(i*2.4+t*.6)*1.7,2.2+(i%4)*.65,-2.9-i*.07);extra[i].rotation.z=Math.sin(t+i)*.1}
const night=t>18&&t<39;scene.background.set(night?'#6f7c9f':'#a6d9eb');hemi.intensity=night?1.5:2.2;sun.color.set(night?'#e2a0a0':'#fff2d0');sun.intensity=night?2:3;
let phase=t<5?0:t<9?1:t<13?2:t<18?3:t<25?4:t<32?5:t<40?6:7;let cams=[[3.7,4.3,7.9],[2.8,4.1,9],[1.9,3.4,7.2],[-1.6,4.3,8],[2.4,4.5,7.9],[-2.0,4.6,9],[3.2,3.8,7.5],[1.4,3.6,7.2]];let c=cams[phase];camera.position.set(c[0]+Math.sin(t*.25)*.22,c[1]+Math.sin(t*.35)*.08,c[2]-Math.sin(t*.16)*.22);camera.lookAt(.1,2.55,-1.1);renderer.render(scene,camera)}
window.renderFrame=render;window.ready=true;render(0);
