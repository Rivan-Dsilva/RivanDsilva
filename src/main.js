import * as THREE from 'three';
import './style.css';
// THE ROYAL REALM — a layered, interactive WebGL world.
const mount = document.querySelector('#webgl');
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x08090d, 0.021);
const camera = new THREE.PerspectiveCamera(48, innerWidth / innerHeight, 0.1, 140);
camera.position.set(0, 0, 15);
const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.8));
renderer.setSize(innerWidth, innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.22;
mount.appendChild(renderer.domElement);

scene.add(new THREE.HemisphereLight(0xe8d6b4, 0x17101b, 1.65));
const key = new THREE.DirectionalLight(0xffd99a, 3.4); key.position.set(5, 8, 9); scene.add(key);
const goldLight = new THREE.PointLight(0xe5b65e, 65, 38); goldLight.position.set(5, 2, 4); scene.add(goldLight);
const rubyLight = new THREE.PointLight(0x8d2946, 48, 35); rubyLight.position.set(-6, -3, 2); scene.add(rubyLight);
const blueLight = new THREE.PointLight(0x426b83, 35, 30); blueLight.position.set(1, 6, -9); scene.add(blueLight);

const gold = new THREE.MeshStandardMaterial({ color: 0xc49a50, metalness: .92, roughness: .2, emissive: 0x382006, emissiveIntensity: .42 });
const paleGold = new THREE.MeshStandardMaterial({ color: 0xf0d49a, metalness: .8, roughness: .16, emissive: 0x6b4510, emissiveIntensity: .2 });
const darkGold = new THREE.MeshStandardMaterial({ color: 0x60451f, metalness: .94, roughness: .28 });
const ruby = new THREE.MeshPhysicalMaterial({ color: 0x751f38, metalness: .55, roughness: .18, clearcoat: 1, clearcoatRoughness: .12 });
const crystal = new THREE.MeshPhysicalMaterial({ color: 0xb8a0c5, metalness: .25, roughness: .08, transmission: .55, transparent: true, opacity: .8, thickness: 1.2, clearcoat: 1 });
const obsidian = new THREE.MeshStandardMaterial({ color: 0x11131a, metalness: .72, roughness: .22 });
const animated = [], pickables = [], particles = [];
const root = new THREE.Group(); scene.add(root);
function register(mesh, speed = .2, bob = .12) { animated.push({ mesh, speed, bob, phase: Math.random() * 6.28, y: mesh.position.y }); return mesh; }
function addMesh(geometry, material, position, scale = 1, speed = .2, bob = .12) { const m = new THREE.Mesh(geometry, material); m.position.set(...position); m.scale.setScalar(scale); root.add(m); register(m, speed, bob); return m; }
function addPickable(group, label) { group.userData.realmLabel = label; pickables.push(group); }

// Grand royal chess king, assembled from turned lathed sections.
const kingGroup = new THREE.Group(); kingGroup.position.set(4.25, .65, -1.5); kingGroup.scale.setScalar(1.55); root.add(kingGroup); register(kingGroup, .12, .12); addPickable(kingGroup, 'THE KING · IDENTITY');
const lathe = (pts, material, y = 0) => { const mesh = new THREE.Mesh(new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(...p)), 64), material); mesh.position.y = y; kingGroup.add(mesh); return mesh; };
lathe([[0,0],[.38,0],[.48,.08],[.5,.17],[.34,.25],[.25,.48],[.22,.8],[.34,.95],[.42,1.05],[.38,1.15],[.22,1.23],[.2,1.55],[.28,1.68],[.3,1.78],[0,1.82]], gold);
const kingBand = new THREE.Mesh(new THREE.TorusGeometry(.43,.035,12,64), paleGold); kingBand.position.y=.16; kingGroup.add(kingBand);
const kingBand2 = new THREE.Mesh(new THREE.TorusGeometry(.28,.025,10,64), paleGold); kingBand2.position.y=1.68; kingGroup.add(kingBand2);
const crossStem = new THREE.Mesh(new THREE.CylinderGeometry(.045,.06,.42,24), paleGold); crossStem.position.y=2.02; kingGroup.add(crossStem);
const crossH = new THREE.Mesh(new THREE.BoxGeometry(.38,.07,.09), paleGold); crossH.position.y=2.12; kingGroup.add(crossH);
const crownTop = new THREE.Mesh(new THREE.SphereGeometry(.095,24,16), ruby); crownTop.position.y=2.35; kingGroup.add(crownTop);
for(let i=0;i<8;i++){const a=i*Math.PI/4;const gem=new THREE.Mesh(new THREE.SphereGeometry(.055,16,12), i%2?ruby:paleGold);gem.position.set(Math.cos(a)*.34,1.12,Math.sin(a)*.34);kingGroup.add(gem);}

