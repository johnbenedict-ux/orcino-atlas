const nav=document.querySelector('.nav'),menu=document.querySelector('.hamb')
menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open'))
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){menu.click();menu.focus()}})
document.querySelectorAll('[data-film]').forEach(btn=>btn.onclick=()=>{
 const frame=document.createElement('iframe')
 frame.title=btn.getAttribute('aria-label')
 frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen'
 frame.src='https://www.youtube-nocookie.com/embed/'+btn.dataset.film+'?autoplay=1&playsinline=1&cc_lang_pref=en'
 frame.referrerPolicy='strict-origin-when-cross-origin'
 btn.replaceWith(frame);frame.focus()
})
const hero=document.querySelector('.heroPic'),reduce=matchMedia('(prefers-reduced-motion: reduce)')
if(hero&&!reduce.matches&&!navigator.connection?.saveData){
 const lib=document.createElement('script')
 lib.src='assets/three.min.js';lib.onload=()=>{try{activate(THREE)}catch{hero.replaceChildren()}}
 document.head.appendChild(lib)
}
function activate(T){
 const r=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'}),camera=new T.PerspectiveCamera(43,1,.1,35),scene=new T.Scene(),pause=document.querySelector('.pause')
 hero.appendChild(r.domElement)
 camera.position.z=6
 const geo=new T.SphereGeometry(1,36,24),p=geo.attributes.position
 for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i);p.setZ(i,p.getZ(i)*(.17+.65*(x*x+y*y)))}
 geo.computeVertexNormals()
 let key=new T.DirectionalLight(0xffeee3,2.5),rim=new T.DirectionalLight(0x78dfff,4)
 key.position.set(-3,5,2);rim.position.set(2,2,-2);scene.add(key,rim,new T.AmbientLight(0xeb9ea6,.52))
 const group=[]
 for(let i=0;i<10;i++){const cell=new T.Mesh(geo,new T.MeshPhongMaterial({color:0xc92132,specular:0x965477,shininess:19,transparent:true}));scene.add(cell);group.push(cell)}
 const sparks=new T.BufferGeometry(),dots=[]
 for(let i=0;i<135;i++)dots.push(Math.sin(9*i)*6,Math.cos(i*7.7)*5,-3+(i%12)*.47)
 sparks.setAttribute('position',new T.Float32BufferAttribute(dots,3))
 let stars=new T.Points(sparks,new T.PointsMaterial({color:0xaff8ff,size:.017,transparent:true,opacity:.43}));scene.add(stars)
 function fit(){const w=hero.clientWidth,h=hero.clientHeight;camera.aspect=w/h;camera.updateProjectionMatrix();r.setSize(w,h,false)}
 new ResizeObserver(fit).observe(hero);fit()
 let live=true,visible=true,prev=0,t=0
 const update=()=>{r.domElement.hidden=reduce.matches;pause.hidden=reduce.matches;r.setAnimationLoop(live&&visible&&!reduce.matches?draw:null)}
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;update()}).observe(hero)
 pause.onclick=()=>{live=!live;pause.textContent=live?'Ⅱ':'▶';pause.setAttribute('aria-label',live?'Pause motion':'Resume motion');update()}
 reduce.addEventListener('change',update);update()
 function draw(now){if(now-prev<32)return;t+=Math.min(.06,(now-prev)/1e3);prev=now
 const pulse=Math.pow(.5+.5*Math.sin(t*6.3),5),run=t+.065*pulse
 group.forEach((m,i)=>{let u=(i*.382+run*(.046+.006*(i%4)))%1,z=-2.2+u*4,d=(6-z)*.395,side=i%2===0?1:-1
 m.position.set((.21+side*(.61+.12*Math.sin(5*u+i)))*d*camera.aspect,(1.35-2.7*u)*d,z)
 m.scale.setScalar(.085+.045*(i%4));m.rotation.set(i*4+run*.58,run*.48+i,7*u)
 m.material.opacity=Math.sin(Math.PI*u)*.75})
 stars.rotation.z=.04*t;stars.position.y=.42*Math.sin(.3*t);hero.style.setProperty('--beat',pulse);rim.intensity=4+pulse; r.render(scene,camera)}
}

const sections=document.querySelector('.aside')
if(sections){
 const jump=document.createElement('details')
 jump.className='jump-list'
 const summary=document.createElement('summary')
 summary.textContent='In this article'
 jump.appendChild(summary)
 for(const link of sections.querySelectorAll('a')){
   const a=link.cloneNode(true)
   a.addEventListener('click',()=>{jump.open=false})
   jump.appendChild(a)
 }
 document.querySelector('.intro>div').appendChild(jump)
}
