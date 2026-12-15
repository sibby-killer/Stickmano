export const FPS=30,TOTAL=1420,DECK=0;
const boundaries=[0,151,281,347,400,523,647,761,798,850,954,1024,1159,1259,1333,1420];
export const SHOTS=boundaries.slice(0,-1).map((a,i)=>({id:i,a,b:boundaries[i+1]-1,light:i>=6&&i<=11?'twilight':i===5?'golden':'day'}));
export const shotAt=f=>SHOTS.find(s=>f>=s.a&&f<=s.b)||SHOTS.at(-1);
const clamp=x=>Math.max(0,Math.min(1,x));const sm=x=>{x=clamp(x);return x*x*(3-2*x)};
export const LIGHTS={
 day:{az:40,el:48,sky:'#d2e8fc',ground:'#a87d61',hemi:1.25,sun:'#fff0d5',sunI:2.5,fog:'#c7dded',fogNear:40,fogFar:150,skyTop:'#569bd1',skyHor:'#c9e3ee',sat:1.12,vig:.17,shadowExt:10,waterDeep:'#316e8b',waterShal:'#84bdd0',glint:'#fff'},
 golden:{az:22,el:20,sky:'#efb6a1',ground:'#81544c',hemi:1.1,sun:'#ffca89',sunI:2.6,fog:'#efbb9d',fogNear:40,fogFar:150,skyTop:'#c4849c',skyHor:'#efc09b',sat:1.14,vig:.20,shadowExt:10,waterDeep:'#316e8b',waterShal:'#84bdd0',glint:'#fff'},
 twilight:{az:40,el:28,sky:'#8e9cce',ground:'#5c5774',hemi:1.15,sun:'#d6b4b8',sunI:1.9,fog:'#8997bd',fogNear:40,fogFar:150,skyTop:'#5665a3',skyHor:'#aaa8bd',sat:1.1,vig:.22,shadowExt:10,waterDeep:'#316e8b',waterShal:'#84bdd0',glint:'#fff'}
};
export const lightFor=(s,f)=>LIGHTS[s.light];
const cams=[
 {p:[2.9,3.6,5.9],l:[.35,2.0,-1.3],f:36},{p:[2.0,3.2,7.8],l:[-.55,1.5,-.6],f:39},
 {p:[-2.2,2.8,5.4],l:[-.65,1.55,-.8],f:37},{p:[-1.7,2.8,6.0],l:[-.65,1.55,-.35],f:34},
 {p:[2.2,3.2,5.9],l:[.35,2.0,-1.7],f:33},{p:[3.4,3.7,5.5],l:[.7,2.1,-1.7],f:34,r:-3},
 {p:[3.3,3.1,6.8],l:[.8,2.0,-1.5],f:35,r:3},{p:[-3.2,3.0,7.9],l:[-.6,1.3,-.3],f:38},
 {p:[3.0,3.4,5.8],l:[1.2,1.9,-1.6],f:30},{p:[-2.3,3.1,7.5],l:[.0,1.6,-1.1],f:35},
 {p:[2.8,2.8,6.8],l:[.6,2.3,-1.6],f:34,r:-3},{p:[-2.8,3.2,6.0],l:[-.4,1.7,-1.1],f:35},
 {p:[3.0,3.4,5.5],l:[.7,2.0,-1.7],f:30},{p:[-2.4,2.6,5.1],l:[-.9,1.5,.2],f:33},
 {p:[2.6,3.3,5.8],l:[.55,2.0,-1.6],f:30,r:3}
];
export const camAt=f=>{const s=shotAt(f),c=cams[s.id],u=sm((f-s.a)/Math.max(1,s.b-s.a));return {pos:[c.p[0]+.18*u,c.p[1]+.04*Math.sin(f/65),c.p[2]-.22*u],look:c.l,fov:c.f-u,roll:c.r||0,flash:0,shadowAt:[0,1,-1]}};
export const dofAt=f=>{const C=camAt(f),l=C.look,p=C.pos;return {focus:Math.hypot(...l.map((v,i)=>v-p[i])),cinf:shotAt(f).id%3===0?5:2,near:1}};
export const worldAt=f=>({helmet:null});
const q=x=>Math.round(x*100)/100;
export const actorsAt=(f,T)=>{const t=f/30,worried=(t<3||t>17.45&&t<40.4||t>45.7),celebrate=t>41.5&&t<44.4;
 let o={seed:11,expr:celebrate?'grin':worried?'nervous':'smile',L:celebrate?'up':worried?'temple':'hang',R:celebrate?'up':t>35?'reach':'hang',headTilt:q(2*Math.sin(t*2)),blink:(f+13)%113<3?1:0,bob:q(.015*Math.sin(t*3)),look:worried?.5:0};
 if(t>9.4&&t<11.6)o.R='reach';if(t>25.39&&t<26.62){o.L='reach';o.R='reach';o.tilt=q(4*Math.sin(t*8))}if(t>28.3&&t<31.8)o.R='point';
 return [{key:'hero'+JSON.stringify(o),draw:p=>T.romanFront(p,'civA',o),x:-.85,y:0,z:.5,s:1.3}];};
export const fxAt=(f,T)=>[];