// A floating crown with pointed fleur-like prongs.
const crown = new THREE.Group(); crown.position.set(-4.6,2.35,-3); crown.rotation.z=-.12; root.add(crown); register(crown,.28,.18); addPickable(crown,'THE CROWN · AMBITION');
const crownBase = new THREE.Mesh(new THREE.CylinderGeometry(.78,.68,.24,64,1,true),gold); crown.add(crownBase);
const crownRim = new THREE.Mesh(new THREE.TorusGeometry(.72,.07,14,64),paleGold); crownRim.rotation.x=Math.PI/2; crownRim.position.y=-.02; crown.add(crownRim);
for(let i=0;i<9;i++){const a=i*Math.PI*2/9;const prong=new THREE.Mesh(new THREE.ConeGeometry(.13,.62,5),paleGold);prong.position.set(Math.cos(a)*.64,.37,Math.sin(a)*.64);prong.rotation.z=Math.cos(a)*-.3;prong.rotation.x=Math.sin(a)*.3;crown.add(prong);const gem=new THREE.Mesh(new THREE.OctahedronGeometry(.13),ruby);gem.position.set(Math.cos(a)*.67,.18,Math.sin(a)*.67);crown.add(gem);}
const crownGem=new THREE.Mesh(new THREE.OctahedronGeometry(.23,1),crystal);crownGem.position.y=.5;crown.add(crownGem);

// Cut diamond, dice, sealed medallions and a miniature floating card.
const diamond=addMesh(new THREE.OctahedronGeometry(.92,1),crystal,[-4.2,-2.2,-2],1.12,.32,.2);diamond.rotation.set(.3,.2,.2);addPickable(diamond,'THE DIAMOND · IDEAS');
const dice=addMesh(new THREE.BoxGeometry(.92,.92,.92),ruby,[5.6,-2.45,-3],1.0,.24,.18);dice.rotation.set(.5,.3,.2);addPickable(dice,'THE DICE · TAKE A CHANCE');
for(let i=0;i<6;i++){const coin=new THREE.Group();coin.position.set((Math.random()-.5)*13,(Math.random()-.5)*7,-3-Math.random()*7);const disc=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,.1,48),gold);disc.rotation.x=Math.PI/2;coin.add(disc);const rim=new THREE.Mesh(new THREE.TorusGeometry(.36,.035,10,48),paleGold);coin.add(rim);const mark=new THREE.Mesh(new THREE.OctahedronGeometry(.17),ruby);mark.position.z=.08;coin.add(mark);root.add(coin);register(coin,.35,.3);addPickable(coin,'ROYAL COIN · VALUE');}
const miniCard=new THREE.Group();miniCard.position.set(-1.4,2.7,-4);miniCard.rotation.set(.15,.5,-.22);root.add(miniCard);register(miniCard,.18,.16);addPickable(miniCard,'A CARD · YOUR NEXT MOVE');
const cardBody=new THREE.Mesh(new THREE.BoxGeometry(1.18,1.75,.09),obsidian);miniCard.add(cardBody);
const cardFrame=new THREE.Mesh(new THREE.BoxGeometry(1.08,1.65,.025),gold);cardFrame.position.z=.06;miniCard.add(cardFrame);
const cardFace=new THREE.Mesh(new THREE.BoxGeometry(.94,1.5,.025),obsidian);cardFace.position.z=.08;miniCard.add(cardFace);
const cardGem=new THREE.Mesh(new THREE.OctahedronGeometry(.34,1),paleGold);cardGem.position.z=.12;miniCard.add(cardGem);

