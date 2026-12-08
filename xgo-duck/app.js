{
const $=s=>document.querySelector(s);
const IDS=[['Chân trái',[[10,'Hông xoay'],[11,'Hông nghiêng'],[12,'Hông gập'],[13,'Gối'],[14,'Cổ chân']]],['Chân phải',[[20,'Hông xoay'],[21,'Hông nghiêng'],[22,'Hông gập'],[23,'Gối'],[24,'Cổ chân']]],['Cổ và đầu',[[30,'Cổ gập'],[31,'Đầu gật'],[32,'Đầu xoay'],[33,'Đầu nghiêng'],[34,'Mỏ']]]];
const SV=IDS.flatMap(g=>g[1].map(x=>'s'+x[0]));
const M26=n=>n+' vít M2×6 đầu chìm';
const W=s=>s.split(' ');
// [nhóm, tên, ý chính, vít, chi tiết tô xanh, góc nhìn ngang, cụm đang lắp, dịch chuyển tạm {id:[tới,trái,lên] mm}]
const S=[
['Chuẩn bị','Phân loại vít và vòng bi',['Vít M2×6 đầu chìm dùng nhiều nhất. Ngoài ra có M2.3×4 (vít sẵn trên đĩa phụ của servo), M2.3×8, M3×4 và M3×20.','Vòng bi lớn 16×22×4, vòng bi nhỏ 10×15×3. Vòng nhỏ có thể nằm lồng trong vòng lớn.'],'',W('btL btR b1L b1R b2L b2R b3L b3R b4L b4R b5 b6'),35,'all'],
['','Kiểm tra số servo',['Đủ 15 con đã đổi số và dán nhãn: 10–14, 20–24, 30–34.'],'',SV,35,'all'],
['','Tháo đĩa phụ của servo',['Mặt có vít bạc sáng là đĩa phụ. Đừng tháo trục ra ở mặt kia.','Giữ đĩa phụ trên servo 30 và 31. Servo 10, 20 và 32 tháo hay để đều được. Các con còn lại đều tháo.','Giữ lại vít M2.3×4 để dùng ở bước 15.'],'',['s30','s31'],35,'all'],
['Phần hông','Ghép servo 10 và 20',['Gắn hai servo vào tấm nối có hai lỗ tròn. Có thể dùng tấm sợi carbon kèm kit.','Luồn dây trái của servo 10 và dây phải của servo 20 qua lỗ bầu dục. Hai dây còn lại để chờ. Trái phải ở đây tính theo ảnh của hãng.','Chưa bắt vít ở các lỗ hãng khoanh đỏ.'],M26(6),['s10','s20','base'],35,'leg'],
['','Gắn tấm lưng',['Đặt tấm nhựa trắng BODY vào cụm servo rồi bắt vít.'],M26(4),['body'],215,'leg'],
['','Gắn vòng bi và hai ngàm hông',['Đặt vòng bi lớn vào trước, rồi mới lắp ngàm lên đĩa servo.'],M26(8),['btL','btR','hyL','hyR'],35,'leg'],
['','Gắn servo 11 và 21',['Cắm dây trước, bắt vít sau.','Cổng trái của 11 nối với cổng trái của 10. Cổng phải của 11 để dành nối servo 12, cổng phải của 10 để dành nối board.','Làm bên servo 21 đối xứng.'],M26(4)+' (số hãng ghi ở bước này)',['s11','s21'],35,'leg'],
['','Gắn hai tấm nối hông',['Úp hai tấm có lỗ tròn lên mặt servo 11 và 21. Có thể dùng tấm carbon.'],M26(8),['rsL','rsR'],35,'leg'],
['Chân trái, rồi chân phải','Ghép servo 12 và 13',['Từ bước 9 đến 15 là chân trái, số vít tính cho một chân.','Cắm dây nối 12 với 13, rồi bắt cả hai vào tấm nối.'],M26(4),['s12','s13','tsL'],-60,'leg'],
['','Gắn cẳng chân',['Lắp vòng bi lớn và cẳng chân lên servo 13. Mặt có vết lõm của cẳng chân ngửa lên phía bạn khi bắt vít.'],M26(4),['b3L','shL'],-60,'leg'],
['','Gắn servo 14',['Cắm dây nối 13 với 14 trước, rồi bắt servo vào đầu dưới cẳng chân.'],M26(2),['s14'],-60,'leg'],
['','Gắn bàn chân',['Phân biệt chân trái và chân phải.','Lấy vòng bi nhỏ, đặt vào bàn chân từ phía trong, rồi lắp chốt cổ chân.'],M26(4)+' và 1 vít M2.3×8',['ftL','b4L'],-60,'leg'],
['','Gắn khớp hông',['Đặt vòng bi lớn vào giữa khớp chữ L và đĩa servo 12.'],M26(4),['b2L','roL'],-25,'leg'],
['','Nối chân vào hông',['Cắm dây servo 11 với servo 12 trước.','Bắt khớp chữ L vào đĩa servo 11.'],M26(4),['b1L','roL','s11'],35,'leg'],
['','Đóng vỏ đùi',['Úp vỏ trắng bên ngoài servo 12 và 13. Kiểm tra dây không bị kẹp.'],'2 vít M2.3×4 tháo từ đĩa phụ ở bước 3',['thL'],75,'leg'],
['','Làm chân phải và gắn đế',['Làm lại bước 9–15 cho servo 22, 23, 24, đối xứng với chân trái.','Gắn đế TPU cho hai chân, phía dày hơn quay vào trong.'],M26(8)+' cho hai đế',W('soL soR s22 s23 s24 tsR b3R shR ftR b4R b2R roR b1R thR'),35,'leg'],
['Đầu vịt','Gắn ngàm cho servo 32',['Cắm dây trước. Đặt vòng bi lớn giữa ngàm chữ U và servo.','Ép đĩa chính của servo vào sát ngàm rồi mới siết.'],M26(4),['s32','hp'],60,'head'],
['','Gắn ngàm cho servo 33',['Cắm dây ở đáy servo trước.','Xếp theo thứ tự: vòng bi, ngàm, vòng bi, servo.'],M26(4),['s33','hyaw','b5','b6'],140,'head'],
['','Ghép servo 32 với 33',['Đưa servo 32 vào ngàm của servo 33, chỉnh dây như ảnh rồi bắt vít.'],M26(4),['s32','hyaw'],140,'head'],
['','Đặt vào đáy đầu',['Đặt cụm servo vào đáy màu cam và ấn xuống hết cỡ.','Servo 34 đã tháo đĩa phụ, đĩa chính quay ra ngoài.'],'',['hb','s34'],140,'head'],
['','Đi dây trong đầu',['Dây 1 nối servo 32 với 33. Dây 2 nối 33 với 34. Dây 3 luồn xuống dưới đáy để nối với cổ.','Chừa dây đủ dài để đầu và mỏ cử động.'],'',['s32','s33','s34'],140,'head'],
['','Gắn hàm và nắp giữ servo',['Lắp hàm dưới vào servo 34, rồi úp nắp trắng giữ các servo.','Kiểm tra không có dây nào bị kẹp dưới nắp.'],M26(8),['jaw','hss'],140,'head'],
['','Gắn camera, đèn, loa và ToF',['Lắp ống kính cho ToF trước.','Ấn đèn vào mặt vịt, bắt camera và ToF, rồi gắn hai loa vào vỏ đầu. Mặt có mút của loa quay xuống.'],'11 vít M3×4 đầu tròn',['hs','eye'],25,'head',{hs:[0,0,48],eye:[34,0,48]}],
['','Đi dây audio và video',['Cắm các dây vào board camera, rồi đưa bó dây ra ở khe hãng khoanh xanh trên đáy đầu.','Dây thò ra quá dài thì kéo ngược lên phía trong.'],'',['hs'],155,'head',{hs:[0,0,48],eye:[0,0,48]}],
['','Đóng vỏ đầu',['Đưa dây 3 ra cùng phía với dây của servo 32, rồi úp vỏ.','Vỏ không khít thì tìm support còn sót trong rãnh.'],M26(3),['hs','eye'],35,'head'],
['','Dán đệm mỏ',['Dán hai miếng TPU vào mỏ trên và mỏ dưới bằng băng keo hai mặt.'],'',['hb','jaw'],20,'head'],
['','Gắn cổ: servo 30 và 31',['Lấy mặt vịt làm phía trước, cổng dây và đĩa phụ của cả hai servo quay sang trái.','Dùng dây dài 15 cm nối servo 30 với board.'],M26(16)+' cho cả hai mặt',['s30','s31','n1','n2'],60,'head'],
['Ráp lại toàn thân','Gắn khay pin, board và vỏ bảo vệ',['Bắt khay pin vào tấm lưng, để dây pin ra đúng khe.','Kiểm tra băng keo cách điện, đặt UNO Q và board mở rộng vào nhưng chưa siết.','Cắm USB-C, dây nguồn hai chân, dây Qwiic của ToF và dây pin. Kiểm tra đúng cực trước khi bật nguồn.','Úp vỏ bảo vệ V1.1. Hai vít bên hông bắt buộc phải có.'],M26('4 + 2')+' và 3 vít M3×20',['tray','batt','board','cover'],215,'leg'],
['','Gắn đầu và đóng vỏ thân',['Cắm ba nhánh dây servo vào board, cổng nào trước cũng được.','Xếp gọn dây audio và video, rồi úp hai nửa vỏ trắng quanh cổ.'],M26(13),['shellL','shellR'],155,'all'],
['','Nắp trang trí mặt',['Chỉ dành cho bản không có camera. Kit Audio & Video bỏ qua bước này.'],'',[],25,'all'],
['','Kiểm tra lần cuối',['Cử động nhẹ từng khớp bằng tay khi tắt nguồn. Không khớp nào cạ dây.','Vít vỏ bảo vệ đã chặt, không có kim loại hở chạm nhau, nhãn servo đúng chỗ.'],'',[],35,'all']];

/* ---------- 3D ---------- */
let G=null;
try{
 const D=window.DUCK,raw=atob(D.b64),u8=new Uint8Array(raw.length);
 for(let i=0;i<raw.length;i++)u8[i]=raw.charCodeAt(i);
 let o=0;const C={white:0xf7f5ef,black:0x34363b,servo:0x24262a,orange:0xff8a12,tpu:0xd8d4c8,steel:0xaab2ba,board:0x1f5f9e,batt:0x3f7f86};
 G=D.parts.map(([id,name,mat,nv,nf,ne])=>{
  const v=new Int16Array(u8.slice(o,o+=nv*6).buffer),f=new Uint16Array(u8.slice(o,o+=nf*6).buffer),e=new Uint16Array(u8.slice(o,o+=ne*4).buffer);
  const p=new Float32Array(nv*3);
  for(let i=0;i<nv;i++){p[i*3]=v[i*3+1]/100;p[i*3+1]=v[i*3+2]/100;p[i*3+2]=v[i*3]/100}
  const a=new THREE.BufferAttribute(p,3),g=new THREE.BufferGeometry(),l=new THREE.BufferGeometry();
  g.setAttribute('position',a);g.setIndex(new THREE.BufferAttribute(f,1));
  l.setAttribute('position',a);l.setIndex(new THREE.BufferAttribute(e,1));
  g.computeBoundingBox();
  return{id,name,col:C[mat],dark:mat=='servo'||mat=='black',g,l,c:g.boundingBox.getCenter(new THREE.Vector3()),bb:g.boundingBox}});
}catch(e){G=null}
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
// Tách rời: đẩy từng chi tiết ra xa tâm thân
const away=(c,k)=>new THREE.Vector3(c.x*1.15,(c.y+25)*.95,(c.z-15)*1.5).multiplyScalar(k);
class View{
 constructor(el){
  this.el=el;this.r=new THREE.WebGLRenderer({antialias:true,alpha:true});this.r.setPixelRatio(Math.min(devicePixelRatio,2));el.append(this.r.domElement);
  this.s=new THREE.Scene();this.cam=new THREE.PerspectiveCamera(24,1,10,4000);
  this.s.add(new THREE.HemisphereLight(0xffffff,0xc9a24a,.78));this.sun=new THREE.DirectionalLight(0xffffff,.5);this.s.add(this.sun);
  this.yaw=this.ty=.6;this.pit=this.tp=.2;this.mid=new THREE.Vector3();this.tm=new THREE.Vector3();this.R=this.tr=130;this.tags=[];this.m={};
  for(const p of G){
   const b=new THREE.Mesh(p.g,new THREE.MeshPhongMaterial({color:p.col,specular:0,flatShading:true,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:1}));
   b.add(new THREE.LineSegments(p.l,new THREE.LineBasicMaterial({color:p.dark?0x777b84:0x3a362c,transparent:true,opacity:.5})));
   b.to=new THREE.Vector3();this.s.add(b);this.m[p.id]=b}
  let d=null;
  el.addEventListener('pointerdown',e=>{d=[e.clientX,e.clientY,this.ty,this.tp];if(e.pointerType=='mouse')el.setPointerCapture(e.pointerId)});
  el.addEventListener('pointermove',e=>{if(!d)return;this.ty=this.yaw=d[2]-(e.clientX-d[0])*.01;if(e.pointerType=='mouse')this.tp=this.pit=Math.max(-.5,Math.min(1.3,d[3]+(e.clientY-d[1])*.008));this.go()});
  for(const n of['pointerup','pointercancel','pointerleave'])el.addEventListener(n,()=>{d=null});
  this.ro=new ResizeObserver(()=>{const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;this.r.setSize(w,h,false);this.cam.aspect=w/h;this.cam.updateProjectionMatrix();this.draw()});this.ro.observe(el);
 }
 fit(ids,pad=1){const b=new THREE.Box3();for(const p of G)if(ids.includes(p.id))b.union(p.bb.clone().translate(this.m[p.id].to));b.getCenter(this.tm);this.tr=b.getSize(new THREE.Vector3()).length()/2*pad}
 snap(){this.mid.copy(this.tm);this.R=this.tr}
 label(ids){for(const t of this.tags)t.e.remove();this.tags=ids.filter(i=>/^s\d\d$/.test(i)).map(i=>{const e=document.createElement('span');e.className='tag';e.textContent=i.slice(1);this.el.append(e);return{e,p:G.find(g=>g.id==i)}})}
 go(){if(!this.q)this.q=requestAnimationFrame(()=>this.tick())}
 tick(){
  this.q=0;const now=performance.now(),k=still?1:1-Math.exp(-Math.min(now-(this.t||now-16),250)/110);this.t=now;let m=0;
  const mv=(a,b)=>{const n=a+(b-a)*k;m=Math.max(m,Math.abs(b-n));return n};
  this.yaw=mv(this.yaw,this.ty);this.pit=mv(this.pit,this.tp);this.R=mv(this.R,this.tr);
  this.mid.lerp(this.tm,k);m=Math.max(m,this.mid.distanceTo(this.tm)/20);
  for(const i in this.m){const b=this.m[i];b.position.lerp(b.to,k);m=Math.max(m,b.position.distanceTo(b.to)/20)}
  this.draw();if(m>.004)this.go();else this.t=0}
 draw(){
  const t=Math.tan(this.cam.fov*Math.PI/360),D=this.R/(t*Math.min(1,this.cam.aspect))*.96+this.R*.3,c=Math.cos(this.pit);
  this.cam.position.set(Math.sin(this.yaw)*c,Math.sin(this.pit),Math.cos(this.yaw)*c).multiplyScalar(D).add(this.mid);this.cam.lookAt(this.mid);
  this.sun.position.copy(this.cam.position).sub(this.mid).normalize().add(new THREE.Vector3(.5,1,.2));
  this.r.render(this.s,this.cam);
  const w=this.el.clientWidth,h=this.el.clientHeight;
  for(const g of this.tags){const v=g.p.c.clone().add(this.m[g.p.id].position).project(this.cam);g.e.style.transform=`translate(${(v.x+1)/2*w}px,${(1-v.y)/2*h}px) translate(-50%,-50%)`}}
 // hot: tô xanh; ghost(id): làm mờ
 paint(hot,ghost){for(const p of G){const x=this.m[p.id],h=hot.includes(p.id),a=!h&&ghost(p.id),q=x.material;q.color.setHex(h?0x2b7bff:p.col);q.transparent=a;q.opacity=a?.16:1;q.depthWrite=!a;q.needsUpdate=true;x.renderOrder=a?1:0;x.children[0].material.opacity=a?.1:.5}}
}
const make=id=>{const el=$(id);try{if(!G)throw 0;return new View(el)}catch(e){const p=document.createElement('p');p.className='no';p.textContent='Trình duyệt này không hiện được hình 3D. Bạn vẫn làm theo phần chữ và ảnh của hãng được.';el.append(p);return null}};
const ALL=G?G.map(p=>p.id):[];

const v1=make('#v1');
if(v1){
 v1.fit(ALL,.82);v1.snap();v1.go();
 $('#ex').addEventListener('input',e=>{const k=e.target.value/100;for(const p of G)v1.m[p.id].to.copy(away(p.c,k));v1.fit(ALL,.82);v1.go()})}

/* ---------- bản đồ servo ---------- */
$('#ids').innerHTML=IDS.map(([h,l])=>`<div><h3>${h}</h3>${l.map(([n,t])=>`<button type="button" data-i="s${n}" aria-pressed="false"><b>${n}</b><span>${t}</span></button>`).join('')}</div>`).join('');
const v2=make('#v2');
const pick=i=>{
 for(const b of document.querySelectorAll('#ids button'))b.setAttribute('aria-pressed',b.dataset.i==i);
 if(!v2)return;
 v2.paint([i],p=>!SV.includes(p));v2.label([i]);v2.ty=i[1]=='1'?.75:i[1]=='2'?-.75:.6;v2.go()};
if(v2){v2.fit(ALL,.86);v2.snap()}
$('#ids').addEventListener('click',e=>{const b=e.target.closest('button');if(b)pick(b.dataset.i)});
pick('s10');

/* ---------- 31 bước ---------- */
const KEY='xgoduck-buoc';let done=[];
try{const d=JSON.parse(localStorage.getItem(KEY));if(Array.isArray(d))done=d}catch(e){}
$('#steps').innerHTML=S.map(([g,t,l,s],i)=>`${g?`<h3 class="grp">${g}</h3>`:''}<article class="st" id="buoc-${i+1}"><b>${i+1}</b><div><h3>${t}</h3><ul>${l.map(x=>`<li>${x}</li>`).join('')}</ul>${s?`<p class="scr">${s}</p>`:''}<div class="ft"><label><input type="checkbox" id="xong-${i+1}" data-n="${i+1}" ${done.includes(i+1)?'checked':''}>Xong bước ${i+1}</label><a href="https://wiki.xgorobot.com/uploads/duck-assembly-20261203/06-assembly-${String(i+1).padStart(2,'0')}.png">Ảnh thật của hãng</a></div></div></article>`).join('');
const count=()=>{$('#pt').textContent=`Đã xong ${done.length}/31 bước`;$('#pg').value=done.length;try{localStorage.setItem(KEY,JSON.stringify(done))}catch(e){}};
count();
$('#steps').addEventListener('change',e=>{const n=+e.target.dataset.n;if(!n)return;done=done.filter(x=>x!=n);if(e.target.checked)done.push(n);count()});
$('#rs').addEventListener('click',()=>{done=[];for(const c of document.querySelectorAll('#steps input'))c.checked=false;count()});
const v3=make('#v3'),arts=[...document.querySelectorAll('.st')];let cur=-1;
const show=n=>{
 if(n==cur||!S[n])return;
 const back=n<cur;cur=n;arts.forEach((a,i)=>a.classList.toggle('on',i==n));
 const[,t,,,hot,az,grp,mvd={}]=S[n];
 $('#cap').textContent=`Bước ${n+1}: ${t}`;$('#pv').disabled=!n;$('#nx').disabled=n==30;
 if(!v3)return;
 let vis=ALL;
 if(grp!='all'){vis=[];for(let i=n>7&&n<13?8:3;i<=n;i++)if(S[i][6]==grp)vis.push(...S[i][4]);vis=[...new Set(vis)]}
 for(const p of G){
  const x=v3.m[p.id],on=vis.includes(p.id),d=mvd[p.id];x.visible=on;
  if(d)x.to.set(d[1],d[2],d[0]);else x.to.set(0,0,0);
  if(!on||back)x.position.copy(x.to);else if(hot.includes(p.id)&&!still&&grp!='all'&&!d&&!x.position.distanceTo(x.to))x.position.copy(away(p.c,.45))}
 v3.paint(hot,()=>n<3);v3.label(hot);v3.fit(vis,.96);
 let a=az*Math.PI/180;while(a-v3.ty>Math.PI)a-=2*Math.PI;while(a-v3.ty<-Math.PI)a+=2*Math.PI;
 v3.ty=a;v3.tp=n>16&&n<22?.75:.22;v3.go()};
let hold=0,wait=0;
const jump=n=>{if(!S[n])return;hold=Date.now()+900;show(n);arts[n].scrollIntoView({block:'start',behavior:still?'auto':'smooth'})};
$('#pv').addEventListener('click',()=>jump(cur-1));
$('#nx').addEventListener('click',()=>jump(cur+1));
const spy=()=>{wait=0;if(Date.now()<hold)return;const line=innerWidth<=640?Math.max(innerHeight*.35,210)+190:innerHeight*.35;let n=0;arts.forEach((a,i)=>{if(a.getBoundingClientRect().top<line)n=i});show(n)};
addEventListener('scroll',()=>{if(!wait)wait=requestAnimationFrame(spy)},{passive:true});
show(0);if(v3)v3.snap();spy();
}
