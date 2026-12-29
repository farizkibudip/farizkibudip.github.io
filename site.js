const $=q=>document.querySelector(q)
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('.links').classList.toggle('open'))
$('nav').addEventListener('click',e=>{if(e.target.closest('a')){$('.links').classList.remove('open');$('#menu').setAttribute('aria-expanded',false)}})
$('#copy').onclick=async e=>{const b=e.target;try{await navigator.clipboard.writeText('farizkibudi@gmail.com');b.textContent='Email copied'}catch{const r=document.createRange();r.selectNodeContents($('#contact h2 a'));getSelection().removeAllRanges();getSelection().addRange(r);b.textContent='Email selected'}setTimeout(()=>b.textContent='Copy email',2500)}
const canvas=$('.sheet canvas'),ctx=canvas.getContext('2d'),slider=$('input[type=range]'),{sin,cos,exp,abs,floor,min,max}=Math
ctx.scale(2,2)
const palette=[[12,39,130],[15,88,202],[19,172,228],[74,213,190],[188,231,110],[255,217,69],[253,125,38],[201,34,30]]
function texture(side,il){
let c=document.createElement('canvas'),n=380;c.width=c.height=n;let g=c.getContext('2d'),im=g.createImageData(n,n),a=im.data
for(let i=0;i<n;i++){
let x=i/n,u=side===2?1:x,v=side===1?1:side===2?1-x:0
for(let j=0;j<n;j++){
let y=j/n;if(!side)v=y
let z=v+il*.48,w=u+.12*sin(z*5),d=sin(w*6+z*3)*.042+.02*cos(w*12-z*6)+.009*cos(w*22+z*10),fault=u+.28*z-.27*y
let k=(j*n+i)*4
if(side){
let t=y+d*(.5+y)+.025*sin(z*8+u*4)+.005*sin(35*u+z*30+y*12)+.002*sin(89*u+z*58+y*33)+.0009*sin(207*u+z*180)
if(fault>.51)t-=.092;if(fault>.96)t+=.055
let q=sin(t*176+sin(t*32)+2*sin(t*12+u*6))+sin(t*284+4*cos(t*19+z*3))*.65+sin(t*375+sin(u*15+z*12))*.33+sin(t*79+z*8)*.6
q=Math.tanh(q*(.72+.4*cos(27*t+u*8+z*9))+.15*sin(89*t+u*124+z*58)+.09*((sin(i*27+j*19)*.5+.5)-.5))
let color=q>0?[198,42,30]:[0,31,91]
for(let m=0;m<3;m++)a[k+m]=(253+(color[m]-253)*abs(q))*(side===2?.83:1)*(i%4===0?.92:1)
}else{
let h=.31+.64*exp(-((u-.48+.20*sin(z*5))**2/.072+(z-.69)**2/.23))+.13*sin(8*u+4*z)+.075*sin(14*u-8*z)+.037*sin(19*z+u*16)+.018*cos(41*u+z*26)+.008*sin(85*u+z*21)
let f=max(0,min(6.99,h*7)),p=floor(f)
for(let m=0;m<3;m++)a[k+m]=(palette[p][m]*(1-f+p)+palette[p+1][m]*(f-p))*(h*23%1<.066?.66:1)+(i%30===0||j%30===0?31:0)
}a[k+3]=255
}}
g.putImageData(im,0,0);return c}
function draw(){
let il=(slider.value-100)/200;$('output').value='IL '+slider.value
ctx.clearRect(0,0,720,595)
ctx.save();ctx.filter='blur(29px)';ctx.fillStyle='#152e6055';ctx.beginPath();ctx.ellipse(371,470,238,47,0,0,7);ctx.fill();ctx.restore()
function face(id,...matrix){ctx.save();ctx.transform(...matrix);ctx.drawImage(texture(id,il),0,0,1,1);ctx.restore()}
face(1,316,119,0,258,64,163);face(2,277,-142,0,258,380,282);face(0,316,119,-277,142,341,21)
ctx.strokeStyle='#758eae';ctx.fillStyle='#506987';ctx.font='13px monospace';ctx.textAlign='right'
for(let i=0;i<=20;i++){let y=164+i*12.85;ctx.fillRect(54-(i%5?4:9),y,i%5?4:9,1);if(!(i%5))ctx.fillText(1000+50*i,39,y+4)}
ctx.fillText('ms',39,146)
ctx.save();ctx.translate(387,556);ctx.rotate(-.473);ctx.textAlign='left'
for(let i=0;i<=20;i++)ctx.fillRect(i*15.5,0,1,i%5?4:9)
ctx.fillText('INLINE '+slider.value,106,26);ctx.restore()
ctx.save();ctx.translate(58,436);ctx.rotate(.36)
for(let i=0;i<=20;i++)ctx.fillRect(i*16.8,0,1,i%5?4:9)
ctx.fillText('CROSSLINE 420',223,26);ctx.restore()
}
let frame;function update(){cancelAnimationFrame(frame);frame=requestAnimationFrame(draw)}slider.oninput=update;canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);move(e)};function move(e){if(canvas.hasPointerCapture(e.pointerId)){let r=canvas.getBoundingClientRect();slider.value=100+200*(e.clientX-r.left)/r.width;update()}}canvas.onpointermove=move;draw()
const theme=$('#theme')
function mode(on){document.body.classList.toggle('dark',on);theme.setAttribute('aria-pressed',on);theme.querySelector('circle').style.fill=on?'currentColor':'none'}
try{mode(localStorage.getItem('fbp-theme')==='dark')}catch{}
theme.onclick=()=>{mode(!document.body.classList.contains('dark'));try{localStorage.setItem('fbp-theme',document.body.classList.contains('dark')?'dark':'light')}catch{}}