// Giant tilted orbital armillary sphere and nested rings.
const armillary=new THREE.Group();armillary.position.set(4.3,-.3,-6);root.add(armillary);register(armillary,.13,.08);addPickable(armillary,'THE ARMILLARY · CONNECTED IDEAS');
for(let i=0;i<7;i++){const ring=new THREE.Mesh(new THREE.TorusGeometry(1.5+i*.19,.012+(i%2)*.008,8,128),i%2?paleGold:gold);ring.rotation.set(i*.62,i*.8,i*.35);armillary.add(ring);}
const core=new THREE.Mesh(new THREE.IcosahedronGeometry(.52,2),crystal);armillary.add(core);
for(let i=0;i<18;i++){const a=i/18*Math.PI*2;const node=new THREE.Mesh(new THREE.SphereGeometry(.045+(i%3)*.015,12,10),i%3?gold:paleGold);node.position.set(Math.cos(a)*2.2,Math.sin(a*2)*.7,Math.sin(a)*1.7);armillary.add(node);}

// Many dimensional objects in layered depth: polyhedra, knots, gears, torus, glass cubes.
const forms=[new THREE.IcosahedronGeometry(.5,1),new THREE.DodecahedronGeometry(.52,0),new THREE.TorusKnotGeometry(.34,.085,96,12,2,3),new THREE.TorusGeometry(.48,.055,12,64),new THREE.OctahedronGeometry(.52,1),new THREE.BoxGeometry(.7,.7,.7),new THREE.TetrahedronGeometry(.58,0)];
for(let i=0;i<42;i++){const material=[gold,darkGold,ruby,crystal,obsidian,paleGold][i%6];const mesh=addMesh(forms[i%forms.length],material,[(Math.random()-.5)*22,(Math.random()-.5)*13,-2-Math.random()*17],.22+Math.random()*.55,.12+Math.random()*.55,.12+Math.random()*.24);mesh.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3);if(i%7===0)addPickable(mesh, ['A FLOATING RELIC','A CUT CRYSTAL','A GEOMETRIC STUDY'][i%3]);}
// Delicate chains of connected gold nodes.
for(let j=0;j<4;j++){const chain=new THREE.Group();chain.position.set((j-1.5)*3.5, j%2?3.6:-3.5,-8-j);root.add(chain);register(chain,.08,.1);for(let i=0;i<13;i++){const a=i/12*Math.PI*2;const bead=new THREE.Mesh(new THREE.SphereGeometry(.045,12,8),paleGold);bead.position.set(Math.cos(a)*1.15,Math.sin(a)*.55,Math.sin(a*2)*.3);chain.add(bead);}const curve=new THREE.EllipseCurve(0,0,1.15,.55,0,Math.PI*2,false,0);const pts=curve.getPoints(90).map(v=>new THREE.Vector3(v.x,v.y,0));chain.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),90,.009,5,true),darkGold));}


