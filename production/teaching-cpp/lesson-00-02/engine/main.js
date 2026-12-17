import * as THREE from '/three/build/three.module.js';
const W=960,H=540;const scene=new THREE.Scene();scene.background=new THREE.Color('#dbdce1');
const renderer=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});renderer.setSize(W,H);renderer.setPixelRatio(1);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;document.body.prepend(renderer.domElement);
const camera=new THREE.PerspectiveCamera(38,W/H,.1,100);camera.position.set(0,3.1,12.6);camera.lookAt(0,2.3,-1);
scene.add(new THREE.HemisphereLight('#d5e8ff','#665041',1.7));let light=new THREE.DirectionalLight('#fff0d5',2.5);light.position.set(-4,8,5);light.castShadow=true;light.shadow.mapSize.set(1024,1024);light.shadow.camera.left=-10;light.shadow.camera.right=10;light.shadow.camera.top=10;light.shadow.camera.bottom=-10;scene.add(light);
const materials={wall:new THREE.MeshStandardMaterial({color:'#ead8c3',roughness:.9}), floor:new THREE.MeshStandardMaterial({color:'#a87658',roughness:.83}),wood:new THREE.MeshStandardMaterial({color:'#a5663e',roughness:.7}),dark:new THREE.MeshStandardMaterial({color:'#333848',roughness:.7}),cream:new THREE.MeshStandardMaterial({color:'#f6e6c8',roughness:.8}),mint:new THREE.MeshStandardMaterial({color:'#7ebc9c',roughness:.9}),gold:new THREE.MeshStandardMaterial({color:'#eab467',roughness:.8}),leaf:new THREE.MeshStandardMaterial({color:'#669777',roughness:1}),screen:new THREE.MeshStandardMaterial({color:'#111a32',emissive:'#203a53',emissiveIntensity:.5,roughness:.5})};
function box(w,h,d,x,y,z,m){let mesh=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);mesh.position.set(x,y,z);mesh.castShadow=true;mesh.receiveShadow=true;scene.add(mesh);return mesh}
function sphere(r,x,y,z,m){let mesh=new THREE.Mesh(new THREE.SphereGeometry(r,20,12),m);mesh.position.set(x,y,z);mesh.castShadow=true;scene.add(mesh);return mesh}
box(30,.2,20,0,-.1,0,materials.floor);box(18,8,.2,0,4,-4,materials.wall);box(.2,8,12,-9,4,1,materials.wall);
// Framed window with daylight, shelves, books and plant: original procedural world.
box(3.2,2.9,.18,-4.4,4.6,-3.85,materials.wood);box(2.88,2.58,.1,-4.4,4.6,-3.72,new THREE.MeshStandardMaterial({color:'#a8d8e7',emissive:'#7395a3',emissiveIntensity:.25}));box(.10,2.6,.12,-4.4,4.6,-3.6,materials.cream);box(2.85,.10,.12,-4.4,4.6,-3.6,materials.cream);
for(let i=0;i<5;i++){let cloud=sphere(.3,-5.4+i*.43,5.0+Math.sin(i)*.12,-3.54,materials.cream);cloud.scale.set(1.2,.38,.12)}
box(4.9,.18,1.8,2.3,2,-1.1,materials.wood);for(let x of [.3,4.3])for(let z of [-1.7,-.5])box(.18,2,.18,x,1,z,materials.dark);
box(2.8,1.7,.16,2.5,3.3,-1.55,materials.dark);box(2.57,1.46,.04,2.5,3.3,-1.44,materials.screen);box(.17,.55,.2,2.5,2.2,-1.6,materials.dark);box(.8,.08,.38,2.5,2.04,-1.4,materials.dark);
box(1.65,.07,.55,2.5,2.13,-.52,materials.cream);for(let i=0;i<10;i++)box(.09,.025,.29,1.84+i*.14,2.18,-.52,materials.dark);
// desk lamp
box(.55,.08,.5,4.2,2.14,-.55,materials.dark);box(.08,1,.08,4.2,2.65,-.55,materials.dark);let shade=new THREE.Mesh(new THREE.ConeGeometry(.32,.32,16,1,true),materials.gold);shade.position.set(4.2,3.2,-.55);shade.rotation.z=Math.PI;scene.add(shade);let bulb=sphere(.12,4.2,3.05,-.55,materials.cream);const lamp=new THREE.PointLight('#ffc274',0,4);lamp.position.set(4.2,3,-.4);scene.add(lamp);
box(2.5,.12,.6,5.7,4.7,-3.5,materials.wood);for(let i=0;i<7;i++)box(.18,.6+((i%3)*.12),.3,4.8+i*.25,5.05+(i%3)*.06,-3.4,[materials.mint,materials.gold,materials.dark][i%3]);
box(.5,.5,.5,-2.3,.25,-3.1,materials.cream);for(let i=0;i<6;i++){let s=sphere(.23,-2.3+Math.cos(i*1.05)*.22,.8+Math.sin(i*1.7)*.17,-3.1,materials.leaf);s.scale.set(.8,1.5,.6)}
const canvas=document.querySelector('#ink'),c=canvas.getContext('2d');c.lineJoin='round';c.lineCap='round';
const boundaries=[0,33.72,73.752,116.256,149.232,189.336,228.144];
function round(x,y,w,h,r,fill,stroke=null,lw=3){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill();if(stroke){c.lineWidth=lw;c.strokeStyle=stroke;c.stroke()}}
function line(x1,y1,x2,y2,width=5,color='#281f20'){c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()}
function txt(s,x,y,size=20,color='#1a2635',align='left',font='system-ui'){c.fillStyle=color;c.font=`700 ${size}px ${font}`;c.textAlign=align;c.fillText(s,x,y)}
function girl(x,y,scale,t,mode){c.save();c.translate(x,y);c.scale(scale,scale);let bob=Math.sin(t*2.5)*2;c.translate(0,bob);c.strokeStyle='#30201f';c.lineWidth=5;
// expressive elastic limbs
line(-15,32,-36,62,5);line(15,32,35,62,5);let gesture=Math.sin(t*2)*5;
line(-23,-15,-47,3+gesture,5);line(-47,3+gesture,-55,-12+gesture,5);line(23,-15,44,-30+gesture,5);line(44,-30+gesture,58,-34+gesture,5);
round(-28,-43,56,78,25,'#2fb5a6','#30201f',5);round(-7,-38,14,7,3,'#d9f3df');
c.beginPath();c.ellipse(0,-74,42,39,0,0,Math.PI*2);c.fillStyle='#fffaf3';c.fill();c.strokeStyle='#30201f';c.lineWidth=5;c.stroke();
c.fillStyle='#513529';c.beginPath();c.arc(-31,-101,12,0,7);c.arc(31,-101,12,0,7);c.fill();c.beginPath();c.ellipse(0,-109,36,13,0,Math.PI,2*Math.PI);c.fill();
c.fillStyle='#231a17';c.beginPath();c.ellipse(-13,-76,4,6,0,0,7);c.ellipse(13,-76,4,6,0,0,7);c.fill();line(-19,-87,-8,-89,3);line(8,-89,19,-87,3);
c.beginPath();if(mode==='wonder'){c.arc(0,-61,5,0,7);c.fill()}else{c.lineWidth=3;c.arc(0,-65,9,.2,Math.PI-.2);c.stroke()};c.restore()}
function panel(x,y,w,h,title,accent='#6cdaca'){round(x+5,y+8,w,h,18,'rgba(24,26,45,.16)');round(x,y,w,h,18,'#182035');round(x,y,w,40,18,'#28354c');c.fillStyle='#28354c';c.fillRect(x,y+20,w,20);c.beginPath();c.arc(x+20,y+20,5,0,7);c.fillStyle='#ef887b';c.fill();c.beginPath();c.arc(x+38,y+20,5,0,7);c.fillStyle='#e5c177';c.fill();c.beginPath();c.arc(x+56,y+20,5,0,7);c.fillStyle=accent;c.fill();txt(title,x+80,y+26,15,'#dce7f4')}
const segments=[
{t:0,title:'WHAT IS A PROGRAM?',sub:'An idea needs clear instructions.'},
{t:9,title:'A PROBLEM TO SOLVE',sub:'“Turn on” is a goal — not a complete program.'},
{t:21,title:'PROGRAM = INSTRUCTIONS',sub:'Programming is creating those instructions.'},
{t:33.72,title:'HARDWARE AND SOFTWARE',sub:'Physical parts work with programs.'},
{t:43,title:'STORAGE AND MEMORY',sub:'Storage keeps files; memory supports working programs.'},
{t:55,title:'MEET THE CPU',sub:'The processor carries out machine instructions.'},
{t:66,title:'RUNNING A PROGRAM',sub:'The operating system helps programs use resources.'},
{t:73.752,title:'A LANGUAGE GAP',sub:'The CPU does not directly understand C++ source.'},
{t:85,title:'MACHINE INSTRUCTIONS',sub:'Bits represent information as 0s and 1s.'},
{t:96,title:'ASSEMBLY AND C++',sub:'C++ lets us express tasks at a higher level.'},
{t:107,title:'BUILDING THE PROGRAM',sub:'A compiler helps translate source for a target.'},
{t:116.256,title:'ANOTHER APPROACH',sub:'Some implementations use an interpreter.'},
{t:130,title:'A HELPFUL ANALOGY',sub:'Translate beforehand, or follow instructions as needed.'},
{t:149.232,title:'LET’S TRY REAL C++',sub:'We will display a message — not control a lamp.'},
{t:163,title:'BUILD AND RUN',sub:'The terminal shows the program’s actual output.'},
{t:177,title:'SOURCE TO RESULT',sub:'Idea → source code → build → run.'},
{t:189.336,title:'YOUR TURN',sub:'Is a keyboard hardware or software?'},
{t:201,title:'A KEYBOARD IS HARDWARE',sub:'The program is software.'},
{t:211,title:'ONE LAST QUESTION',sub:'Does the CPU directly read C++ source?'},
{t:220,title:'YOU HAVE A MAP',sub:'Next: the story of C and C++.'}];
const source=['#include <iostream>','','int main() {','    std::cout << "Light on!\\n";','    return 0;','}'];
window.renderFrame=(frame)=>{let t=frame/24,idx=0;while(idx+1<segments.length&&t>=segments[idx+1].t)idx++;let seg=segments[idx];let inCode=t>=73.752&&t<149.232;let isEditor=t>=149.232&&t<189.336;
camera.position.x=.15*Math.sin(t*.22);camera.position.z=12.6-.3*Math.sin(t*.1);camera.lookAt(0,2.3,-1);lamp.intensity=(t>20&&t<32)?3:0;renderer.render(scene,camera);c.clearRect(0,0,W,H);
if(inCode){c.fillStyle='#111a2c';c.fillRect(0,0,W,H);for(let i=0;i<25;i++){let xx=(i*137)%960,yy=(i*71)%540;c.fillStyle='rgba(128,212,232,.13)';c.fillRect(xx,yy,2,2)}girl(182,335,1.65,t,'wonder');panel(330,84,555,325,'THE CODE WORLD');
if(t<96){txt('SOURCE',365,168,18,'#6cdaca','left','monospace');txt('C++  →  BUILD  →  MACHINE',365,218,24,'#f8e1a8','left','monospace');txt('0 1   1 0   0 1   1 1',365,290,20,'#91a6bd','left','monospace');txt('ILLUSTRATION ONLY',365,341,12,'#8ea0b5','left','monospace')}else if(t<116.256){txt('C++ SOURCE CODE',365,165,19,'#6cdaca','left','monospace');txt('↓   COMPILER + BUILD TOOLS',365,225,20,'#f8e1a8','left','monospace');txt('TARGET MACHINE CODE',365,285,19,'#a8d3ff','left','monospace')}else{txt('COMPILER',365,164,20,'#6cdaca','left','monospace');txt('translates ahead of time',365,196,17,'#e8edf4','left','monospace');txt('INTERPRETER',365,256,20,'#f6be71','left','monospace');txt('carries out instructions',365,288,17,'#e8edf4','left','monospace');txt('Implementations can combine both.',365,353,14,'#91a6bd')}}
else if(isEditor){c.fillStyle='rgba(16,25,42,.88)';c.fillRect(0,0,W,H);girl(130,332,1.25,t,'happy');panel(260,65,635,355,'light.cpp  •  C++');let typed=Math.max(0,Math.floor((t-149.232)*5));let full=source.join('\n').slice(0,typed);for(let [i,s] of full.split('\n').entries())txt(s,285,142+i*34,20,'#eff4e8','left','monospace');if(t>=163){round(280,325,588,85,6,'#0a1320');txt('$ g++ light.cpp -o light',295,347,14,'#9de7bb','left','monospace');txt('$ ./light',295,372,14,'#9de7bb','left','monospace');txt('Light on!',295,397,16,'#ffffff','left','monospace')}}
else {girl(275,342,1.6,t,idx<2?'wonder':'happy');if(t>=33.72){panel(520,76,365,260,'INSIDE THE COMPUTER');let items=t<43?['HARDWARE','SOFTWARE']:t<55?['STORAGE: files kept','MEMORY: working space']:t<66?['CPU: executes instructions','SCREEN: output']:t<73.752?['RUN: start the program','OS: helps manage resources']:t<201?['A. HARDWARE','B. SOFTWARE']:t<211?['HARDWARE = PHYSICAL','SOFTWARE = PROGRAMS']:['SOURCE ≠ MACHINE CODE','BUILD → RUN'];items.forEach((s,i)=>txt(s,550,160+i*65,18,i%2?'#f6c887':'#8de4cd','left','monospace'))}}
round(28,18,255,38,12,'rgba(24,31,49,.93)');txt('PROGRAMMING • LESSON 01',155,43,14,'#ffffff','center');round(25,441,910,76,15,'rgba(246,247,243,.96)');txt(seg.title,48,470,20,'#163c48');txt(seg.sub,48,498,16,'#37485a');
};window.renderFrame(0);window.ready=true;