const records=[...document.querySelectorAll('.records>div')]
const beds=['lamina','shale','sand','mud','crystal'],colors=['#92c7bc','#487c87','#edb96a','#536073','#38434c']
const paths=['M0 0H560','M0 97 C115 94 175 125 259 99 S386 64 464 88 S520 109 560 102','M0 197 C105 185 162 235 253 200 S361 160 436 180 S503 215 560 203','M0 297 C90 285 159 333 253 303 S348 255 429 280 S503 315 560 303','M0 394 C102 385 151 436 248 408 S352 360 429 380 S499 416 560 396','M0 500H560']
let selected=4,expanded=false,depth=450
function selectLayer(){
 if($('.traces button')) syncLog()
 records.forEach((r,i)=>{
 let active=expanded||i===selected
 r.hidden=!active
 })
 $('.allroles').textContent=expanded?'Show selected stage':'Show all stages'
 $('.allroles').setAttribute('aria-expanded',expanded)
}
$('.allroles').onclick=()=>{expanded=!expanded;selectLayer();if(!expanded)$('#career').scrollIntoView()}
// Synthetic responses, sampled at one metre spacing. NPHI uses limestone units.
const tracks=$('.traces'),paper=$('.traces svg'),stages=['Overburden','Seal rock','Reservoir','Source rock','Basement']
const rocks=['Judgement','Leadership','Interpretation','Collaboration','Foundations']
const ink=['#00764f','#914613','#bd2840','#175aca']
function sample(z){
 const n=sin(z*.46)+.55*cos(z*.95)+.36*sin(z*2.15)+.23*cos(z*2.91),m=cos(z*.32)+.32*sin(z*1.18),silt=sin(z*.18)+cos(z*.39)*.4
 const v=[[78+22*silt+10*n,4-.85*silt+.5*m,2.32+.05*n,.29+.05*silt+.024*m],
 [114+9*n,2.1+.4*m,2.53+.03*n,.36+.023*m],
 [27+7*n+12*(z-200)/100,52+17*m+4*n,2.29+.044*n,.184-.022*n+.01*m],
 [128+8*n,14+4*m,2.32+.053*n,.32+.021*m],
 [87+15*n,1050+310*m+80*n,2.67+.025*n,.018+.014*m]][Math.min(4,Math.floor(z/100))]
 return v
}
function addMark(html){
 if(html.includes('polyline')||html.includes('polygon'))html='<g transform="translate(112 0)">'+html+'</g>'
 paper.insertAdjacentHTML('beforeend',html)
}
const edges=[0,58,226,352,478,640]
for(let j=0;j<5;j++){
 const shape=paths[j].replace(/560 [0-9]+$/, '560 '+100*j)+'L560 500H0Z'
 addMark('<g transform="translate(58 0) scale(.5 1)" data-layer="'+j+'"><path d="'+shape+'" fill="'+colors[j]+'"/><path d="'+shape+'" opacity=".55" fill="url(#'+beds[j]+')"/><path d="'+paths[j].replace(/560 [0-9]+$/, '560 '+100*j)+'" fill="none" stroke="#183837" stroke-width="1.6"/></g>')
}
function line(x,y,a,b,c,w=1){if(x>=226)x+=112;if(a>=226)a+=112;addMark('<path d="M'+x+' '+y+'L'+a+' '+b+'" stroke="'+c+'" stroke-width="'+w+'"/>')}
for(let k=0;k<=50;k++){
 if(k%5===0) line(226,k*10,640,k*10,'#bccacb')
 else line(226,k*10,640,k*10,'#e3e9e8',.65)
 line(k%5?49:43,k*10,58,k*10,'#566c72')
}
for(let k=1;k<10;k++){for(let t of [2,4]){let x=edges[t]+(edges[t+1]-edges[t])*k/10;line(x,0,x,500,'#d8e2e2')}}
for(let d=0;d<4;d++)for(let k=1;k<10;k++){let x=352+31.5*(d+Math.log10(k));line(x,0,x,500,k===1?'#a5b2b3':'#e3e8e9',.8)}
edges.forEach(x=>line(x,0,x,500,'#8b9da1'))
const logPoints=Array.from({length:500},(_,i)=>{let [g,r,b,p]=sample(i);return [226+126*g/150,352+31.5*Math.log10(r/.2),478+162*(b-1.95),478+162*(.45-p)/.6]})
for(let j=0;j<4;j++){
 let points=logPoints.map((v,i)=>v[j].toFixed(2)+','+i).join(' ')
 if(!j)addMark('<polygon points="226,0 '+points+' 226,500" fill="#66c29c" opacity=".23"/>')
 addMark('<polyline fill="none" stroke="'+ink[j]+'" stroke-width="1.65" vector-effect="non-scaling-stroke" points="'+points+'"/>')
}
for(let i=0;i<5;i++){
 let btn=document.createElement('button')
 btn.setAttribute('aria-controls','layer'+i);btn.innerHTML='<span class="depth">'+(100*i)+'</span><span class="rock">'+stages[i]+'<small>'+rocks[i]+'</small></span>'
 btn.onclick=e=>{selected=i;expanded=false;depth=e.detail?Math.max(i*100,Math.min(i*100+99,Math.floor((e.clientY-tracks.getBoundingClientRect().top)*500/tracks.clientHeight))):i*100+50;selectLayer()}
 tracks.append(btn)
}
function readLog(z){
 let [g,r,b,p]=sample(z)
 $('.cursor').style.top=(z/5)+'%'
 $('.readout').innerHTML=['MD '+z+' m','GR '+g.toFixed(0),'Rt '+r.toFixed(1),'RHOB '+b.toFixed(2),'NPHI '+p.toFixed(2)].map(x=>'<span>'+x+'</span>').join('')
}
tracks.onpointermove=e=>{if(e.pointerType==='mouse')readLog(Math.max(0,Math.min(499,Math.floor((e.clientY-tracks.getBoundingClientRect().top)*500/tracks.clientHeight))))}
tracks.onpointerleave=()=>readLog(depth)
function syncLog(){
 paper.querySelectorAll('[data-layer]').forEach((g,i)=>g.style.filter=expanded||i===selected?'none':'saturate(.72)')
 tracks.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',expanded||i===selected))
 readLog(depth)
}
paper.querySelectorAll('[data-layer]').forEach((g,i)=>g.onclick=()=>{selected=i;depth=100*i+50;expanded=false;selectLayer()})
selectLayer()
const plates=[
 ['ridges.svg','Schematic map of tidal sand ridges separated by inter-ridge mud.','Four facies describe the transition from the sandy ridge core to mud between ridges.'],
 ['structure.svg','Schematic section showing fault offsets and well control across a sandstone interval.','I correlated markers across wells and tied them to seismic reflectors to constrain horizon picks across faults.'],
 ['contacts.svg','Oil in place relative to the base case. Low 80.3%, base 100%, high 128.2%.','I varied the oil–water contact while holding the structure, facies and petrophysical properties fixed.']
]
const figButtons=[...document.querySelectorAll('.switches button')]
figButtons.forEach((b,i)=>b.onclick=()=>{
 figButtons.forEach(t=>t.setAttribute('aria-pressed',t===b))
 const img=$('.plates img')
 img.src=plates[i][0];img.alt=plates[i][1]
 $('.caption b').textContent='Fig. 0'+(i+1)
 $('.caption span').textContent=plates[i][2]
})
const modal=$('#lightbox')
document.querySelectorAll('.plate').forEach(btn=>btn.onclick=()=>{
 const img=btn.querySelector('img')
 $('#lightbox img').src=img.src;$('#lightbox img').alt=img.alt
 modal.showModal()
})
$('#lightbox button').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal)modal.close()}
$('#lightbox img').onclick=()=>modal.classList.toggle('zoom')
modal.onclose=()=>modal.classList.remove('zoom')
const head=$('header')
function navScroll(){
 head.classList.toggle('scrolled',scrollY>12)
 let id=''
 for(const link of document.querySelectorAll('.links a'))if($(link.hash).getBoundingClientRect().top<140)id=link.hash
 if($('#contact').getBoundingClientRect().top<innerHeight*.65)id='#contact'
 for(const link of document.querySelectorAll('.links a'))link.classList.toggle('current',link.hash===id)
}
addEventListener('scroll',navScroll,{passive:true});navScroll()
document.addEventListener('keydown',e=>{if(e.key==='Escape' && $('.links.open'))$('#menu').click()})

