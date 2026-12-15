(()=>{if(matchMedia("(prefers-reduced-motion: reduce)").matches||!window.THREE)return;
let r;try{r=new THREE.WebGLRenderer({alpha:true})}catch(e){return}
r.setPixelRatio(Math.min(devicePixelRatio,1.5));const c=r.domElement;c.className="bg3d";c.setAttribute("aria-hidden","true");document.body.prepend(c);
const s=new THREE.Scene(),cam=new THREE.PerspectiveCamera(55,1,.1,100),g=new THREE.Group(),col=[0x8B865C,0xD87355,0x0F1B36];cam.position.z=8;s.add(g);
for(let i=0;i<36;i++){const m=new THREE.Mesh(new THREE.IcosahedronGeometry(.15+Math.random()*.3,0),new THREE.MeshBasicMaterial({color:col[i%3],transparent:true,opacity:.35,wireframe:i%2==0}));
m.position.set((Math.random()-.5)*16,(Math.random()-.5)*30,Math.random()*-8);m.userData.v=Math.random()*.01+.003;g.add(m)}
const rs=()=>{r.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()};rs();addEventListener("resize",rs);
let y=0,on=true;addEventListener("scroll",()=>y=scrollY/Math.max(1,document.body.scrollHeight-innerHeight),{passive:true});
document.addEventListener("visibilitychange",()=>{on=!document.hidden;on&&loop()});
function loop(){if(!on)return;g.children.forEach(m=>{m.rotation.x+=m.userData.v;m.rotation.y+=m.userData.v*1.4});
g.position.y+=(y*22-g.position.y)*.06;g.rotation.z=y*.6;r.render(s,cam);requestAnimationFrame(loop)}loop()})();
