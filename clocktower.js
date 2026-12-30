// ---- Часовниковата кула: пет глави, всяка със своя задача ----
function paint(base,line,kind){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle=base;x.fillRect(0,0,256,256);
 for(let i=0;i<2500;i++){x.fillStyle=Math.random()<.5?'#0000001c':'#ffffff18';x.fillRect(R(0,256),R(0,256),R(1,4),R(1,4))}x.strokeStyle=line;x.lineWidth=4;
 for(let r=0;r<8;r++){const y=r*32;x.beginPath();x.moveTo(0,y);x.lineTo(256,y);x.stroke();for(let k=0;k<4;k++){const px=k*64+(kind=='brick'&&r%2?32:0);if(kind=='brass'){x.fillStyle='#fff3';x.beginPath();x.arc(px+8,y+8,3,0,7);x.fill()}else{x.beginPath();x.moveTo(px,y);x.lineTo(px,y+32);x.stroke()}}}
 const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.encoding=T.sRGBEncoding;t.anisotropy=4;return t}
function clockTower(L){
 const tm=(t,u,v)=>{const m=t.clone();m.needsUpdate=true;m.repeat.set(u,v);return new T.MeshStandardMaterial({map:m,roughness:.75})};
 const wood=paint('#8a5a34','#3b2314','wood'),brick=paint('#8d4b3a','#d8b48a55','brick'),brass=paint('#c99a3e','#6b4a1666','brass');
 const slab=(x,y,z,w,d,t,tex)=>{const g=new T.Group();g.position.set(x,y,z);S.add(g);mesh(box(w,.8,d),tm(tex,w/5,d/5),g,0,-.42);mesh(box(w+.3,.2,d+.3),tm(brass,w/3,.2),g,0,-.75);const p={x,y,z,w,d,g,t,dx:0,dz:0};plats.push(p);return p};
 const move=(p,x,y,z)=>{p.dx=x-p.x;p.dz=z-p.z;p.x=p.g.position.x=x;p.y=p.g.position.y=y;p.z=p.g.position.z=z};
 const gear=(r,x,y,z,parent)=>{const g=new T.Group();g.position.set(x,y,z);(parent||S).add(g);const m=tm(brass,3,1);mesh(new T.TorusGeometry(r,r*.16,8,32),m,g);for(let k=0;k<12;k++){const a=k*.524;mesh(box(r*.3,r*.3,r*.25),m,g,Math.cos(a)*r*1.2,Math.sin(a)*r*1.2).rotation.z=a}for(let k=0;k<3;k++)mesh(box(r*2,r*.12,r*.1),m,g).rotation.z=k*1.047;return g};
 const near=(p,x,z,y,r)=>Math.hypot(p.pos.x-x,p.pos.z-z)<r&&Math.abs(p.pos.y-y)<.6;
 const chapter=(far,ny,w)=>segs.push({type:'C',far,ny,w});
 // декор: тухлени колони, фенери, огромни зъбни колела
 const decor=[];for(let i=0;i<16;i++){const z=4-i*8,s2=i%2?1:-1;mesh(box(3,48,3),tm(brick,1,10),S,s2*12,4,z);mesh(ball(.45),mat(0xffd36b,1),S,s2*10.2,6+Math.min(14,i*1.4),z);glow(0xffb347,4,S,s2*10.2,6+Math.min(14,i*1.4),z);
  const g=gear(R(2.5,5),-s2*R(13,17),R(0,20),z);g.rotation.y=1.571;decor.push(g)}
 let gt=0;sync.push([()=>gt,v=>gt=v]);
 tasks.push(()=>{if(!P.some(p=>p.cast))decor.forEach((g,i)=>g.rotation.z+=dtG*(i%2?.4:-.4))});
 // 1: въртящи се колела
 slab(0,0,-3,14,16,'c1',wood);
 const gs=[0,1,2,3].map(k=>{const p=slab(0,2+k*1.8,-14-k*5,4.2,4.2,'',brass);gear(1.6,0,-1.1,0,p.g).rotation.x=1.571;return p});
 tasks.push(()=>{if(!P.some(p=>p.cast))gt+=dtG;gs.forEach((p,k)=>move(p,Math.sin(gt*.9+k*1.7)*3.2,p.y,p.z))});
 slab(0,8,-36.5,14,12,'c2',brick);chapter(-31,8);
 // 2: колело за тичане вдига асансьора
 const wh=mesh(cyl(2.6,2.6,.15,24),tm(wood,2,2),S,-4,8.08,-38);const big=gear(2.4,-6.6,10.6,-38);big.rotation.y=1.571;
 const lift=slab(4,8,-46.5,5,5,'',brass),hold=plate(0,-4,14,-54);hold.o=-1;let k=0;sync.push([()=>k,v=>k=v]);
 tasks.push(()=>{const run2=P.some(p=>near(p,-4,-38,8,2.6)&&Math.hypot(p.v.x,p.v.z)>3);if(run2)big.rotation.z+=dtG*4;k=Math.max(0,Math.min(1,k+(run2||stood(hold)?dtG*.3:-dtG*.25)));move(lift,4,8+6*k,-46.5);wh.rotation.y+=run2?dtG*4:0});
 slab(0,14,-59.5,14,20,'c3',wood);chapter(-50,14);
 // 3: сверете часовника
 const w3=wall(14,-67,14),want=[2+Math.random()*9|0,2+Math.random()*9|0],now=[0,0],t=[0,0];
 const face=mesh(cyl(3,3,.2,32),mat(0xfff1d0,.2),S,0,18,-66.4);face.rotation.x=1.571;
 const hand=(len,c,z)=>{const g=new T.Group();g.position.set(0,18,z);S.add(g);mesh(box(.22,len,.08),mat(c,.5),g,0,len/2);return g};
 for(let n=0;n<12;n++){const a=n*.5236;mesh(box(.15,n?.35:.8,.05),mat(0x3b2314),S,Math.sin(a)*2.6,18+Math.cos(a)*2.6,-66.25).rotation.z=-a}
 const hs=[hand(2.4,HC[0],-66.15),hand(1.6,HC[1],-66.05)],q=[plate(0,-4,14,-59),plate(1,4,14,-59)];
 want.forEach((h,i)=>{const a=h*.5236,m=mesh(ball(.35),new T.MeshBasicMaterial({color:HC[i]}),S,Math.sin(a)*3.3,18+Math.cos(a)*3.3,-66.2);priv.push({o:m,i:1-i})});
 sync.push([()=>now.slice(),v=>{now[0]=v[0];now[1]=v[1]}]);
 tasks.push(()=>{q.forEach((pl,i)=>{if(!w3.open&&stood(pl)){if((t[i]+=dtG)>1){t[i]=0;now[i]=(now[i]+1)%12}}else t[i]=0});hs.forEach((h,i)=>h.rotation.z=-now[i]*.5236)});
 w3.test=()=>now[0]==want[0]&&now[1]==want[1]&&!q.some(stood);chapter(-67,14,w3);
 // 4: хванете златната кукувица
 slab(0,14,-79.5,14,20,'c4',brick);const w4=wall(14,-87,14);let got=0,cool=0;
 const bird=new T.Group();bird.position.set(0,15,-79);S.add(bird);mesh(ball(.55),tm(brass,1,1),bird);glow(0xffd36b,3,bird);
 const wings=[-1,1].map(x=>mesh(box(1,.08,.5),mat(0xfff1d0,.4),bird,x*.8));
 sync.push([()=>[bird.position.x,bird.position.z,got],v=>{bird.position.x=v[0];bird.position.z=v[1];got=v[2]}]);
 tasks.push(()=>{wings.forEach((w,i)=>w.rotation.z=Math.sin(time*18)*(i?.6:-.6));if(w4.open){bird.userData.gone=true;bird.visible=false;return}
  const b=bird.position,d=p=>Math.hypot(p.pos.x-b.x,p.pos.z-b.z),[u,v]=[...P].sort((a,c)=>d(a)-d(c));
  if(d(u)<6){const n=d(u)||1;b.x+=(b.x-u.pos.x)/n*6*dtG;b.z+=(b.z-u.pos.z)/n*6*dtG}
  b.x=Math.max(-6,Math.min(6,b.x));b.z=Math.max(-85,Math.min(-72,b.z));
  if((cool-=dtG)<0&&d(u)<1.4&&d(v)<5&&Math.abs(u.pos.y-14)<3){got++;cool=2;burst(b,0xffd36b,40,7);say('Хваната '+got+' от 3');b.x=-b.x||4;b.z=-157-b.z}});
 w4.test=()=>got>=3;chapter(-87,14,w4);
 // 5: навийте голямата пружина заедно
 slab(0,14,-99.5,14,20,'c5',wood);const w5=wall(14,-106,14),key=new T.Group();key.position.set(0,14,-98);S.add(key);
 mesh(cyl(1,1.3,3,16),tm(brass,3,1),key,0,1.5);for(const x of[-1,1])mesh(new T.TorusGeometry(.9,.22,8,24),tm(brass,2,1),key,x*1.3,3.6);solids.push({x:0,z:-98,r:1.3,y:14});
 let wind=0;const last=[null,null];sync.push([()=>wind,v=>wind=v]);
 tasks.push(()=>{const d=P.map((p,i)=>{const a=Math.atan2(p.pos.x,p.pos.z+98),o=last[i];last[i]=a;return o!=null&&near(p,0,-98,14,6)?Math.atan2(Math.sin(a-o),Math.cos(a-o)):0});
  if(!w5.open&&d[0]*d[1]>0){const before=wind/6.283|0;wind+=Math.min(Math.abs(d[0]),Math.abs(d[1]));if((wind/6.283|0)>before)say('Навивка '+(wind/6.283|0)+' от 3')}key.rotation.y=wind});
 w5.test=()=>wind>=18.85;chapter(-106,14,w5);
 walls.forEach(w=>w.m.userData.c=-1);
 return[-112,14]}
Object.assign(HINT,{c1:'Колела: прескачайте по тях. Задръж F или / и времето спира за партньора ти.',c2:'Единият тича в голямото колело, другият се качва с асансьора и стъпва на жълтата плоча.',c3:'Часовник: твоята плоча мести твоята стрелка. Виждаш само целта на партньора, кажи му я. После слезте от плочите.',c4:'Кукувицата бяга. Приклещете я заедно и я хванете 3 пъти.',c5:'Тичайте заедно около ключа в една посока: 3 навивки.'});