// Decorative synthetic seismic reflectors. A picked horizon follows the offset across two faults.
function sectionArt(){
 const el=$('.waves'),g=el.getContext('2d'),w=el.clientWidth,h=el.clientHeight
 if(!w||!h)return
 const d=Math.min(devicePixelRatio,2)
 el.width=w*d;el.height=h*d;g.scale(w*d/1440,h*d/650)
 const gauss=t=>exp(-t*t)
 function level(x,k){
 let y=75+k*7.9
 let uplift=128*gauss((x-812)/162)+92*gauss((x-1388)/142)+45*gauss((x-620)/130)
 return y+(.45+y/650)*(-uplift+33*sin(x/114+.025*k)+9*cos(x/48-.012*k)) +2.2*sin(x/13+k*.17)+.8*cos(x/5+k*.21)+1.1*sin(x/3.1+.1*k)
 }
 for(let k=-6;k<105;k++){
 let picked=k===44
 for(let t=0;t<3;t++){
 let lo=t===0?0:t===1?623+k*1.95:1378-k*2.36,hi=t===0?623+k*1.95:t===1?1378-k*2.36:1443
 let a=(.28+.14*sin(k*2.01)+.12*sin(k*4.5))*min(1,max(0,k/23))
 g.beginPath()
 for(let x=lo;x<hi;x+=1.6){
 let y=level(x,k)+(t===0?31:t===1?0:49)+.9*sin(.72*x+2*k)
 g.lineTo(x,y)
 }
 g.strokeStyle=picked?'#ffbf6c':'rgba(103,225,212,'+a+')';g.lineWidth=picked?2.35:1.2+.8*cos(k*2);g.stroke()
 if(picked)for(let x=lo+14;x<hi;x+=56){g.fillStyle='#ffca81';g.beginPath();g.arc(x,level(x,k)+(t===0?31:t===1?0:49),2.8,0,Math.PI*2);g.fill()}
 }}
}
sectionArt()
let lastW=innerWidth
addEventListener('resize',()=>{if(innerWidth!==lastW){sectionArt();lastW=innerWidth}})

