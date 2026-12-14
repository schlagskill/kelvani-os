const $=s=>document.querySelector(s), windows=new Map(),storage=localStorage
paint($('#wall'))
let z=1,month=new Date(),note='Notiz.txt'
month.setDate(1)
function button(el,label,fn,html){
 const b=document.createElement('button');b.setAttribute('aria-label',label)
 if(html)b.innerHTML=html;else b.textContent=label
 b.onclick=fn;el.append(b);return b
}
const dock=names.slice(0,8).map((n,i)=>{
 if(i===6)$('nav').append(document.createElement('hr'))
 return button($('nav'),n,()=>launch(i),icon(i))
})
button($('#desktop'),'Dokumente',()=>launch(1),'<svg viewBox="0 0 64 58"><path fill="#2981e9" d="M3 47V12q0-5 5-5h17l7 6h24q5 0 5 5v29Z"/><rect x="6" y="16" width="52" height="28" rx="4" fill="white"/><defs><linearGradient id="folder" x2="0" y2="1"><stop stop-color="#88e3ff"/><stop offset="1" stop-color="#308efa"/></linearGradient></defs><rect x="2" y="19" width="60" height="33" rx="5" fill="url(#folder)"/></svg>Dokumente')
button($('#desktop'),'Willkommen',()=>launch(8),'<svg viewBox="0 0 64 58"><path fill="#fff" d="M14 3h26l12 12v39H14Z"/><path fill="#ccdafa" d="M40 3v12h12Z"/><path stroke="#b3c2dc" stroke-width="2" d="M21 23h24M21 29h24M21 35h24M21 41h15"/></svg>Willkommen')
function tick(){
 const d=new Date(),time=d.toLocaleTimeString('de',{hour:'2-digit',minute:'2-digit'})
 $('#clock strong').textContent=time
 $('#clock span').textContent=d.toLocaleDateString('de',{weekday:'long',month:'long',day:'numeric'})
 $('#now').textContent=d.toLocaleDateString('de',{weekday:'short',day:'numeric',month:'short'})+'　'+time
 document.querySelectorAll('#weekday').forEach(e=>e.textContent=d.toLocaleDateString('de',{weekday:'short'}).toUpperCase())
 document.querySelectorAll('#day').forEach(e=>e.textContent=d.getDate())

}
tick();setInterval(tick,1000)
function prefs(){
 $('#wall').style.filter=['none','hue-rotate(43deg) saturate(1.3)','hue-rotate(-48deg)','brightness(.53) saturate(1.4)'][storage.osTheme||0]
 $('#clock').hidden=storage.hideClock==='yes'
}
prefs()
function move(w,x,y){
 w.style.left=Math.max(0,Math.min(innerWidth-w.offsetWidth,x))+'px'
 w.style.top=Math.max(41,Math.min(innerHeight-100,y))+'px'
}
onresize=()=>windows.forEach(w=>{if(!w.hidden)move(w,w.offsetLeft,w.offsetTop)})
function launch(i){
 let w=windows.get(i)
 if(w){w.hidden=false;w.style.zIndex=++z;move(w,w.offsetLeft,w.offsetTop);if([1,2,3].includes(i))render(i,w.lastChild);w.querySelector('input,textarea')?.focus();return}
 w=document.createElement('section');windows.set(i,w);dock[i]?.classList.add('on')
 w.innerHTML='<div class="bar"><div class="controls"></div>'+names[i]+'</div><div class="content"></div>'
 $('main').append(w);w.style.zIndex=++z
 if(i===1)w.classList.add('finder')
 if(i===5)w.style.width='340px'
 if(i===3)w.style.width='430px'
 move(w,(innerWidth-w.offsetWidth)/2+18*(windows.size-1),(innerHeight-w.offsetHeight)/2-25+17*(windows.size-1))
 const bar=w.firstChild,ctrl=bar.firstChild
 w.onpointerdown=()=>w.style.zIndex=++z
 const close=()=>{windows.delete(i);w.remove();dock[i]?.classList.remove('on')}
 button(ctrl,'Schließen',close,'×')
 button(ctrl,'Minimieren',()=>{if(i===8)close();else w.hidden=true},'−')
 const maximize=()=>w.classList.toggle('full')
 button(ctrl,'Maximieren',maximize,'+')
 bar.ondblclick=e=>{if(e.target===bar)maximize()}
 bar.onpointerdown=e=>{
 if(e.target!==bar||w.classList.contains('full'))return
 const x=e.clientX-w.offsetLeft,y=e.clientY-w.offsetTop;bar.setPointerCapture(e.pointerId)
 bar.onpointermove=a=>move(w,a.clientX-x,a.clientY-y)
 bar.onlostpointercapture=()=>bar.onpointermove=null
 }
 render(i,w.lastChild)
}
function docs(){return Object.keys(storage).filter(k=>k.startsWith('pixelos:')).map(k=>k.slice(8))}
function download(url,name){const a=document.createElement('a');a.href=url;a.download=name;a.click()}
function render(i,c){
 c.replaceChildren()
 const el=(tag,text='',parent=c)=>{const a=document.createElement(tag);a.textContent=text;parent.append(a);return a}
 const row=()=>{const r=el('div');r.className='row';return r}
 if(i===0){
 const q=el('input');q.placeholder='Apps suchen …';q.focus()
 const list=el('div');list.className='apps'
 q.oninput=()=>{list.replaceChildren();names.forEach((n,j)=>{if(n.toLowerCase().includes(q.value.toLowerCase()))button(list,n,()=>{windows.get(0).querySelector('button').click();launch(j)},icon(j)+n)})}
 q.onkeydown=e=>{if(e.key==='Enter')list.firstChild?.click()};q.oninput();tick()
 }else if(i===1){
 explorer(c)
 }else if(i===2){
 const r=row();el('b',note,r);button(r,'＋ Neu',newNote);button(r,'Export',()=>download('data:text/plain;charset=utf-8,'+encodeURIComponent(t.value),note))
 const t=el('textarea');t.value=storage.getItem('pixelos:'+note)||'';t.placeholder='Schreib etwas …';t.focus()
 t.oninput=()=>{try{storage.setItem('pixelos:'+note,t.value);if(windows.has(1))render(1,windows.get(1).lastChild)}catch{alert('Speicher voll. Bitte exportieren.')}}
 }else if(i===3){
 const r=row(),step=n=>{month.setMonth(month.getMonth()+n);render(3,c)}
 button(r,'‹',()=>step(-1));el('b',month.toLocaleDateString('de',{month:'long',year:'numeric'}),r);button(r,'›',()=>step(1))
 const grid=el('div');grid.className='calendar'
 for(const day of ['Mo','Di','Mi','Do','Fr','Sa','So'])el('span',day,grid)
 for(let n=0;n<(month.getDay()+6)%7;n++)el('span','',grid)
 const d=new Date(month)
 while(d.getMonth()===month.getMonth()){const a=el('span',d.getDate(),grid);if(d.toDateString()===new Date().toDateString())a.className='today';d.setDate(d.getDate()+1)}
 button(c,'Heute',()=>{month=new Date();month.setDate(1);render(3,c)})
 }else if(i===4){
 const r=row(),color=el('input','',r);color.type='color';color.value='#356aff'
 const canvas=el('canvas');canvas.width=1250;canvas.height=600
 const g=canvas.getContext('2d');g.lineCap='round';g.lineWidth=7
 const clear=()=>{g.fillStyle='white';g.fillRect(0,0,1250,600)};clear()
 button(r,'Leeren',clear);button(r,'PNG speichern',()=>download(canvas.toDataURL(),'Zeichnung.png'))
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);g.beginPath();g.strokeStyle=color.value;g.moveTo(e.offsetX*1250/canvas.clientWidth,e.offsetY*600/canvas.clientHeight)}
 canvas.onpointermove=e=>{if(canvas.hasPointerCapture(e.pointerId)){g.lineTo(e.offsetX*1250/canvas.clientWidth,e.offsetY*600/canvas.clientHeight);g.stroke()}}
 }else if(i===5){
 const a=el('h2','0'),keys=el('div');keys.className='keys'
 let x,op,fresh=true
 for(const key of 'C±%÷789×456−123+0.⌫=')button(keys,key,()=>{
 if(a.textContent==='Fehler'){
  if(!/[0-9.C⌫]/.test(key))return
  x=op=undefined;fresh=true;a.textContent='0'
 }
 let v=Number(a.textContent)
 if(key==='C'){x=op=undefined;fresh=true;a.textContent='0'}
 else if(/[0-9.]/.test(key)){let s=fresh?'':a.textContent;if(key==='.'&&s.includes('.'))return;a.textContent=(s==='0'&&key!=='.'?'':s|| (key==='.'?'0':''))+key;fresh=false}
 else if(key==='⌫'){
  if(fresh&&op)return
  const rest=a.textContent.slice(0,-1)
  a.textContent=rest&&Number.isFinite(Number(rest))?rest:'0'
  fresh=false
 }
 else if(key==='±'||key==='%')a.textContent=key==='±'?-v:v/100
 else{if(op&&!fresh){v={'+':x+v,'−':x-v,'×':x*v,'÷':x/v}[op];a.textContent=Number.isFinite(v)?Number(v.toPrecision(12)):'Fehler'}
 x=v;op=key==='='?undefined:key;fresh=true}
 })
 }else if(i===6){
 c.classList.add('term');const log=el('pre','Kelvani OS • Lokales Terminal\nhelp für Befehle'),q=el('input');q.placeholder='›';q.focus()
 q.onkeydown=e=>{if(e.key!=='Enter')return;const cmd=q.value.trim();q.value=''
 const app=names.findIndex(n=>cmd.toLowerCase()==='open '+n.toLowerCase())
 if(cmd==='clear')log.textContent=''
 else if(app>=0)launch(app)
 else log.textContent+='\n› '+cmd+'\n'+({help:'ls · date · clear · open <App>\n'+names.join(' · '),ls:docs().join('\n')||'Keine Dokumente',date:new Date().toLocaleString('de')}[cmd]||'Unbekannter Befehl')
 c.scrollTop=c.scrollHeight}
 }else if(i===7){
 el('h2','Schreibtisch');el('p','Lichtstimmung')
 ;['Abendsee','Lavendel','Lagune','Nacht'].forEach((n,j)=>button(c,n,()=>{storage.osTheme=j;prefs()}))
 el('p','Anzeige');button(c,'Uhr ein- oder ausblenden',()=>{storage.hideClock=$('#clock').hidden?'no':'yes';prefs()})
 button(c,'Vollbild wechseln',()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen())
 }else{
 el('h2','Willkommen bei Kelvani OS')
 el('p','Öffne Apps im Dock. Ziehe Fenster an der Titelleiste oder doppelklicke darauf, um sie zu vergrößern. Über die Suche findest du alle Apps.')
 el('p','Notizen bleiben in diesem Browser gespeichert. Exportiere wichtige Texte und Zeichnungen, bevor du Browserdaten löschst oder das Zeichenfenster schließt.')
 el('p','Kelvani OS läuft als Desktop im Browser. Das Terminal kennt nur seine eingebauten Befehle.')
 button(c,'Apps entdecken',()=>launch(0))
 }
}
function newNote(name,text=''){
 if(typeof name!=='string')name=prompt('Dateiname','Idee.txt')?.trim()
 if(!name)return
 if(!/\.(md|txt)$/i.test(name))name+='.txt'
 if(docs().includes(name))return alert('Dieser Name ist bereits vergeben.')
 storage.setItem('pixelos:'+name,text);note=name;launch(2)
 if(windows.has(1))render(1,windows.get(1).lastChild)
}

