import {fox} from './fox.js?v=3';
const $=s=>document.querySelector(s),all=s=>document.querySelectorAll(s);
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
const menu=$('.menu'),nav=$('nav'),guide=$('.guide'),dialog=$('#dialog'),movie=$('video');
function showMenu(on){nav.classList.toggle('open',on);menu.setAttribute('aria-expanded',on)}
menu.onclick=()=>{hide();showMenu(!nav.classList.contains('open'))};
document.addEventListener('click',e=>{if(!menu.contains(e.target))showMenu(false)});
const portrait=fox($('#portrait'),true),actor=fox($('#actor'));
const voice=new Audio();
let tips,mode=0,cue=0;
fetch('media/tips.json').then(r=>r.json()).then(t=>tips=t);
const pause=$('#pause');
function hide(){dialog.hidden=true;voice.pause();guide.setAttribute('aria-expanded','false')}
function speak(id){
 if(id>0&&id<5&&innerWidth<820)document.querySelector('.bottom').scrollIntoView({block:'end',behavior:'instant'});
 showMenu(false);movie?.pause();cue=id;guide.setAttribute('aria-expanded','true');
 dialog.hidden=false;
 dialog.classList.toggle('context',id>0&&id<5);
 $('#speech').textContent=tips?.[id][0]||'Руди готовится…';
 voice.src='media/tip'+id+'.mp3';
 voice.play().catch(()=>pause.textContent='Послушать');
}
function animate(now){
 const time=now/1000;
 if(!reduced&&window.scrollY<150)portrait(time);
 if(!dialog.hidden){
  const tip=tips?.[cue];
  if(tip&&$('#speech').textContent!==tip[0])$('#speech').textContent=tip[0];
  actor(reduced?0:time,voice.paused?0:tip?.[1][Math.floor(voice.currentTime*30)]||0,!reduced&&!voice.paused&&voice.currentTime<1.2);
 }
 requestAnimationFrame(animate);
}
portrait(0);requestAnimationFrame(animate);
pause.onclick=()=>voice.paused?voice.play():voice.pause();
voice.onpause=()=>pause.textContent=voice.ended?'Повторить':'Продолжить';
voice.onended=()=>{pause.textContent='Повторить';if(dialog.classList.contains('context'))setTimeout(()=>{if(voice.ended)hide()},1500)};
voice.onplay=()=>pause.textContent='Пауза';
guide.onclick=()=>dialog.hidden?speak($('.p2')?5:0):hide();
$('#close').onclick=hide;
document.addEventListener('keydown',e=>{if(e.key==='Escape'){hide();showMenu(false)}});
document.addEventListener('visibilitychange',()=>{if(document.hidden){voice.pause();movie?.pause()}});
if(movie){
 const play=$('#watch');
 const watch=()=>{hide();movie.scrollIntoView({block:'center'});movie.play().catch(()=>{})};
 play.onclick=()=>movie.paused?watch():movie.pause();
 $('.play').onclick=e=>{e.preventDefault();watch()};
 movie.onplay=()=>{hide();play.lastChild.textContent=' Пауза'};
 movie.onpause=()=>play.lastChild.textContent=movie.ended?' Ещё раз':' Смотреть ролик';
 let seen=false;
 new IntersectionObserver(([e])=>{if(seen&&!e.isIntersecting)movie.pause();seen=e.isIntersecting}).observe(movie);
}
const host=$('#host');
if(host){
 const value=$('#value'),status=$('#status'),temp=$('#temp'),lid=$('#lid'),angle=$('#angle');
 const desc=['Выберите температуру воды. Следите за цифрами на дисплее и световым кольцом.','Сдвиньте ползунок вправо. Когда вода нагреется, кольцо станет янтарным.','Сетка под крышкой задерживает мелкие частицы. Используйте питьевую воду из проверенного источника.','Поверните бутылку к свету. Чем точнее панель направлена на солнце, тем быстрее растёт заряд.'];
 let api,real=22,target=8,charge=50,opened=false,yaw=0;
 function write(el,t){if(el.textContent!==t)el.textContent=t}
 function tick(dt){
  if(mode<2){
   real+=Math.sign(target-real)*Math.min(Math.abs(target-real),dt*10);
   write(value,Math.round(real)+' °C');
   write(status,(Math.abs(real-target)<.1?'Готово · ':'Цель · ')+target+' °C');
  }else if(mode===3){
   if(api){
    const {x,y,z,w}=api.bottle.quaternion;
    yaw=Math.atan2(2*(x*z+w*y),1-2*(x*x+y*y));
   }
   const light=Math.max(0,Math.cos(yaw+.9))**6;
   charge=Math.min(100,charge+light*dt*15);
   write(value,Math.floor(charge)+' %');
   write(status,charge>=100?'Полный заряд':'Освещённость · '+Math.round(light*100)+' %');
   if(document.activeElement!==angle||host.classList.contains("touched"))angle.value=Math.round(Math.atan2(Math.sin(yaw),Math.cos(yaw))*180/Math.PI);
  }
  if(api)Object.assign(api,{temp:real,charge,open:opened});
 }
 function setAngle(v){yaw=v;if(api){api.bottle.userData.solar=mode===3;api.face(v)}}
 angle.oninput=()=>{host.classList.remove("touched");setAngle(+angle.value*Math.PI/180)};
 function filter(){
  write(value,opened?'Фильтр':'Крышка');
  write(status,opened?'Картридж открыт':'Закрыта');
  write(lid,opened?'Собрать бутылку':'Снять крышку');
  lid.setAttribute('aria-pressed',opened);
 }
 lid.onclick=()=>{opened=!opened;setAngle(-.17);filter()};
 function select(i){
  mode=i;opened=false;
  all('[data-mode]').forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
  $('#desc').textContent=desc[i];$('#range').hidden=i>1;lid.hidden=i!==2;$('#sun').hidden=i!==3;
  $('.viewer').style.setProperty('--aura',['#276578','#925331','#446965','#856429'][i]);
  if(i<2){
   temp.min=i?26:4;temp.max=i?55:19;
   target=i?45:8;temp.value=target;
   $('#range span').textContent=temp.min+' °C';$('#range span:last-child').textContent=temp.max+' °C';
  }
  if(i===2)filter();
  if(i===3&&charge>=100)charge=50;
  setAngle(i===3 ? .37 : 0);angle.value=21;tick(0);
 }
 temp.oninput=()=>{target=+temp.value;tick(0)};
 $('#reset').onclick=()=>{charge=50;real=22;select(mode)};
 all('[data-mode]').forEach((b,i)=>b.onclick=()=>{hide();select(i)});
 all('[data-go]').forEach((b,i)=>b.onclick=()=>{hide();select(i)});
 $('.tip').onclick=()=>speak(mode+1);
 select(0);
 let active=false;
 function fallback(){
  host.classList.add('no-webgl');
  $('#turn').textContent='Упрощённый режим без 3D';
  let prev=performance.now();function advance(t){if(active)tick(Math.min(.1,(t-prev)/1000));prev=t;requestAnimationFrame(advance)}requestAnimationFrame(advance);
 }
 const io=new IntersectionObserver(([e])=>{active=e.isIntersecting; if(!active||api||host.dataset.started)return;
  host.dataset.started='1';
  import('./bottle3d.js').then(m=>m.mountBottle(host)).then(v=>{
   if(!v)return fallback();
   api=v;setAngle(yaw);api.tick=tick;
  }).catch(e=>{console.error(e);fallback()});
 });
 io.observe(host);
}