// Product marks, vendor marks and schematic method icons are identified separately.
const markIndex = {
 Petrel:['slb.png','SLB'], Techlog:['slb.png','SLB'], Epos:['aspen.png','AspenTech'],
 'SKUA-GOCAD':['aspen.png','AspenTech'], HampsonRussell:['hampsonrussell.svg'],
 'IHS Kingdom':['ihskingdom.svg'], PaleoScan:['eliispaleoscan.svg'],
 'Interactive Petrophysics':['interactivepetrophysics.png'], 'Geo-Eview':['geo.svg','Method icon'],
 ArcGIS:['arcgis.svg'], QGIS:['qgis.png'], Surfer:['surfer.png'], ReflexW:['reflex.svg','Method icon'],
 RES2DINV:['seequent.png','Seequent'], 'Oasis montaj':['seequent.png','Seequent'],
 GRAV2DC:['grav.svg','Method icon'], MOVE:['petex.jpg','Petroleum Experts'], Pickwin:['geometrics.png','Geometrics'],
 Python:['python.svg'], MATLAB:['matlab.png'], Anaconda:['anaconda.png'], SQL:['sql.svg','Database icon'],
 'Power BI':['powerbi.svg'], 'Microsoft Office':['microsoftoffice.svg'], CorelDRAW:['corel.jpg']
}
function toolRow(names){
 return '<div class="tools">'+names.map(name=>{
  const [src,by]=markIndex[name]
  const mode=({PaleoScan:'wide','Interactive Petrophysics':'wide ip',QGIS:'medium',HampsonRussell:'hr'})[name]||''
  const tip=by?name+' · '+by:name
  return '<span class="app '+mode+'" title="'+tip+'"><i><img alt="" data-mark="1" src = "marks/'+src+'"></i><b>'+(name==='Interactive Petrophysics'?'IP':name)+'</b></span>'
 }).join('')+'</div>'
}
const toolkit=[
 ['Seismic interpretation','I tie well markers to seismic events, pick faults and horizons, and check time and depth maps against seismic attributes.',['Petrel','PaleoScan','HampsonRussell','IHS Kingdom','Epos','Geo-Eview']],
 ['Petrophysics & reservoir modelling','I correlate log responses between wells and use petrophysical properties to constrain facies and porosity models.',['Techlog','Interactive Petrophysics','Petrel','SKUA-GOCAD']],
 ['Near-surface surveys','I interpret radar and resistivity sections to locate buried utilities and screen for shallow voids. I also pick first arrivals on refraction records.',['ReflexW','RES2DINV','Pickwin']],
 ['Gravity & structural geology','I compare gravity anomalies with geological maps and test how changes in density and fault geometry affect a cross-section.',['Oasis montaj','GRAV2DC','MOVE']],
 ['Mapping & technical figures','I combine survey locations, contours and interpretation results in maps and cross-sections for technical reports.',['ArcGIS','QGIS','Surfer','CorelDRAW']],
 ['Data analysis & reporting','I use basic Python and SQL to check data, then summarise results in plots, dashboards and reports.',['Python','MATLAB','Anaconda','SQL','Power BI','Microsoft Office']]
]
$('#work .study').insertAdjacentHTML('beforeend',toolRow(['Petrel','HampsonRussell','Techlog']))
$('#workflows').innerHTML=toolkit.map(([title,desc,names])=>'<article><h3>'+title+'</h3><p>'+desc+'</p>'+toolRow(names)+'</article>').join('')
const caseTools=[['Petrel','Techlog','HampsonRussell','Geo-Eview'],['Epos','SKUA-GOCAD'],['Petrel','HampsonRussell','PaleoScan'],['ReflexW','ArcGIS','QGIS']]

