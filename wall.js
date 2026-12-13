function paint(c){
c.width=2000;c.height=1200
const g=c.getContext('2d')
let seed=172
const rand=()=> (seed=seed*16807%2147483647)/2147483647
function grad(y,h,colors){const a=g.createLinearGradient(0,y,0,h);colors.forEach((v,i)=>a.addColorStop(i/(colors.length-1),v));return a}
function poly(points,color){g.fillStyle=color;g.beginPath();for(const [x,y] of points)g.lineTo(x,y);g.closePath();g.fill()}
function ridge(p,rough=1){
 const a=[]
 function line(x,y,u,v){if(u-x<3){a.push([x,y]);return}
 const m=(x+u)/2,n=(y+v)/2+(rand()-.5)*Math.pow(u-x,.69)*rough
 line(x,y,m,n);line(m,n,u,v)}
 for(let i=1;i<p.length;i++)line(...p[i-1],...p[i])
 return [...a,p.at(-1)]
}
g.fillStyle=grad(0,840,['#204884','#478cc3','#9cbdd5','#ffba99','#ffda99']);g.fillRect(0,0,2000,1200)
const glow=g.createRadialGradient(640,674,40,640,674,620)
glow.addColorStop(0,'#ffecaa');glow.addColorStop(.42,'#ffae7788');glow.addColorStop(1,'#ff926200')
g.fillStyle=glow;g.fillRect(0,0,2000,1200)
for(let i=0;i<78;i++){
 const x=rand()*2350-270,y=210+rand()*480,w=rand()*345+22
 if(y<410&&x>360&&x<1320)continue
 g.globalAlpha=.12+rand()*.32
 poly([...ridge([[x,y],[x+w*.25,y-w*.028],[x+w*.45,y-w*.045],[x+w,y-4]],.5),[x+w*.31,y+4]],y<400?'#ffdee2':'#ffead2')
}
g.globalAlpha=1
g.fillStyle='#fff6ca';g.beginPath();g.arc(640,674,75,0,7);g.fill()
for(let i=0;i<5;i++){
 let x=350+rand()*215,y=410+rand()*115,r=6+rand()*10
 g.strokeStyle='#31405b';g.lineWidth=2.2;g.beginPath();g.moveTo(x-r,y-4);g.quadraticCurveTo(x-3,y-4,x,y+3);g.quadraticCurveTo(x+2,y-3,x+r,y-7);g.stroke()
}
function mountains(p,color,rough=1.5,base=860){const a=ridge(p,rough);poly([...a,[2000,base],[0,base]],color);return a}
mountains([[0,430],[345,570],[450,551],[738,733],[965,591],[1080,655],[1500,412],[2000,525]],grad(490,820,['#977daa','#edaca1']),2)
const peak=mountains([[0,700],[520,780],[896,700],[1190,535],[1280,508],[1430,353],[1465,372],[1510,345],[1700,513],[2000,620]],grad(350,830,['#485789','#8885ad','#edb1ae']),1.35)
for(const [x,y] of peak){
 if(y>500||x>1610)continue
 const n=(530-y)*rand()
 poly([[x,y],[x+5,y+1],[x-n*.65,y+n*.84],[x-n*.34,y+n*.33]],x<1432||x>1480&&x<1512?'#ffcfb3ab':'#c5bfdb73')
}
mountains([[0,490],[190,540],[610,755],[790,788],[1120,700],[1370,572],[1490,595],[1830,412],[2000,475]],grad(490,825,['#374e81','#a68caa']))
function pine(x,y,h,col){
 g.fillStyle=col;g.fillRect(x-h*.012,y-h,h*.024,h)
 for(let i=0;i<11;i++){let b=(i+1)/12,r=h*(.02+b*.147)*(.65+rand()*.5),v=y-h+b*h*.9
 poly([[x,v-h*.19],[x+r,v],[x+r*.5,v-r*.09],[x+r*.8,v+r*.22],[x,v],[x-r,v+r*.25],[x-r*.74,v],[x-r*1.1,v+r*.1]],col)}
}
function forest(p,c,h,base=846){const a=mountains(p,c,.62,base);for(const [x,y] of a)if(y<base-4)pine(x,y+3,h*(.18+rand()*.86),c)}
forest([[0,480],[306,631],[544,747],[860,811],[1140,762],[1660,645],[2000,470]],'#455784',22)
forest([[0,585],[261,664],[495,773],[776,837],[1060,806],[1430,760],[1870,565],[2000,540]],'#243f69',38)
forest([[0,698],[340,760],[620,844],[1150,843],[1560,779],[2000,623]],'#122e53',52)
g.fillStyle=grad(845,1200,['#f5ac9a','#9d8caf','#315a91','#17355e']);g.fillRect(0,845,2000,355)
for(let y=845;y<1200;y++){
 const d=y-845
 g.globalAlpha=.65;g.drawImage(c,0,844-d,2000,1,(rand()-.5)*(10+d*.21),y,2000,1)
 g.globalAlpha=.4+rand()*.5
 g.fillStyle='#ffdfa1';g.fillRect(640+(rand()-.55)*(110+d*.6),y,rand()*65,1.4)
 for(let j=0;j<7;j++){g.fillStyle='#ffc8b448';g.fillRect(rand()*2000,y,rand()*85,1)}
}
g.globalAlpha=1
mountains([[0,810],[330,957],[800,1200],[1150,1200],[1640,1010],[2000,811]],'#081e3b',1,1200)
for(let x=0;x<550;x+=7)for(const u of [x,2000-x])pine(u,847+x*.52,(540-x)*(.12+rand()*.61),'#081e3b')
for(let x=0;x<300;x+=23)pine(x,965,(350-x)*(.5+rand()*.85),'#05172e')
const data=g.getImageData(0,0,2000,1200)
for(let i=0;i<data.data.length;i+=4){const d=rand()*8-4;for(let j=0;j<3;j++)data.data[i+j]+=d}
g.putImageData(data,0,0)
}
