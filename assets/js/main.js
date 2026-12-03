(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}function all(s){return [].slice.call(document.querySelectorAll(s));}
var SH={tote:['M60 226L70 90h160l10 136z','M110 90c0-50 80-50 80 0','firm'],top:['M80 226l10-110h120l10 110z','M120 116c0-40 60-40 60 0','firm'],hobo:['M60 226c-10-60 20-120 90-120s100 60 90 120z','M95 120c20-70 90-70 110 0','light'],cross:['M90 226l6-90h108l6 90z','M100 136L150 40 200 136','light'],clutch:['M70 226l6-60h148l6 60z','','none'],bucket:['M85 226l-5-120h140l-5 120z','M120 106c0-50 60-50 60 0','medium']};
var MT={smooth:['a soft cotton dust bag','Condition lightly before long storage.'],suede:['a cotton dust bag, never wrapped tightly','Brush the nap before storing; no creams.'],emboss:['a cotton dust bag','Dust the grain with a soft brush first.'],canvas:['a cotton dust bag','Wipe with a barely damp cloth and dry fully first.'],satin:['acid-free tissue, then a cotton dust bag','Keep it fully covered: fabric fades fastest.'],patent:['its own dust bag, away from other bags','Patent can transfer colour, so do not let it touch other bags.']};
var S='tote',M='smooth',D=0;function st(){var s=SH[S],m=MT[M],o=[];var stuff={firm:'Fill firmly with acid-free tissue so the sides stand straight',light:'Add a little scrunched tissue to stop deep creases',medium:'Fill the base and sides with tissue to keep the round shape',none:'Lay a single sheet of tissue inside to keep it smooth'}[s[2]];
 o.push('<li><b>Empty and wipe.</b> Clear every pocket and dust the outside with a soft cloth.</li>');o.push('<li><b>Support the shape.</b> '+stuff+'.</li>');
 if(S!=='clutch')o.push('<li><b>Straps and chains.</b> '+(S==='cross'?'Detach the strap and roll it loosely, or tuck it inside.':'Rest handles upright; wrap any chain in tissue.')+'</li>');
 o.push('<li><b>Cover it.</b> Slip it into '+m[0]+'.</li>');o.push('<li><b>Place it.</b> '+(S==='clutch'?'Lay it flat in a drawer or on a shelf, not under other things.':'Stand it upright on a shelf with a hand-width of space around it.')+'</li>');
 if(D>0)o.push('<li><b>Check in.</b> Every '+(D===2?'two to three months':'month')+', refresh the tissue and let the bag air for an hour.</li>');
 $('st-o').innerHTML=o.join('');$('st-x').textContent=m[1]+(D===2?' For a year or more, choose a cool, dark, ventilated cupboard and avoid lofts and basements.':D===0?' Bags in daily rotation still deserve a rest day between outings.':'');
 var col={smooth:'#5A1E24',suede:'#8C6A4F',emboss:'#3B3026',canvas:'#7A5A3A',satin:'#C9A96E',patent:'#141414'}[M];
 $('st-bag').innerHTML='<path d="'+s[0]+'" fill="'+col+'" stroke="#C9A96E" stroke-width="2"/>'+(s[1]?'<path d="'+s[1]+'" fill="none" stroke="'+col+'" stroke-width="9" stroke-linecap="round"/>':'')+'<rect x="138" y="'+(S==='clutch'?190:150)+'" width="24" height="14" rx="2" fill="#C9A96E"/>';
 $('st-n').textContent={firm:'firmly stuffed',light:'lightly stuffed',medium:'gently filled',none:'laid flat'}[s[2]];}
function seg(id,fn){all('#'+id+' button').forEach(function(b){b.addEventListener('click',function(){fn(b);all('#'+id+' button').forEach(function(x){x.classList.toggle('on',x===b);});st();});});}
if($('st-o')){seg('st-s',function(b){S=b.dataset.s;});seg('st-m',function(b){M=b.dataset.m;});seg('st-d',function(b){D=+b.dataset.d;});st();}
var ACT={corners:['Touch up small scuffs with a matching leather balm.',0],handle:['Clean handles gently with a leather cleaner, then condition.',0],edge:['Cracked edge paint needs re-edging by a leather specialist.',1],tarnish:['Buff hardware with a dry microfibre cloth; no metal polish.',0],stitch:['Loose stitching should be re-sewn by a professional before it spreads.',1],lining:['Spot clean the lining; a torn lining can be replaced by a specialist.',0],shape:['Restuff with acid-free tissue and rest the bag upright for a few weeks.',0],dry:['Condition with a suitable leather conditioner after testing on a hidden spot.',0]};
function wr(){var sc=0,o=[];all('#wr-f input').forEach(function(i){if(i.checked){sc+=+i.dataset.w;var a=ACT[i.dataset.k];o.push('<li class="'+(a[1]?'pro':'')+'">'+a[0]+'</li>');}});var g=sc===0?'A':sc<=3?'B':sc<=7?'C':'D';
 $('wr-g').textContent=g;$('wr-t').textContent={A:'Beautifully kept',B:'Light, honest wear',C:'Ready for some care',D:'Time for a specialist'}[g];$('wr-o').innerHTML=o.length?o.join(''):'<li>No signs of wear ticked. Keep up the storage routine.</li>';}
if($('wr-f')){all('#wr-f input').forEach(function(i){i.addEventListener('change',wr);});wr();}
})();