const projects=[
 {name:'B-East',dates:'Sep – Dec 2024',company:'Pertamina Hulu Energi ONWJ',role:'Junior Geophysicist Intern',
 title:'Reservoir mapping for field development',text:'I tied well markers to 3D seismic reflectors across nine Upper Cibulakan intervals. The development team used my time, depth and thickness maps to constrain the geometry of shaly sand bodies in the static model.',
 figs:[['Well ties and horizon picks','section'],['Depth structure map','depth']]},
 {name:'BLSO',dates:'Jan – Mar 2024',company:'Pertamina Hulu Rokan',role:'Junior Earth Scientist Intern',
 title:'Well correlation and facies mapping',text:'I correlated logs from 32 wells and traced lateral changes in sand distribution on post-stack 3D seismic data. I prepared six time and depth maps, along with facies and thickness maps for the reservoir study.',
 figs:[['Stratigraphic correlation panel','correlation'],['Reservoir facies distribution','facies']]},
 {name:'Basin studies',dates:'Jun 2025 – Nov 2026',company:'Five oil and gas projects',role:'Freelance Geophysicist',
 title:'Seismic interpretation and geomodelling',text:'I checked well logs and interpreted seismic data in South Sumatra, Tarakan and the Makassar Strait. In Northeast Java, I prepared geological modelling inputs and documented the interpretation.',
 figs:[['Fault and horizon picks','faults'],['Static reservoir model','block']]},
 {name:'Near surface',dates:'Jun 2025 – Nov 2026',company:'Eight civil investigations',role:'Freelance Geophysicist',
 title:'Ground-penetrating radar surveys',text:'I interpreted radar profiles for tunnel and pile inspections along the Jakarta Outer Ring Road. In Yogyakarta, I mapped buried utilities and flagged potential voids for follow-up.',
 figs:[['Radar reflections from shallow targets','gpr'],['Utility survey layout','plan']]}
]
// Sorted by start date. Each record links to the relevant interval in the well.
const years=[
 ['Jun 2025 – Nov 2026','Industry','Freelance Geophysicist','Independent projects · Indonesia','I interpreted seismic and well data for five oil and gas studies. On eight civil projects, I used radar profiles to map utilities and check tunnels and piles.',0],
 ['2025 – Nov 2026','Education','Undergraduate thesis','UPN “Veteran” Yogyakarta','I built a static model of seven sandstone reservoirs from eight wells and 3D seismic data. I tested how three oil–water contacts changed the oil-in-place estimate.',0],
 ['Sep – Dec 2024','Industry','Junior Geophysicist Intern','PHE ONWJ · B-East','I mapped nine Upper Cibulakan intervals. The development team used my depth and thickness maps to constrain sand geometry in the static model.',2],
 ['Aug – Dec 2024','Teaching','Support Geoscientist','Indogeo Social Enterprise','I taught over 200 participants to interpret seismic sections and well logs. I also worked with academic and industry partners on five training initiatives.',1],
 ['Mid 2024 – Mid 2025','Teaching','Teaching Assistant','Seismic interpretation & petrophysics','I taught seismic interpretation and petrophysics to over 250 people across classes and workshops, including the Indogeo sessions.',1],
 ['Feb 2024 – May 2025','Leadership','National President','HMGI · Indonesian Geophysics Student Association','I coordinated student representatives across 75 institutions and led 25 professional development events.',1],
 ['Jan – Mar 2024','Industry','Junior Earth Scientist Intern','Pertamina Hulu Rokan · BLSO','I correlated 32 wells against post-stack 3D seismic data and delivered six time and depth maps for the reservoir study.',2],
 ['Dec 2023 – Dec 2024','Leadership','Co-founder & Head of External Relations','SPWLA · UPNVY Student Chapter','I helped establish the chapter, secured eight partnerships and organised 12 technical events. The chapter enrolled 60 new members.',3],
 ['Aug – Dec 2023','Education','Machine Learning Path','Bangkit Academy','I used Python to check datasets and test machine learning models. ',4],
 ['Dec 2022 – Dec 2024','Leadership','Field Trip Team','AAPG · UPNVY Student Chapter','I helped organise 15 field trips and educational projects for geoscience students.',3],
 ['Oct 2021 – Dec 2024','Leadership','Earth Science Team','SEG · UPNVY Student Chapter','I helped run 36 educational events, including exploration workshops. Together with AAPG activities, this covered over 50 events and projects in two years of programming.',3],
 ['Sep 2021 – Dec 2022','Leadership','Project Supervisor','AIESEC · UPNVY','I coordinated student committees for the Youth SDGs Conference and helped establish 18 partnerships.',3],
 ['Aug 2021 – Nov 2026','Education','B.Eng. in Geophysical Engineering','UPN “Veteran” Yogyakarta','I acquired seismic, gravity and electrical data in the field and specialised in seismic interpretation and reservoir modelling.',4]
]
const logViews=[...document.querySelectorAll('.logview button')]
function showLog(timeline){
 $('#timeline').hidden=!timeline
 $('#combo').hidden=timeline
 logViews.forEach(b=>b.setAttribute('aria-pressed',(b.getAttribute('aria-controls')==='timeline')===timeline))
}
logViews.forEach(b=>b.onclick=()=>showLog(b.getAttribute('aria-controls')==='timeline'))
const filters=['All','Industry','Education','Teaching','Leadership']
const stream=$('#journey')
const filterBox=$('#categories')
filterBox.innerHTML=filters.map(f=>'<button type="button" aria-controls="journey">'+f+'</button>').join('')
function displayYears(category='All',full=false){
 const list=years.filter(y=>category==='All'||category===y[1])
 const shown=full||category!=='All'?list:list.slice(0,4)
 for(const b of filterBox.children)b.setAttribute('aria-pressed',b.textContent===category)
 stream.innerHTML=shown.map(([date,area,role,org,desc,stage])=>
 '<article><div class="period"><span class="date">'+date+'</span><small>'+area+'</small></div><div class="position"><h3>'+role+'</h3><strong>'+org+'</strong></div><div class="outcome"><p>'+desc+'</p><button data-num="'+stage+'" aria-label="Open '+stages[stage]+' in the career well log for '+role+'">'+stages[stage]+' <span>↗</span></button></div></article>').join('')
 $('#roleCount').textContent=(shown.length<list.length?shown.length+' of ':'')+list.length+' entries'
 const more=$('#moreYears')
 more.hidden=category!=='All'
 more.setAttribute('aria-expanded',full)
 more.textContent=full?'Show fewer entries ↑':'View all '+list.length+' entries ↓'
}
filterBox.onclick=e=>{if(e.target.tagName==='BUTTON')displayYears(e.target.textContent)}
$('#moreYears').onclick=e=>{
 const full=e.currentTarget.getAttribute('aria-expanded')==='false'
 displayYears('All',full)
 if(!full)$('#career').scrollIntoView()
 else {const h=stream.children[4].querySelector('h3');h.tabIndex=-1;h.focus({preventScroll:true})}
}
stream.onclick=e=>{
 const item=e.target.closest('button[data-num]')
 if(!item)return
 selected=Number(item.dataset.num);depth=selected*100+50;expanded=false;selectLayer();showLog(false)
 $('#career').scrollIntoView();logViews[1].focus({preventScroll:true})
}
displayYears()
showLog(true)
for(const a of document.querySelectorAll('.records article,#recognition article')){
 const h=a.querySelector('h3')
 if(a.closest('.records')&&h.textContent.includes(' · ')){
  const [name,org]=h.textContent.split(' · ')
  h.textContent=name
  const line=document.createElement('strong');line.className='org';line.textContent=org;h.after(line)
 }
}

