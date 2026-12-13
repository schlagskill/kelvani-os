const names=['Apps','Dateien','Notizen','Kalender','Zeichnen','Rechner','Terminal','Einstellungen','Willkommen']
const colors=['#a685ff,#5940dc','#69d9ff,#0876f7','#ffdb52,#ffab10','#ff695e,#e93240','#ff9677,#fc3a85','#667589,#222d44','#39445a,#0b1021','#e6edf9,#79879d','#65dbff,#3a66ef']
const paths=[
[0,1,2,3].map(i=>'<rect x="'+(12+i%2*20)+'" y="'+(12+Math.floor(i/2)*20)+'" width="16" height="16" rx="4" opacity="'+(i===3?.65:1)+'"/>').join(''),
'<path fill="#156eda" d="M5 18q0-5 5-5h14l6 5h20q5 0 5 5v23H5Z"/><rect x="9" y="21" width="42" height="23" rx="4"/><rect x="4" y="25" width="52" height="24" rx="5" fill="#c6f2ff"/>',
'<path d="M0 16h60v44H0Z"/><path stroke="#b3c1d6" stroke-width="1.6" d="M10 26h40M10 35h40M10 44h30"/>',
'<path d="M0 17h60v43H0Z"/><text x="30" y="13" text-anchor="middle" font-size="11" font-weight="bold" id="weekday"></text><text x="30" y="51" text-anchor="middle" fill="#172337" font-size="36" id="day"></text>',
'<g transform="rotate(42 30 30)"><rect x="23" y="5" width="14" height="38" rx="3"/><path d="M23 42h14l-7 14Z" fill="#ffd7a3"/><path d="M27 50h6l-3 6Z" fill="#51244a"/><path stroke="#ff8683" stroke-width="3" d="M23 13h14"/></g>',
'<rect x="10" y="9" width="40" height="11" rx="3" fill="#c4e3f6"/>'+Array.from({length:6},(_,i)=>'<circle cx="'+(16+i%3*14)+'" cy="'+(31+Math.floor(i/3)*14)+'" r="5.5" fill="'+(i%3===2?'#ffad38':'white')+'"/>').join(''),
'<path fill="none" stroke="white" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" d="m13 18 12 11-12 11m17 1h16"/>',
'<g transform="translate(30 30)">'+Array.from({length:10},(_,i)=>'<rect transform="rotate('+36*i+')" x="-4" y="-24" width="8" height="12" rx="2"/>').join('')+'<circle r="19"/><circle r="12" fill="#637389"/><circle r="7" fill="#e3eaf3"/></g>',
'<path d="M12 12h12v15l14-15h12L34 30l16 18H36L24 35v13H12Z"/>']
function icon(i){return '<span class="icon" style="background:linear-gradient('+colors[i]+')"><svg viewBox="0 0 60 60" fill="white">'+paths[i]+'</svg></span>'}