const symbols={
 sun:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0',
 clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
 full:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
 folder:'M2 6q0-2 2-2h6l3 3h7q2 0 2 2v9q0 2-2 2H4q-2 0-2-2ZM2 10h20',
 star:'m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z',
 file:'M5 2h9l5 5v15H5ZM14 2v6h5M9 12h6m-6 4h6',
 grid:'M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z',
 list:'M4 5h16M4 12h16M4 19h16',
 upload:'M12 16V3m-5 5 5-5 5 5M3 15v6h18v-6',
 add:'M4 12h16M12 4v16',trash:'M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7',
 save:'M12 3v13m-5-5 5 5 5-5M3 15v6h18v-6'
}
function glyph(k){return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+symbols[k]+'"/></svg>'}
const center=$('#center')
center.innerHTML='<div class="tiles"></div><label>Helligkeit<div>'+glyph('sun')+'<input aria-label="Desktop-Helligkeit" type="range" min="35" max="100"></div></label><div class="scenes">Hintergrund<div></div></div>'
function syncPanel(){
 $('#center .tiles button').setAttribute('aria-pressed',!$('#clock').hidden)
 $('#center .tiles button:last-child').setAttribute('aria-pressed',!!document.fullscreenElement)
 document.querySelectorAll('.scenes button').forEach((b,j)=>b.setAttribute('aria-pressed',j===Number(storage.osTheme||0)))
}
button($('.tiles'),'Uhr',()=>{storage.hideClock=$('#clock').hidden?'no':'yes';prefs();syncPanel()},glyph('clock')+' Uhr')
button($('.tiles'),'Vollbild',async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{alert('Vollbild ist hier nicht verfügbar.')}},glyph('full')+' Vollbild')
;['Abendsee','Lavendel','Lagune','Nacht'].forEach((n,j)=>{
 const b=button($('.scenes div'),n,()=>{storage.osTheme=j;prefs();syncPanel()})
 b.title=n
})
center.ontoggle=syncPanel
document.addEventListener('fullscreenchange',syncPanel)
const light=$('#center input')
light.value=storage.osLight||100
light.oninput=()=>{storage.osLight=light.value;document.body.style.setProperty('--shade',1-light.value/100)}
light.oninput()
let category=0,searchText=''
function explorer(c){
 c.className='content explorer'
 c.innerHTML='<aside><small>Bibliothek</small></aside><div class="browser"><div class="tools"><input type="search" placeholder="Suchen" aria-label="Dateien suchen"></div><div class="items"></div><div class="summary"></div></div>'
 const side=c.querySelector('aside'),tools=c.querySelector('.tools'),items=c.querySelector('.items'),q=tools.firstChild
 const stars=new Set(JSON.parse(storage.osStars||'[]'))
 function draw(){
 items.replaceChildren()
 const all=docs().filter(n=>(!category||stars.has(n))&&n.toLowerCase().includes(searchText.toLowerCase())).sort((a,b)=>a.localeCompare(b,'de',{numeric:true}))
 items.classList.toggle('grid',storage.osView==='grid')
 c.querySelector('.summary').textContent=all.length+' '+(all.length===1?'Datei':'Dateien')+' · Lokal im Browser'
 if(!all.length){
 items.innerHTML='<div class="empty">'+glyph(category?'star':'folder')+'<b>'+(searchText?'Keine Treffer':category?'Noch keine Favoriten':'Noch keine Dokumente')+'</b><span>'+(searchText?'Probiere einen anderen Namen.':category?'Markiere Dateien mit dem Stern.':'Erstelle eine Notiz oder importiere eine Textdatei.')+'</span></div>'
 return
 }
 for(const n of all){
 const r=document.createElement('div');r.className='entry';items.append(r)
 const open=button(r,n,()=>{note=n;launch(2)},glyph('file')+'<span></span>')
 open.lastChild.textContent=n;open.title=n
 const actions=document.createElement('div');r.append(actions)
 function action(title,k,fn){const b=button(actions,title,fn,glyph(k));b.title=title;return b}
 action('Favorit','star',()=>{if(stars.has(n))stars.delete(n);else stars.add(n);storage.osStars=JSON.stringify([...stars]);draw()}).setAttribute('aria-pressed',stars.has(n))
 action('Exportieren','save',()=>download('data:text/plain;charset=utf-8,'+encodeURIComponent(storage.getItem('pixelos:'+n)),n))
 action('Löschen','trash',()=>{if(!confirm(n+' löschen?'))return
 storage.removeItem('pixelos:'+n);stars.delete(n);storage.osStars=JSON.stringify([...stars])
 if(n===note){note='Notiz.txt';windows.get(2)?.querySelector('button').click()}draw()})
 }
 }
 ;['Dokumente','Favoriten'].forEach((name,j)=>button(side,name,()=>{category=j;explorer(c)},glyph(j?'star':'folder')+name).setAttribute('aria-pressed',category===j))
 const picker=document.createElement('input');picker.type='file';picker.accept='.txt,.md';picker.hidden=true;c.append(picker)
 picker.onchange=async()=>{const f=picker.files[0];if(!f)return;if(f.size>500000||!/[.](txt|md)$/i.test(f.name))return alert('Bitte TXT oder MD bis 500 KB wählen.');newNote(f.name,await f.text())}
 button(side,'Neue Notiz',newNote,glyph('add')+'Neue Notiz')
 button(side,'Importieren',()=>picker.click(),glyph('upload')+'Importieren')
 q.value=searchText;q.oninput=()=>{searchText=q.value;draw()}
 for(const k of ['list','grid']){
 const b=button(tools,k==='list'?'Liste':'Raster',()=>{storage.osView=k;explorer(c)},glyph(k))
 b.setAttribute('aria-pressed',(storage.osView||'list')===k)
 }
 draw()
}