// Small schematic plates show the intended figure type until a project image is supplied.
function sketch(kind){
 let svg='<svg viewBox="0 0 540 256" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><rect width="540" height="256" fill="#092b37"/>'
 const path=(d,c,w=1,fill='none',attr='')=>svg+='<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="'+fill+'" '+attr+'/>'
 const plot=(a,b,f,step=3)=>{let p='';for(let n=a;n<=b;n+=step)p+=(n===a?'M':'L')+n+' '+f(n).toFixed(1);return p}
 const dash='stroke-dasharray="5 5"'
 if(kind==='depth'||kind==='facies'){
  if(kind==='depth'){
   for(let i=27;i>=1;i--){
    let d=''
    for(let j=0;j<=150;j++){
     const t=j*Math.PI/75,r=i*9*(1+.1*sin(t*3+i*.05)+.08*cos(5*t-.12*i))
     d+=(j?'L':'M')+(301+r*1.46*cos(t)).toFixed(1)+' '+(125+r*.66*sin(t)-.40*r*cos(t)).toFixed(1)
    }
    path(d+'Z',i%4?'#15455599':'#dcffebaa',i%4?.65:1.15,'hsl('+(32+i*6.8)+',52%,'+(64-i*1.45)+'%)')
   }
  }else{
   path('M0 0H540V256H0Z','none',0,'#174956')
   for(let i=0;i<9;i++){
    const x=i*87-155
    let d='M'+x+' 300 q 90 -155 177 -184 t 158 -160'
    ;['#336869','#4ba595','#93c896','#e7c26b'].forEach((c,k)=>path(d,c,(64-k*15)*(1+.19*sin(i*8+k*.3))))
   }
  }
  for(const [x,y] of [[88,126],[180,180],[251,104],[311,142],[394,97],[460,140]]){
   svg+='<circle cx="'+x+'" cy="'+y+'" r="4" stroke="#031a22" stroke-width="1.6" fill="#fff"/>'
   path('M'+(x-8)+' '+y+'h16m-8 -8v16','#0a2533',1)
  }
  path('M496 58l7 -25 7 25 -7 -6Z','#fff',1,'#fff')
 }else if(kind==='correlation'){
  const x=[42,168,294,420],off=[29,9,-15,-6]
  for(let j=0;j<4;j++){
   let u=x[j],v=off[j]
   path('M'+u+' 12h76v231h-76Z','#76a0ad',1,'#0c3946')
   for(let k=0;k<2;k++){
    let y=v+55+k*83,h=27+12*sin(j+k)
    if(j<3)path('M'+(u+76)+' '+y+'l50 '+(off[j+1]-v)+'v'+(27+12*sin(j+1+k))+'L'+(u+76)+' '+(y+h)+'Z','none',0,'#ffbf6640')
    path('M'+u+' '+y+'h76v'+h+'h-76Z','#f5c27c',.9,'#ebb75f55')
   }
   for(let k=0;k<2;k++){
    let d=''
    for(let i=13;i<243;i++){
     const phi=i-v+4*sin(i/17+j),a=(k?-1:1)*(cos(phi*.08+.8)*8+sin(j+phi*.38)*4+sin(i*.88)*2+cos(i*2.5)*2)
     d+=(i===13?'M':'L')+(u+k*37+19+a).toFixed(1)+' '+i
    }path(d,k?'#f2c06e':'#72efde',1.25)
   }
  }
 }else if(kind==='plan'){
  for(let i=0;i<14;i++)path('M'+(i*40-70)+' 256l115 -256','#528895',1,'none',dash)
  ;['M-5 53L195 115 305 67 549 128','M63 275L97 177 352 199 452 -7','M-15 31L202 95 311 48 549 106'].forEach((d,i)=>{path(d,'#143f49',10);path(d,['#63e0ce','#ffbd70','#a0bfda'][i],4)})
  for(let i=0;i<6;i++)svg+='<circle cx="'+[97,195,305,352,202,311][i]+'" cy="'+[177,115,67,199,95,48][i]+'" r="5" fill="#08242c" stroke="white" stroke-width="2"/>'
 }else if(kind==='block'){
  for(let j=0;j<16;j++){
   let x=73+j*13
   for(let i=0;i<16;i++){
    let l=15-i,u=x+l*12,y=99+5*j-5*l+11*cos(j/3)+4*sin(l/2)
    const tone=183-134*exp(-((j-6)**2+(l-6-.18*j)**2)/34)
    if(!l||j===15)for(let k=5;k>=0;k--)path('M'+u+' '+(y+k*11)+'l13 5 12 -5v11l-12 5 -13 -5Z','#0a3446',.7,['#2b8187','#5fab8f','#e7ad5d','#539891','#245a69','#358993'][k])
    path('M'+u+' '+y+'l13 5 12 -5 -13 -5Z','#0d4247',.7,'hsl('+tone+',65%,56%)')
   }
  }
 }else if(kind==='gpr'){
  for(let j=0;j<68;j++)path(plot(0,540,x=>j*4+1.2*sin(x*1.4+j)+1.6*sin(x/33+j/4)),'#93cbd9',.5,'none','opacity=".35"')
  for(let [x,y] of [[90,68],[325,76],[412,122]])for(let i=0;i<7;i++)path(plot(x-178,x+178,u=>y+i*4+Math.sqrt((u-x)**2*.68+120)),i%2?'#092631':'#93e0d4',2.8)
  path('M90 39V76M325 47V84M412 93V130','#ffd187',2,'none',dash)
 }else{
  for(let j=-6;j<57;j++){
   let fault=286+j*1.8,yp=x=>j*5.6+21*sin(x/95+.011*j)+6*cos(x/47)+2*sin(x/13+j/9)+sin(x*.7+j)*.84
   const breaks=kind==='faults'
   const d=breaks?plot(0,fault,yp)+plot(fault+1,540,x=>yp(x)+46):plot(0,540,yp)
   let pick=[11,21,26].indexOf(j)
   path(d,pick<0?['#246170','#71aeb5','#123b49','#478887'][(j+8)&3]:['#ffbd63','#73f0c7','#ee9d85'][pick],pick<0?1.3:2.9)
  }
  if(kind==='faults')path('M285 0L374 256','#fe9277',2.4)
  else for(let x of [86,244,432]){path('M'+x+' 12v232','#f4ede0',1.3);path('M'+(x-6)+' 11h12l-6 11Z','white',1,'#fff')}
 }
 for(let j=0;j<540;j+=45)path('M'+j+' 0v256','#e6ffff20',.7)
 for(let j=0;j<256;j+=32)path('M0 '+j+'h540','#e6ffff20',.7)
 return svg+'</svg>'
}
function placeFigure(container,caption,art){
 const figure=document.createElement('div')
 figure.className='technical'
 figure.innerHTML='<div class="viz">'+sketch(art)+'<span>Illustration</span></div><div class="shotLabel"><span></span></div><small class="imageNote">Illustration only. Original project image not yet included.</small>'
 figure.querySelector('.shotLabel span').textContent=caption
 container.append(figure)
}
projects.forEach((project,i)=>{
 const tab=document.createElement('button')
 tab.innerHTML='<span>0'+(i+1)+'</span>'+project.name
 tab.setAttribute('aria-controls','case'+i)
 $('.tabs').append(tab)
 const body=document.createElement('div');body.id='case'+i;body.className='caseStudy'
 body.innerHTML='<div class="caseIntro"><div><span class="date">'+project.dates+'</span><h3>'+project.title+'</h3><div class="role">'+project.role+'</div><strong class="org">'+project.company+'</strong></div><div><p>'+project.text+'</p>'+toolRow(caseTools[i])+'</div></div><div class="imagePair"></div>'
 $('.projectBody').append(body)
 project.figs.forEach(([caption,art])=>placeFigure(body.lastElementChild,caption,art))
 tab.onclick=()=>{
  document.querySelectorAll('.tabs button').forEach((s,k)=>s.setAttribute('aria-pressed',k===i))
  document.querySelectorAll('.caseStudy').forEach((s,k)=>s.hidden=k!==i)
 }
})
$('.tabs button').click()
;[ ['#layer2 article:first-of-type',caseTools[0]],['#layer2 article:last-of-type',caseTools[1]],['#layer0 article:last-of-type',['Petrel','HampsonRussell','Techlog']] ].forEach(([target,names])=>$(target).insertAdjacentHTML('beforeend',toolRow(names)))