// THE GRAND ATRIUM: monumental architecture, a portal, royal pieces and a living card constellation.
const atrium = new THREE.Group(); atrium.position.set(0, 0, -11); root.add(atrium);
const columnGeo = new THREE.CylinderGeometry(.22,.34,6.8,24,1);
for (const x of [-8.2,-5.7,5.7,8.2]) {
  const col = new THREE.Group(); col.position.set(x,-.1,0); atrium.add(col);
  const shaft = new THREE.Mesh(columnGeo, obsidian); col.add(shaft);
  for (const y of [-3.45,-2.9,2.9,3.35]) { const band = new THREE.Mesh(new THREE.CylinderGeometry(.43,.43,.13,32),gold); band.position.y=y; col.add(band); }
  const capital = new THREE.Mesh(new THREE.CylinderGeometry(.58,.34,.35,8),paleGold); capital.position.y=3.35; col.add(capital);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(.55,.62,.25,8),gold); base.position.y=-3.48; col.add(base);
  register(col,.025,.025);
}
// Grand portal: three concentric toroidal gates with luminous jewel nodes.
const portal = new THREE.Group(); portal.position.set(0,.2,-12.2); portal.rotation.y=-.08; atrium.add(portal); register(portal,.07,.04); addPickable(portal,'THE GRAND PORTAL · ENTER THE REALM');
for(let i=0;i<4;i++){const r=2.5+i*.31;const ring=new THREE.Mesh(new THREE.TorusGeometry(r,.025+(i%2)*.018,12,180),i%2?paleGold:gold);ring.rotation.z=i*.17;portal.add(ring);}
const portalCore = new THREE.Mesh(new THREE.CircleGeometry(2.38,96),new THREE.MeshBasicMaterial({color:0x291a24,transparent:true,opacity:.18,side:THREE.DoubleSide})); portalCore.position.z=-.06; portal.add(portalCore);
for(let i=0;i<24;i++){const a=i*Math.PI*2/24;const node=new THREE.Mesh(new THREE.OctahedronGeometry(.09+(i%3)*.025),i%4===0?ruby:paleGold);node.position.set(Math.cos(a)*3.38,Math.sin(a)*3.38,.05);portal.add(node);}
// Turned royal queen and rook pieces, with crowns and engraved bands.
function chessPiece(x,y,z,kind,material){const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(kind==='queen'?1.12:.9);root.add(g);register(g,.13,.1);addPickable(g,`THE ${kind.toUpperCase()} · STRATEGY`);const pts=kind==='queen'?[[0,0],[.42,0],[.5,.12],[.34,.24],[.25,.55],[.4,.72],[.35,.9],[.2,1.08],[.28,1.3],[.38,1.42],[0,1.48]]:[[0,0],[.43,0],[.5,.12],[.34,.25],[.31,.8],[.46,.9],[.46,1.12],[.32,1.12],[.32,1.0],[.22,1.0],[.22,1.12],[0,1.12]];const body=new THREE.Mesh(new THREE.LatheGeometry(pts.map(v=>new THREE.Vector2(...v)),48),material);g.add(body);for(const yy of (kind==='queen'?[.14,.72,1.35]:[.14,.9])){const b=new THREE.Mesh(new THREE.TorusGeometry(kind==='queen'?.36:.39,.035,10,48),paleGold);b.position.y=yy;g.add(b);}if(kind==='queen'){for(let i=0;i<7;i++){const a=i*Math.PI*2/7;const gem=new THREE.Mesh(new THREE.OctahedronGeometry(.09),ruby);gem.position.set(Math.cos(a)*.3,1.38,Math.sin(a)*.3);g.add(gem);}const orb=new THREE.Mesh(new THREE.SphereGeometry(.12,20,16),paleGold);orb.position.y=1.58;g.add(orb);}else{for(let i=0;i<8;i++){const a=i*Math.PI/4;const tooth=new THREE.Mesh(new THREE.BoxGeometry(.12,.18,.12),paleGold);tooth.position.set(Math.cos(a)*.34,1.16,Math.sin(a)*.34);g.add(tooth);}}return g;}
chessPiece(-6.2,-2.4,-4,'queen',ruby); chessPiece(6.25,-2.3,-5,'rook',gold);
// A fan of bespoke 3D playing cards. Their faces are canvas textures, not flat page screenshots.
function cardTexture(rank,suit,accent){const c=document.createElement('canvas');c.width=512;c.height=768;const ctx=c.getContext('2d');ctx.fillStyle='#101015';ctx.fillRect(0,0,512,768);ctx.strokeStyle='#d7b66e';ctx.lineWidth=12;ctx.strokeRect(18,18,476,732);ctx.strokeStyle='#7e6337';ctx.lineWidth=3;ctx.strokeRect(36,36,440,696);ctx.fillStyle=accent;ctx.font='bold 74px Georgia';ctx.fillText(rank+' '+suit,58,112);ctx.textAlign='center';ctx.font='210px Georgia';ctx.fillText(suit,256,465);ctx.font='bold 34px Georgia';ctx.fillStyle='#ead5a5';ctx.fillText('THE ROYAL DECK',256,680);return new THREE.CanvasTexture(c);}
const fan=new THREE.Group();fan.position.set(-.3,-.15,-5.6);root.add(fan);register(fan,.055,.05);addPickable(fan,'THE ROYAL HAND · CHOOSE YOUR STORY');
[['K','♠','#e5c987'],['Q','♥','#a94b62'],['J','♦','#d8ad61'],['A','♣','#d9d0b8'],['10','♠','#e5c987']].forEach(([rank,suit,accent],i)=>{const g=new THREE.Group();const a=(i-2)*.22;g.rotation.set(.02,a,-a*.8);g.position.x=(i-2)*.73;g.position.y=Math.abs(i-2)*-.08;fan.add(g);const mat=new THREE.MeshPhysicalMaterial({map:cardTexture(rank,suit,accent),metalness:.18,roughness:.35,clearcoat:.9});const face=new THREE.Mesh(new THREE.BoxGeometry(1.22,1.82,.075),obsidian);g.add(face);const front=new THREE.Mesh(new THREE.PlaneGeometry(1.14,1.74),mat);front.position.z=.041;g.add(front);const back=new THREE.Mesh(new THREE.PlaneGeometry(1.14,1.74),new THREE.MeshStandardMaterial({color:0x2a1b20,metalness:.55,roughness:.3}));back.position.z=-.041;back.rotation.y=Math.PI;g.add(back);});
// A mechanical astrolabe and floating hourglass add silhouette variety.
const astrolabe=new THREE.Group();astrolabe.position.set(-5.6,2.9,-9);root.add(astrolabe);register(astrolabe,.16,.08);addPickable(astrolabe,'THE ASTROLABE · TIME & DISCOVERY');
for(let i=0;i<5;i++){const r=.65+i*.19;const ring=new THREE.Mesh(new THREE.TorusGeometry(r,.018,8,96),i%2?gold:paleGold);ring.rotation.set(i*.4,i*.7,i*.22);astrolabe.add(ring);}const astCore=new THREE.Mesh(new THREE.IcosahedronGeometry(.28,1),ruby);astrolabe.add(astCore);
const hourglass=new THREE.Group();hourglass.position.set(5.9,2.9,-8);root.add(hourglass);register(hourglass,.22,.1);addPickable(hourglass,'THE HOURGLASS · TIME TO BUILD');
const hgMat=new THREE.MeshPhysicalMaterial({color:0xd7c59b,metalness:.22,roughness:.1,transmission:.65,transparent:true,opacity:.65,thickness:.4});
const topB=new THREE.Mesh(new THREE.ConeGeometry(.55,.78,32),hgMat);topB.position.y=.42;topB.rotation.x=Math.PI;hourglass.add(topB);const botB=new THREE.Mesh(new THREE.ConeGeometry(.55,.78,32),hgMat);botB.position.y=-.42;hourglass.add(botB);const hgTop=new THREE.Mesh(new THREE.TorusGeometry(.53,.045,10,48),paleGold);hgTop.position.y=.82;hourglass.add(hgTop);const hgBottom=hgTop.clone();hgBottom.position.y=-.82;hourglass.add(hgBottom);const sand=new THREE.Mesh(new THREE.ConeGeometry(.28,.6,24),ruby);sand.position.y=-.32;hourglass.add(sand);
// Chessboard floor glints: thin raised tiles, deliberately subdued behind the content.
const board=new THREE.Group();board.position.set(0,-6.25,-8);root.add(board);
for(let x=-6;x<6;x++)for(let z=0;z<8;z++){if((x+z)%2===0){const tile=new THREE.Mesh(new THREE.BoxGeometry(.96,.035,.96),new THREE.MeshStandardMaterial({color:0x9a783f,metalness:.45,roughness:.42,transparent:true,opacity:.2}));tile.position.set(x*.98,0,-z*.98);board.add(tile);}}
// Neural constellation: connected points breathe as a subtle computational motif.
const neural=new THREE.Group();neural.position.set(0,3.6,-14);root.add(neural);register(neural,.09,.08);addPickable(neural,'THE NEURAL CONSTELLATION · INTELLIGENCE');const ptsN=[];
for(let i=0;i<34;i++){const a=i*2.399;const r=1.1+(i%5)*.25;const v=new THREE.Vector3(Math.cos(a)*r,Math.sin(a*1.7)*1.35,Math.sin(a)*.8);ptsN.push(v);const n=new THREE.Mesh(new THREE.SphereGeometry(.045+(i%4)*.012,10,8),i%6===0?ruby:paleGold);n.position.copy(v);neural.add(n);}
for(let i=0;i<ptsN.length;i++)for(let j=i+1;j<ptsN.length;j++)if(ptsN[i].distanceTo(ptsN[j])<1.12){const line=new THREE.BufferGeometry().setFromPoints([ptsN[i],ptsN[j]]);neural.add(new THREE.Line(line,new THREE.LineBasicMaterial({color:0xc6a05b,transparent:true,opacity:.23})));}

