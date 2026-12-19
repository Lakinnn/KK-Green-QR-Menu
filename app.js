(function(){
var M=window.MENU,C=M.cafe,D=document,pg=D.body.dataset.page,
$=function(s){return D.querySelector(s)},
rd=function(k){try{return localStorage.getItem(k)}catch(e){return null}},
wr=function(k,v){try{localStorage.setItem(k,v)}catch(e){}},
L=rd('menu-lang')||'am';
try{sessionStorage.setItem('seen',1)}catch(e){}
var T={menu:['Menu','ሜኑ'],feedback:['Feedback','አስተያየት'],about:['About','ስለ እኛ'],call:['Call','ደውል'],all:['All','ሁሉም'],best:['Best sellers','ምርጦች'],bf:['Breakfast','ቁርስ'],order:['Order with your waiter','ለማዘዝ አስተናጋጁን ይጠይቁ'],fbt:['Tell us how we did','እንዴት እንደነበርን ይንገሩን'],name:['Your name','ስምዎ'],email:['Email (optional)','ኢሜይል (አማራጭ)'],cmt:['Any comments?','ተጨማሪ አስተያየት?'],send:['Send feedback','አስተያየት ላክ'],ok:['Thank you!','አመሰግናለሁ!'],ok2:['Your feedback helps us serve you better.','አስተያየትዎ በተሻለ እንድናገለግል ይረዳናል።'],err:['Could not send. Please try again.','መላክ አልተቻለም። እንደገና ይሞክሩ።'],hrs:['Opening hours','የስራ ሰዓት'],find:['Find us','ቦታችን'],maps:['Open in Maps','በካርታ ክፈት'],theme:['Theme','ገጽታ'],light:['Light','ብርሃን'],dark:['Dark','ጨለማ'],auto:['Auto','ራስ-ሰር'],lang:['Language','ቋንቋ'],tt:['Follow us on TikTok','በቲክቶክ ይከተሉን'],made:['Made by','የሰራው'],devl:['Student developer at AASTU','Student developer At AASTU'],go:['Pages','ገጾች']};
var Q=[['exp',['How was your experience?','ልምድዎ እንዴት ነበር?'],[['Great','በጣም ጥሩ'],['Good','ጥሩ'],['Okay','መካከለኛ'],['Poor','ደካማ']]],
['food',['How was our food?','ምግባችን እንዴት ነበር?'],[['Delicious','ደስ የሚል'],['Good','ጥሩ'],['Average','መካከለኛ'],['Bad','መጥፎ']]],
['service',['How was our service?','አገልግሎታችን እንዴት ነበር?'],[['Excellent','እጅግ ጥሩ'],['Good','ጥሩ'],['Average','መካከለኛ'],['Poor','ደካማ']]],
['again',['Would you visit us again?','ደግመው ይመጣሉ?'],[['Definitely','በእርግጥ'],['Maybe','ምናልባት'],['No','አይ']]],
['rate',['How would you rate us?','ደረጃ ይስጡን'],[['1','1 ★'],['2','2 ★'],['3','3 ★'],['4','4 ★'],['5','5 ★']]]];
function x(a){return a[L=='am'?1:0]}
function t(k){return x(T[k])}
function theme(){var p=rd('menu-theme')||'auto';D.documentElement.dataset.theme=p=='auto'?(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'):p;
 D.querySelectorAll('[data-th]').forEach(function(b){b.classList.toggle('on',b.dataset.th==p)})}
function chrome(){
 $('#bar').innerHTML='<a class="brand" href="index.html">'+C.name+'</a><div class="acts"><button class="chip" id="lg" type="button">'+(L=='am'?'EN':'አማ')+'</button><button class="chip" id="th" type="button" aria-label="Theme">◐</button></div>';
 $('#tabs').innerHTML=[['menu','index'],['feedback','feedback'],['about','about']].map(function(p){return '<a href="'+p[1]+'.html"'+(pg==p[0]?' class="on"':'')+'>'+t(p[0])+'</a>'}).join('');
 $('#foot').innerHTML='<p>'+t('order')+' · '+(L=='am'?'ዋጋ በብር':'Prices in Birr')+'</p><p class="dev">'+t('made')+' <a href="https://t.me/TheHijabiCoder" target="_blank" rel="noopener">@TheHijabiCoder</a></p>';
 $('#lg').onclick=function(){L=L=='am'?'en':'am';wr('menu-lang',L);swap()};
 $('#th').onclick=function(){wr('menu-theme',D.documentElement.dataset.theme=='dark'?'light':'dark');theme()};
}
function menuP(){
 var all=[].concat.apply([],M.sections.map(function(s){return s.items})),o=L=='am'?'en':'am',
 V=[{id:'best',title:{en:T.best[0],am:T.best[1]},items:all.filter(function(i){return i.best})},{id:'breakfast',title:{en:T.bf[0],am:T.bf[1]},items:all.filter(function(i){return i.bf})}].concat(M.sections);
 $('#main').innerHTML='<section class="hero" id="all"><h1>'+C.name+'</h1><p>የምግብ ዝርዝር · Menu</p><a class="chip" href="tel:'+C.phone+'">'+t('call')+' '+C.phoneText+'</a></section>'+
 '<nav class="cats" id="cats"><a class="chip on" href="#all" data-id="all">'+t('all')+'</a>'+V.map(function(s){return '<a class="chip" href="#'+s.id+'" data-id="'+s.id+'">'+s.title[L]+'</a>'}).join('')+'</nav>'+
 V.map(function(s){return '<section class="sec" id="'+s.id+'"><h2>'+s.title[L]+'<small>'+s.title[o]+'</small></h2><div class="items">'+s.items.map(function(i){return '<article class="card"><div class="ph"><img src="images/'+i.id+'.jpg" alt="" loading="lazy" width="480" height="360"></div><div class="info"><h3>'+i[L]+'</h3><small>'+i[o]+'</small><p>'+i.ing+'</p></div><div class="price"><b>'+i.price+'</b> <i>Birr</i></div></article>'}).join('')+'</div></section>'}).join('');
 var cats=$('#cats');
 if(window.spy)window.spy.disconnect();
 window.spy=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;
  cats.querySelectorAll('a').forEach(function(a){var on=a.dataset.id==e.target.id;a.classList.toggle('on',on);
   if(on)cats.scrollTo({left:a.offsetLeft-cats.clientWidth/2+a.offsetWidth/2,behavior:'smooth'})})})},{rootMargin:'-30% 0px -60% 0px'});
 D.querySelectorAll('main section').forEach(function(s){window.spy.observe(s)});
}
function fbP(){
 var h='<form id="fb" class="fb"><h2>'+t('fbt')+'</h2><div class="row"><input name="name" placeholder="'+t('name')+'" autocomplete="name"><input name="email" type="email" placeholder="'+t('email')+'" autocomplete="email"></div>';
 Q.forEach(function(q){h+='<fieldset><legend>'+x(q[1])+'</legend><div class="opts">'+q[2].map(function(a){return '<label><input type="radio" name="'+q[0]+'" value="'+a[0]+'" required><span>'+x(a)+'</span></label>'}).join('')+'</div></fieldset>'});
 h+='<textarea name="comments" rows="4" placeholder="'+t('cmt')+'"></textarea><p class="err" id="err" role="alert" hidden>'+t('err')+'</p><button class="send" type="submit">'+t('send')+'</button></form>';
 $('#main').innerHTML=h;
 $('#fb').onsubmit=function(e){e.preventDefault();var f=this,d={},b=$('.send'),er=$('#err');
  new FormData(f).forEach(function(v,k){d[k]=v});d.cafe=C.name;d.sentAt=new Date().toISOString();b.disabled=true;er.hidden=true;
  function done(){$('#main').innerHTML='<div class="thanks"><h2>'+t('ok')+'</h2><p>'+t('ok2')+'</p><a class="chip on" href="index.html">'+t('menu')+'</a></div>'}
  if(M.feedbackEndpoint){fetch(M.feedbackEndpoint,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(d)})
   .then(function(r){if(!r.ok)throw 0;done()}).catch(function(){er.hidden=false;b.disabled=false})}
  else{var a=[];try{a=JSON.parse(rd('menu-feedback')||'[]')}catch(e){}a.push(d);wr('menu-feedback',JSON.stringify(a));done()}};
}
function abP(){
var mapLocation = C.mapQuery || 'KK Green Lounge, Addis Ababa Science and Technology University, Addis Ababa, Ethiopia';
var q = encodeURIComponent(mapLocation);
$('#main').innerHTML='<div class="about"><div class="cafeimg"><img src="images/cafe.jpg" alt="'+C.name+'"></div><h2>'+C.name+'</h2><p class="motto">'+x(C.motto)+'</p>'+
'<div class="box"><h3>'+t('theme')+'</h3><div class="opts2">'+['light','dark','auto'].map(function(k){return '<button class="chip" type="button" data-th="'+k+'">'+t(k)+'</button>'}).join('')+'</div>'+
'<h3>'+t('lang')+'</h3><div class="opts2">'+['am','en'].map(function(k){return '<button class="chip'+(L==k?' on':'')+'" type="button" data-lg="'+k+'">'+(k=='am'?'አማርኛ':'English')+'</button>'}).join('')+'</div></div>'+
'<div class="box"><h3>'+t('hrs')+'</h3><ul>'+C.hours.map(function(h){return '<li><span>'+x(h)+'</span><b>'+h[2]+'</b></li>'}).join('')+'</ul>'+
'<h3>'+t('find')+'</h3><iframe loading="lazy" title="Map" style="width:100%;height:260px;border:0;border-radius:12px;margin-bottom:8px;" src="https://maps.google.com/maps?q='+q+'&output=embed"></iframe><a class="chip on" target="_blank" rel="noopener noreferrer" href="https://www.google.com/maps/search/?api=1&query='+q+'">'+t('maps')+'</a></div>'+
'<div class="box"><div class="opts2"><a class="chip on" target="_blank" rel="noopener noreferrer" href="'+C.tiktok+'">'+t('tt')+'</a><a class="chip" href="index.html">'+t('menu')+'</a><a class="chip" href="feedback.html">'+t('feedback')+'</a></div></div>'+
'<div class="box dev"><h3>'+t('made')+'</h3><p>'+t('devl')+'</p><p><a href="https://t.me/TheHijabiCoder" target="_blank" rel="noopener noreferrer">@TheHijabiCoder</a></p></div></div>';
D.querySelectorAll('[data-th]').forEach(function(b){b.onclick=function(){wr('menu-theme',b.dataset.th);theme()}});
D.querySelectorAll('[data-lg]').forEach(function(b){b.onclick=function(){L=b.dataset.lg;wr('menu-lang',L);swap()}});
}
function build(){D.documentElement.lang=L;chrome();({menu:menuP,feedback:fbP,about:abP})[pg]();theme()}
function swap(){var m=$('#main');m.classList.add('swap');setTimeout(function(){build();m.classList.remove('swap')},180)}
var sp=$('#splash');if(sp)sp.innerHTML='<div><h1>'+C.name+'</h1><p>የምግብ ዝርዝር · Menu</p></div>';
build();
})();