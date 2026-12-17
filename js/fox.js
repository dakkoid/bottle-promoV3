// Руди. Локальные координаты суставов позволяют менять жесты и мимику независимо.
export function fox(el,portrait=false){
 el.innerHTML=`<svg viewBox="${portrait?'30 0 181 174':'0 0 240 286'}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Лисёнок Руди в походной куртке">
 <defs>
 <linearGradient id="fur" x2=".25" y2="1"><stop stop-color="#ffbe55"/><stop offset=".58" stop-color="#f58024"/><stop offset="1" stop-color="#cc4715"/></linearGradient>
 <linearGradient id="coat" x2=".8" y2="1"><stop stop-color="#53d6cc"/><stop offset="1" stop-color="#086270"/></linearGradient>
 <linearGradient id="lens" x2=".3" y2="1"><stop stop-color="#a8f9ff"/><stop offset=".48" stop-color="#369cb8"/><stop offset=".49" stop-color="#144359"/><stop offset="1" stop-color="#071d32"/></linearGradient>
 </defs>
 <ellipse cx="122" cy="270" rx="82" ry="8" fill="#031a21" opacity=".26"/>
 <g stroke-width="3.5" stroke="#39232a" stroke-linejoin="round" stroke-linecap="round">
 <g class="tail"><path fill="url(#fur)" d="M96 247Q29 265 17 200L11 204Q3 171 28 141Q75 156 70 203Q63 228 96 223Z"/><path fill="#fff1cf" d="M13 198Q6 172 28 141Q57 151 65 177L50 171L53 184L32 177Z"/></g>
 <path fill="#293343" d="M87 215H154L159 256H129L121 233L113 256H81Z"/>
 ${[0,1].map(i=>`<g transform="${i?'translate(240) scale(-1 1)':''}"><path d="M114 247L116 268H67Q59 251 86 245Z" fill="#623d32"/><path d="M68 263H115V270H68Z" fill="#1c2330"/><path d="M83 250l7 5m2-7 7 5" stroke="#ffc25f"/></g>`).join('')}
 <g class="torso">
 <rect x="65" y="143" width="107" height="77" rx="19" fill="#a54724"/>
 <path d="M82 155Q69 167 58 204Q61 221 79 213L104 178" fill="url(#coat)"/><ellipse cx="65" cy="212" rx="12" ry="14" fill="#613829"/>
 <path d="M92 142Q74 174 79 227Q118 237 161 227Q167 176 147 142Z" fill="url(#coat)"/>
 <path d="M120 158V229M85 218L96 210M155 218L144 210" fill="none" stroke="#163840"/><path d="M93 158Q86 167 91 195M147 158Q154 167 150 195" fill="none" stroke="#173443" stroke-width="10"/>
 <rect x="83" y="184" width="15" height="9" rx="2" fill="#e6b365"/><rect x="143" y="184" width="15" height="9" rx="2" fill="#e6b365"/>
 <path d="M81 140L157 141L165 159Q140 179 118 178Q81 171 75 159Z" fill="#fc6521"/>
 <path d="M98 171L84 199L102 195L117 176Z" fill="#ff9128"/>
 <g class="arm"><path d="M154 163Q168 163 183 185L164 204Q144 190 146 175" fill="url(#coat)"/>
 <path d="M164 201L183 182Q198 178 196 195Q190 209 178 211Q169 211 164 201Z" fill="#633727"/><path d="M186 189Q190 178 181 178Q175 180 177 189" fill="#633727"/></g>
 <g class="head">
 ${[0,1].map(i=>`<g transform="${i?'translate(240) scale(-1 1)':''}"><path fill="url(#fur)" d="M48 89Q24 32 41 8Q67 11 96 52Z"/><path fill="#6c3027" d="M54 73Q40 45 46 24Q66 34 78 56Z"/><path fill="#ffaf89" stroke="none" d="M56 68L51 43L61 52L62 44L75 57Z"/></g>`).join('')}
 <path fill="url(#fur)" d="M120 36Q58 34 46 89L30 106L44 108L26 123Q58 158 120 159Q182 158 214 123L196 108L210 106L194 89Q182 34 120 36Z"/>
 <path fill="#fff3d9" stroke="none" d="M36 124Q60 113 92 119L120 130L148 119Q180 113 204 124Q179 155 120 157Q61 154 36 124Z"/>
 <g fill="#25404b"><path d="M44 65Q119 23 196 65L197 78Q120 48 43 78Z"/>
 <path d="M61 43Q76 30 119 36Q169 30 179 43L172 69Q163 80 135 73L120 63L105 73Q75 81 68 69Z" fill="url(#lens)" stroke="#392e32" stroke-width="7"/>
 <path d="M78 60L94 41M87 67L108 42M142 64L161 41" stroke="#bdfcff" stroke-width="5" opacity=".65"/></g>
 ${[0,1].map(i=>`<g transform="${i?'translate(240) scale(-1 1)':''}"><path d="M67 90Q75 82 89 85" fill="none" stroke-width="5"/><g class="eyes"><ellipse cx="84" cy="107" rx="13" ry="17" fill="#241923"/><path fill="#a15724" stroke="none" d="M75 113Q84 118 93 113Q84 129 75 113"/><circle cx="80" cy="101" r="5.5" fill="white" stroke="none"/><circle cx="90" cy="110" r="2.2" fill="#fff" stroke="none"/></g><ellipse cx="61" cy="125" rx="10" ry="4.5" fill="#ff9474" stroke="none"/></g>`).join('')}
 <path d="M109 136Q120 136 131 136Q120 136 109 136Z" fill="#672535" class="mouth"/>
 <path d="M103 134Q111 142 120 133Q129 142 137 134" fill="none"/>
 <path fill="#281a21" d="M108 122Q120 117 132 122Q131 131 120 133Q109 130 108 122Z"/><path d="M114 124h5" stroke="#eee" stroke-width="2"/>
 </g></g></g></svg>`;
 const node=n=>el.querySelector('.'+n),eyes=el.querySelectorAll('.eyes');
 return (t,v=0,wave=false)=>{
 const sin=Math.sin,blink=Math.min(1,Math.abs((t+.6)%3.1-1.6)*12);
 const turn=(n,x,y,d)=>node(n).setAttribute('transform',`rotate(${d} ${x} ${y})`);
 turn('head',120,145,3*sin(t*2)+v*4);
 turn('tail',87,240,6*sin(t*3));
 turn('arm',155,173,wave?-64+17*sin(t*8):-7+22*sin(t*3)-v*27);
 node('torso').setAttribute('transform','translate(0 '+(2*sin(3*t))+')');
 eyes.forEach(e=>e.setAttribute('transform',`translate(0 107) scale(1 ${blink*.95+.05}) translate(0 -107)`));
 // The muzzle and nose share the same local centre. Only the lower jaw moves.
 const open=Math.min(1,Math.max(0,v));
 const mouth=node('mouth'), half=11-3*open;
 mouth.setAttribute('visibility',open<.045?'hidden':'visible');
 mouth.setAttribute('d',`M${120-half} 136 Q120 132 ${120+half} 136 Q120 ${137+22*open} ${120-half} 136Z`);
 };
}