// Particle field plus smaller glitter points.
const count=2200, pos=new Float32Array(count*3), col=new Float32Array(count*3);
for(let i=0;i<count;i++){pos[i*3]=(Math.random()-.5)*38;pos[i*3+1]=(Math.random()-.5)*25;pos[i*3+2]=-Math.random()*30;const c=new THREE.Color().setHSL(.105+Math.random()*.04,.42,.38+Math.random()*.42);col[i*3]=c.r;col[i*3+1]=c.g;col[i*3+2]=c.b;}
const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(pos,3));pg.setAttribute('color',new THREE.BufferAttribute(col,3));const dust=new THREE.Points(pg,new THREE.PointsMaterial({size:.035,vertexColors:true,transparent:true,opacity:.86,depthWrite:false}));root.add(dust);
const sparkGeo=new THREE.BufferGeometry();const sparkPos=new Float32Array(420*3);for(let i=0;i<420;i++){sparkPos[i*3]=(Math.random()-.5)*25;sparkPos[i*3+1]=(Math.random()-.5)*16;sparkPos[i*3+2]=-Math.random()*18;}sparkGeo.setAttribute('position',new THREE.BufferAttribute(sparkPos,3));const sparks=new THREE.Points(sparkGeo,new THREE.PointsMaterial({color:0xffe2a3,size:.065,transparent:true,opacity:.7}));root.add(sparks);

