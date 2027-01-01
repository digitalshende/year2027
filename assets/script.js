const $=i=>document.getElementById(i),R=document.documentElement;
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},set=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
R.classList.add('js');R.dataset.theme=get('theme')||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');
$('theme').onclick=()=>{R.dataset.theme=R.dataset.theme==='dark'?'light':'dark';set('theme',R.dataset.theme)};
$('menu').onclick=()=>$('menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'));
if($('count')){const n=Math.ceil((new Date(2027,7,2)-new Date())/864e5);$('count').textContent=n>0?n+' days until the 2 August eclipse':'The 2 August 2027 eclipse has passed'}
if($('add')){let a=[];try{a=JSON.parse(get('goals'))||[]}catch(e){}
const draw=()=>{$('list').replaceChildren(...a.map((g,i)=>{const l=document.createElement('li'),b=document.createElement('button');l.textContent=g+' ';b.textContent='Remove';b.onclick=()=>{a.splice(i,1);draw()};l.append(b);return l}));$('empty').hidden=a.length>0;set('goals',JSON.stringify(a))};
$('add').onclick=()=>{const v=$('g').value.trim();if(v){a.push(v);$('g').value='';draw()}};$('g').onkeydown=e=>{if(e.key==='Enter')$('add').click()};draw()}
if($('cf'))$('cf').onsubmit=e=>{e.preventDefault();location.href='mailto:hello@example.com?subject=2027%20Guide&body='+encodeURIComponent($('m').value)};