// Pointer parallax, raycast interactions and click-to-summon magic.
const raycaster=new THREE.Raycaster(), pointer=new THREE.Vector2();let mx=0,my=0,tx=0,ty=0,scroll=0,orbitMode=true,burst=0;
const status=document.querySelector('#realm-status');
window.addEventListener('pointermove',e=>{mx=(e.clientX/innerWidth-.5)*2;my=(e.clientY/innerHeight-.5)*2;const glow=document.querySelector('.cursor-glow');if(glow){glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px';}});
window.addEventListener('scroll',()=>{scroll=window.scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight);});
window.addEventListener('click',e=>{pointer.x=e.clientX/innerWidth*2-1;pointer.y=-(e.clientY/innerHeight)*2+1;raycaster.setFromCamera(pointer,camera);const hits=raycaster.intersectObjects(pickables,true);if(hits.length){let obj=hits[0].object;while(obj&&!obj.userData.realmLabel)obj=obj.parent;if(obj?.userData.realmLabel){status.textContent=obj.userData.realmLabel;burst=1;}}});
document.querySelector('#summon-btn')?.addEventListener('click',()=>{burst=1;status.textContent='ROYAL ENERGY · SUMMONED';root.children.forEach((o,i)=>{if(i%4===0)o.rotation.z+=.12;});});
document.addEventListener('keydown',e=>{if(e.key.toLowerCase()==='e'){burst=1;status.textContent='REALM PULSE · ACTIVATED';}if(e.key.toLowerCase()==='o'){orbitMode=!orbitMode;status.textContent=orbitMode?'ORBITAL SYSTEM · ACTIVE':'ORBITAL SYSTEM · PAUSED';}});
document.querySelector('#orbit-btn')?.addEventListener('click',e=>{orbitMode=!orbitMode;e.currentTarget.classList.toggle('active',orbitMode);e.currentTarget.querySelector('span').textContent=orbitMode?'ORBIT MODE':'PAUSE ORBITS';status.textContent=orbitMode?'ORBITAL SYSTEM · ACTIVE':'ORBITAL SYSTEM · PAUSED';});
const clock=new THREE.Clock();let frame=0;
function animate(){if(!document.hidden)requestAnimationFrame(animate);const t=clock.getElapsedTime();tx+=(mx-tx)*.035;ty+=(my-ty)*.035;camera.position.x=tx*.95;camera.position.y=-ty*.62-scroll*1.05;camera.position.z=15-scroll*1.4;camera.lookAt(tx*.4,-scroll*1.25,-3.8);
for(const o of animated){if(orbitMode){o.mesh.rotation.y+=o.speed*.006;o.mesh.rotation.x+=o.speed*.002;}o.mesh.position.y=o.y+Math.sin(t*.75+o.phase)*o.bob;}
armillary.rotation.y=orbitMode?t*.12:armillary.rotation.y;armillary.rotation.x=orbitMode?Math.sin(t*.2)*.18:armillary.rotation.x;dust.rotation.y=t*.012;sparks.rotation.y=-t*.02;goldLight.position.x=4+Math.sin(t*.38)*2.2;rubyLight.position.y=-3+Math.cos(t*.28)*1.4;
if(burst>0){const a=pg.attributes.position;for(let i=0;i<count;i++){a.array[i*3+1]+=(Math.random()-.5)*.12*burst;a.array[i*3]+=(Math.random()-.5)*.12*burst;}a.needsUpdate=true;burst=Math.max(0,burst-.035);}
renderer.render(scene,camera);if(++frame%3===0&&status.textContent==='ROYAL REALM · ONLINE')status.textContent='ROYAL REALM · ONLINE';}
animate();
const resize=()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.8));};window.addEventListener('resize',resize);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)animate();});

// Existing portfolio interactions.
const king=document.querySelector('.card-king');king?.addEventListener('click',()=>king.classList.toggle('flipped'));
document.querySelectorAll('.hero-card:not(.card-king)').forEach(card=>card.addEventListener('click',()=>document.querySelector('#'+(card.dataset.card==='queen'?'skills':'work'))?.scrollIntoView({behavior:'smooth'})));
document.querySelectorAll('.hero-card').forEach(card=>{card.addEventListener('pointermove',e=>{if(innerWidth<800)return;const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;if(card.classList.contains('card-king')&&!card.classList.contains('flipped'))card.style.transform=`translateY(-20px) rotateX(${-y*13}deg) rotateY(${x*15}deg) translateZ(100px)`;});card.addEventListener('pointerleave',()=>card.style.transform='');});
const hamb=document.querySelector('.hamb'),nav=document.querySelector('.topbar nav');hamb?.addEventListener('click',()=>nav.classList.toggle('open'));nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
const revealEls=document.querySelectorAll('.about-copy,.project-card,.skills-core,.tech-item,.contact-copy,.contact-visual,.section-heading');revealEls.forEach(el=>{el.style.opacity='0';el.style.transform+=' translateY(22px)';el.style.transition='opacity .8s ease, transform .8s cubic-bezier(.2,.8,.2,1)';});const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.style.opacity='1';entry.target.style.transform=entry.target.style.transform.replace(' translateY(22px)','');observer.unobserve(entry.target);}}),{threshold:.12});revealEls.forEach(el=>observer.observe(el));
