/* 意大利语考前工作台 app.js — 纯静态，无依赖 */
(function(){
'use strict';
var G=window.GRAMMAR||[], UN=window.UNITS_DATA||[], VO=window.VOCAB_DATA||[], CH=window.CHEAT||[];
var KEY='iew-v1';
var st=load();
function load(){var s;try{s=JSON.parse(localStorage.getItem(KEY)||'{}');}catch(e){s={};} s.ans=s.ans||{};s.wrong=s.wrong||{};s.hl=s.hl||{};return s;}
function save(){try{localStorage.setItem(KEY,JSON.stringify(st));}catch(e){}}
var $=function(s,r){return (r||document).querySelector(s)}, $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]});}
var main=$('#main');
var QI={}; var ALLQ=[];
G.forEach(function(t){t.questions.forEach(function(q){q.topic=t.id;QI[q.id]=q;ALLQ.push(q);});});
var TOPIC={}; G.forEach(function(t){TOPIC[t.id]=t;});
var UNIT={}; UN.forEach(function(u){UNIT[u.id]=u;});
function nk(s){return s.toLowerCase().replace(/[’‘]/g,"'").replace(/\s+/g,' ').replace(/[?!.]+$/,'').trim();}
var VMAP={};
VO.forEach(function(v){var k=nk(v[0]);if(!VMAP[k])VMAP[k]={it:v[0],zh:v[1],units:v[2].slice()};else{v[2].forEach(function(u){if(VMAP[k].units.indexOf(u)<0)VMAP[k].units.push(u);});}});
var LEM=[['i','o'],['i','e'],['e','a'],['a','o'],['e','o'],['he','a'],['chi','co'],['ghi','go'],['che','co'],['ghe','ga']];
function lookup(w){var k=nk(w);if(VMAP[k])return VMAP[k];for(var i=0;i<LEM.length;i++){var a=LEM[i][0],b=LEM[i][1];if(k.length>3&&k.slice(-a.length)===a){var c=k.slice(0,-a.length)+b;if(VMAP[c])return VMAP[c];}}return null;}
var WRE=/[A-Za-zÀ-ÖØ-öø-ÿ]+/g;
function tagIt(text,unit){
  var toks=[],m;WRE.lastIndex=0;
  while((m=WRE.exec(text))){toks.push({s:m.index,e:m.index+m[0].length,w:m[0]});}
  var out='',pos=0,i=0;
  while(i<toks.length){
    var hit=null,hj=i;
    for(var j=Math.min(toks.length-1,i+5);j>=i;j--){
      var span=text.slice(toks[i].s,toks[j].e);
      if(j>i&&/[.;:!?«»—,]/.test(span))continue;
      var v=j===i?lookup(span):VMAP[nk(span)];
      if(v){hit=v;hj=j;break;}
    }
    if(hit){
      var a=toks[i].s,b=toks[hj].e;
      out+=esc(text.slice(pos,a))+'<span class="vw'+(unit&&hit.units.indexOf(unit)>=0?' u':'')+'" data-it="'+esc(hit.it)+'" data-zh="'+esc(hit.zh)+'">'+esc(text.slice(a,b))+'</span>';
      pos=b;i=hj+1;
    } else i++;
  }
  return out+esc(text.slice(pos));
}
function topicStats(t){var n=t.questions.length,ok=0,done=0;t.questions.forEach(function(q){var a=st.ans[q.id];if(a){done++;if(a.ok)ok++;}});return {n:n,ok:ok,done:done};}
function renderStats(){var done=0,ok=0;ALLQ.forEach(function(q){var a=st.ans[q.id];if(a){done++;if(a.ok)ok++;}});
  var h=hoursLeft();$('#stats').innerHTML='已做 '+done+'/'+ALLQ.length+' · 对 '+ok+'<br>'+(h>0?'距考试约 '+h+' 小时':'考试加油！');}
function hoursLeft(){var t=new Date(2026,11,17,9,0,0).getTime();return Math.max(0,Math.round((t-Date.now())/3600000));}
var R={sec:'grammar',a:null,b:null};
function parse(){var h=(location.hash||'#/grammar').slice(2).split('/');R.sec=h[0]||'grammar';R.a=h[1]!=null?h[1]:null;R.b=h[2]||null;}
window.addEventListener('hashchange',route);
var keepScroll=false;
function route(){parse();hideHl();hidePop();
  ({grammar:viewGrammar,units:viewUnits,mock:viewMock,wrong:viewWrong,cheat:viewCheat}[R.sec]||viewGrammar)();
  renderSidebar();renderStats();applyHighlights(main);
  $$('#tabbar a').forEach(function(a){a.classList.toggle('on',a.dataset.sec===R.sec);});
  $('#backBtn').hidden=!(R.a!=null&&R.a!=='run'&&window.innerWidth<=820);
  if(!keepScroll)window.scrollTo(0,0);keepScroll=false;}
$('#backBtn').onclick=function(){location.hash='#/'+R.sec;};
function renderSidebar(){
  var secs=[['grammar','📘 语法专项'],['units','📗 单元复习'],['mock','📝 模拟测试'],['wrong','❗ 错题本'],['cheat','⚡ 考前速查']];
  var h='';secs.forEach(function(s){
    var cnt=s[0]==='wrong'?' ('+Object.keys(st.wrong).length+')':'';
    h+='<a class="navsec'+(R.sec===s[0]?' on':'')+'" href="#/'+s[0]+'">'+s[1]+cnt+'</a>';
    if(R.sec===s[0]&&s[0]==='grammar'){h+='<div class="navlist">'+G.map(function(t){var x=topicStats(t);return '<a class="navitem'+(String(t.id)===R.a?' on':'')+'" href="#/grammar/'+t.id+'">'+(t.unit?'U'+t.unit+' · ':'')+esc(t.title)+'<small>'+x.ok+'/'+x.n+' 题正确</small><div class="bar"><i style="width:'+Math.round(100*x.ok/x.n)+'%"></i></div></a>';}).join('')+'</div>';}
    if(R.sec===s[0]&&s[0]==='units'){h+='<div class="navlist">'+UN.map(function(u){return '<a class="navitem'+(String(u.id)===R.a?' on':'')+'" href="#/units/'+u.id+'">第'+u.id+'单元 · '+esc(u.title)+'</a>';}).join('')+'</div>';}
    if(R.sec===s[0]&&s[0]==='cheat'){h+='<div class="navlist">'+CH.map(function(c,i){return '<a class="navitem" href="javascript:void(0)" data-jump="cs'+i+'">'+esc(c.t)+'</a>';}).join('')+'</div>';}
  });
  h+='<div style="margin-top:20px;padding:0 8px" class="muted"><small>快捷键：1-4 选择 · Enter 提交/下一题 · ←/→ 切换题目<br>选中文字即可高亮。</small></div>';
  $('#sidebar').innerHTML=h;
  $$('#sidebar [data-jump]').forEach(function(a){a.onclick=function(){var el=document.getElementById(a.dataset.jump);if(el)el.scrollIntoView({behavior:'smooth'});};});
}
function viewGrammar(){
  if(R.a==null){
    var h='<h1>语法专项</h1><p class="sub">按课程单元顺序，'+G.length+' 个语法点、'+ALLQ.length+' 道题。先读「讲解」，再做「练习」。<span class="countdown">'+(hoursLeft()>0?'距离考试还有约 '+hoursLeft()+' 小时':'')+'</span></p>';
    h+='<div class="card intro"><b>建议路线（时间紧）：</b>①先读「零基础：先看懂语法术语」→ ②按顺序每个语法点读讲解 5 分钟 + 做题 → ③错题本重做 → ④考前看「考前速查」。讲解里选中任何文字都能高亮，刷新后仍然保留。</div>';
    h+='<div class="grid">'+G.map(function(t){var x=topicStats(t);return '<a class="tile" href="#/grammar/'+t.id+'"><span class="badge">'+(t.unit?'第'+t.unit+'单元':'入门')+'</span><b>'+esc(t.title)+'</b><small>'+x.n+' 题 · 已对 '+x.ok+'</small><div class="bar"><i style="width:'+Math.round(100*x.ok/x.n)+'%"></i></div></a>';}).join('')+'</div>';
    main.innerHTML=h;return;}
  var t=TOPIC[R.a];if(!t){main.innerHTML='<p>未找到。</p>';return;}
  var tab=R.b==='practice'?'practice':'learn';
  var x=topicStats(t);
  var h2='<span class="badge">'+(t.unit?'第'+t.unit+'单元 · '+esc((UNIT[t.unit]||{}).title||''):'入门')+'</span><h1>'+esc(t.title)+'</h1><p class="sub">'+esc(t.summary||'')+'</p>';
  h2+='<div class="tabs"><button data-t="learn" class="'+(tab==='learn'?'on':'')+'">📖 讲解</button><button data-t="practice" class="'+(tab==='practice'?'on':'')+'">✍️ 练习（'+x.ok+'/'+x.n+'）</button></div><div id="tabc"></div>';
  main.innerHTML=h2;
  $$('.tabs button',main).forEach(function(b){b.onclick=function(){location.hash='#/grammar/'+t.id+(b.dataset.t==='practice'?'/practice':'');};});
  var c=$('#tabc');
  if(tab==='learn'){c.innerHTML=learnHtml(t);bindClear(t);}
  else{startSession(c,{key:'topic-'+t.id,title:t.title,qs:t.questions.slice(),mode:'topic'});}
}
function learnHtml(t){
  var h='',k='g'+t.id;
  if(t.intro.length)h+='<div class="card intro" data-hl="'+k+'-intro"><h3 style="margin-top:0">🔰 零基础导读</h3>'+t.intro.map(function(p){return '<p>'+esc(p)+'</p>';}).join('')+'</div>';
  t.sections.forEach(function(s,i){
    h+='<div class="card" data-hl="'+k+'-s'+i+'"><h3 style="margin-top:0">'+esc(s.title)+'</h3>'+s.text.map(function(p){return '<p>'+esc(p)+'</p>';}).join('');
    if(s.table)h+=tableHtml(s.table);
    if(s.examples&&s.examples.length)h+='<div>'+s.examples.map(exHtml).join('')+'</div>';
    h+='</div>';});
  if(t.mistakes.length)h+='<div class="card warn" data-hl="'+k+'-mis"><h3 style="margin-top:0">⚠️ 易错点</h3><ul class="clean">'+t.mistakes.map(function(m){return '<li>'+esc(m)+'</li>';}).join('')+'</ul></div>';
  if(t.tricks.length)h+='<div class="card tip" data-hl="'+k+'-tr"><h3 style="margin-top:0">💡 记忆技巧</h3><ul class="clean">'+t.tricks.map(function(m){return '<li>'+esc(m)+'</li>';}).join('')+'</ul></div>';
  if(t.examples.length)h+='<div class="card" data-hl="'+k+'-ex"><h3 style="margin-top:0">📌 更多例句</h3>'+t.examples.map(exHtml).join('')+'</div>';
  h+='<div class="row" style="margin-top:16px"><a class="btn" href="#/grammar/'+t.id+'/practice">开始练习（'+t.questions.length+' 题）→</a><button class="btn ghost small" id="clearHl">清除本页高亮</button></div>';
  return h;
}
function bindClear(t){var k='g'+t.id;var b=$('#clearHl');if(b)b.onclick=function(){if(!confirm('清除本页所有高亮？'))return;Object.keys(st.hl).forEach(function(kk){if(kk.indexOf(k+'-')===0)delete st.hl[kk];});save();route();};}
function tableHtml(tb){return '<div class="tablewrap"><table><tr>'+tb.headers.map(function(x){return '<th>'+esc(x)+'</th>';}).join('')+'</tr>'+tb.rows.map(function(r){return '<tr>'+r.map(function(x){return '<td>'+esc(x)+'</td>';}).join('')+'</tr>';}).join('')+'</table></div>';}
function exHtml(e){return '<div class="ex"><span class="it">'+esc(e[0])+' <button class="mini say" data-say="'+esc(e[0])+'">🔊</button></span><span class="zh">'+esc(e[1])+'</span></div>';}
var S=null, sessions={};
function startSession(container,opts){
  var mem=sessions[opts.key];
  if(mem&&mem.qs.length===opts.qs.length&&opts.mode==='topic')S=mem;else{S={key:opts.key,title:opts.title,qs:opts.qs,i:0,res:{},mode:opts.mode};sessions[opts.key]=S;
    if(opts.mode==='topic'){S.qs.forEach(function(q){var p=st.ans[q.id];if(p&&(p.pick!=null||p.val!=null))S.res[q.id]={ok:p.ok,pick:p.pick,val:p.val,accent:p.accent};});var first=-1;for(var i=0;i<S.qs.length;i++){if(!st.ans[S.qs[i].id]){first=i;break;}}S.i=first<0?0:first;}}
  S.el=container;renderQ();
}
function qStatus(q){var r=S.res[q.id];if(r)return r.ok?'ok':'bad';if(S.mode==='topic'){var a=st.ans[q.id];if(a)return a.ok?'ok':'bad';}return '';}
function renderQ(){
  var c=S.el,q=S.qs[S.i];if(!q){c.innerHTML='<p>没有题目。</p>';return;}
  var t=TOPIC[q.topic];
  var h='<div class="qnav">'+S.qs.map(function(qq,i){return '<button data-i="'+i+'" class="'+qStatus(qq)+(i===S.i?' cur':'')+'">'+(i+1)+'</button>';}).join('')+'</div>';
  h+='<div class="qcard"><div class="qmeta">第 '+(S.i+1)+' / '+S.qs.length+' 题 · '+typeName(q.type)+(q.tag?' · '+esc(q.tag):'')+(S.mode!=='topic'?' · <a href="#/grammar/'+t.id+'">'+esc(t.title)+'</a>':'')+'</div>';
  h+='<div class="qprompt">'+esc(q.prompt)+'</div><div id="qbody"></div><div id="qfb"></div>';
  h+='<div class="qactions"><button class="btn ghost small" id="prevQ">← 上一题</button><button class="btn small" id="nextQ">下一题 →</button>'+(S.mode==='mock'?'<button class="btn ghost small" id="finishQ">交卷看成绩</button>':'')+(S.res[q.id]?'<button class="btn ghost small" id="redoQ">↺ 重做本题</button>':'')+'</div>';
  h+='<div class="kbd kbdhint" style="margin-top:8px">键盘：1-4 选项 · Enter 提交/下一题 · ←/→ 翻题</div></div>';
  c.innerHTML=h;
  $$('.qnav button',c).forEach(function(b){b.onclick=function(){S.i=+b.dataset.i;renderQ();};});
  $('#prevQ').onclick=function(){if(S.i>0){S.i--;renderQ();}};
  $('#nextQ').onclick=next;
  var f=$('#finishQ');if(f)f.onclick=finishMock;var rq=$('#redoQ');if(rq)rq.onclick=function(){delete S.res[q.id];renderQ();};
  var body=$('#qbody'),r=S.res[q.id];
  if(q.type==='mcq'){
    body.innerHTML='<div class="opts">'+q.options.map(function(o,i){return '<button class="opt" data-i="'+i+'"><span class="k">'+(i+1)+'</span><span>'+esc(o)+'</span></button>';}).join('')+'</div>';
    $$('.opt',body).forEach(function(b){b.onclick=function(){if(S.res[q.id])return;answer(q,+b.dataset.i===q.answer,{pick:+b.dataset.i});};});
  } else if(q.type==='fill'){
    body.innerHTML='<div class="fillrow"><input id="fillIn" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="在这里输入答案"><button class="btn" id="fillGo">提交</button></div><div class="kbd" style="margin-top:6px">规则：不分大小写；撇号 \' 和 ’ 都可以；忘记重音符号算对但会提醒（考试要写对）。</div>';
    var inp=$('#fillIn');$('#fillGo').onclick=function(){if(S.res[q.id])return;checkFill(q,inp.value);};
    inp.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();e.stopPropagation();if(S.res[q.id])next();else checkFill(q,inp.value);}});
    if(!r&&window.innerWidth>820)setTimeout(function(){inp.focus();},30);
    if(r){inp.value=r.val||'';inp.disabled=true;}
  } else if(q.type==='order'){
    var order=shuffled(q.tokens,q.id);
    body.innerHTML='<div class="kbd">点击下面的词，按顺序组成句子；点上方已选的词可以撤回。</div><div class="chips answer" id="ansC"></div><div class="chips" id="poolC">'+order.map(function(w,i){return '<button class="chip" data-i="'+i+'">'+esc(w)+'</button>';}).join('')+'</div><div class="row"><button class="btn ghost small" id="ordReset">重来</button><button class="btn small" id="ordGo">提交</button></div>';
    var picked=[];
    var draw=function(){$('#ansC').innerHTML=picked.map(function(pi,k){return '<button class="chip" data-k="'+k+'">'+esc(order[pi])+'</button>';}).join('');
      $$('#poolC .chip').forEach(function(b){b.classList.toggle('used',picked.indexOf(+b.dataset.i)>=0);});
      $$('#ansC .chip').forEach(function(b){b.onclick=function(){if(S.res[q.id])return;picked.splice(+b.dataset.k,1);draw();};});};
    $$('#poolC .chip').forEach(function(b){b.onclick=function(){if(S.res[q.id])return;var i=+b.dataset.i;if(picked.indexOf(i)<0){picked.push(i);draw();}};});
    $('#ordReset').onclick=function(){if(S.res[q.id])return;picked=[];draw();};
    $('#ordGo').onclick=function(){if(S.res[q.id])return;if(picked.length<order.length){alert('还有词没用上哦');return;}var s=picked.map(function(i){return order[i];}).join(' ');
      var ok=q.answer.some(function(a){return normA(a)===normA(s);});answer(q,ok,{val:s});};
    if(r&&r.val){picked=[];var used={};r.val.split(' ').forEach(function(w){for(var i=0;i<order.length;i++){if(!used[i]&&order[i]===w){used[i]=1;picked.push(i);break;}}});draw();}
  } else if(q.type==='error'){
    body.innerHTML='<div>'+q.tokens.map(function(w,i){return '<button class="tok" data-i="'+i+'">'+esc(w)+'</button>';}).join('')+'</div>';
    $$('.tok',body).forEach(function(b){b.onclick=function(){if(S.res[q.id])return;answer(q,+b.dataset.i===q.answer,{pick:+b.dataset.i});};});
  }
  if(r)showFb(q,r);
}
function typeName(t){return {mcq:'选择题',fill:'填空题',order:'连词成句',error:'找错题'}[t]||t;}
function shuffled(arr,seed){var a=arr.slice(),h=0,i;for(i=0;i<seed.length;i++)h=(h*31+seed.charCodeAt(i))>>>0;var rnd=function(){h=(h*1103515245+12345)>>>0;return h/4294967296;};
  for(var k=0;k<6;k++){for(i=a.length-1;i>0;i--){var j=Math.floor(rnd()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}if(a.join(' ')!==arr.join(' ')||a.length<2)break;}return a;}
function normA(s){return String(s).toLowerCase().replace(/[’‘´]/g,"'").replace(/\u0060/g,"'").replace(/\s*'\s*/g,"'").replace(/[.!?。！？,，;]+/g,' ').replace(/\s+/g,' ').trim();}
function stripAcc(s){return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
function checkFill(q,val){if(!val.trim()){return;}var u=normA(val),ok=false,acc=false;
  q.answer.forEach(function(a){var n=normA(a);if(n===u)ok=true;else if(stripAcc(n)===stripAcc(u))acc=true;});
  answer(q,ok||acc,{val:val,accent:!ok&&acc});}
function answer(q,ok,extra){
  var r={ok:ok};for(var k in extra)r[k]=extra[k];S.res[q.id]=r;
  st.ans[q.id]={ok:ok,t:Date.now(),pick:r.pick,val:r.val,accent:r.accent};if(ok)delete st.wrong[q.id];else st.wrong[q.id]=Date.now();save();
  keepScroll=true;renderQ();renderStats();renderSidebar();keepScroll=false;var tb=document.querySelector('.tabs button[data-t="practice"]');if(tb&&S.mode==='topic'){var tt=TOPIC[q.topic],xs=topicStats(tt);tb.textContent='✍️ 练习（'+xs.ok+'/'+xs.n+'）';}
  var fb=$('#qfb');if(fb&&fb.getBoundingClientRect().bottom>window.innerHeight)fb.scrollIntoView({behavior:'smooth',block:'nearest'});
}
function correctText(q){if(q.type==='mcq')return q.options[q.answer];if(q.type==='fill')return q.answer.join(' / ');if(q.type==='order')return q.answer[0];if(q.type==='error')return '错误的词：'+q.tokens[q.answer]+' → 改为：'+q.fix;}
function showFb(q,r){
  var body=$('#qbody');
  if(q.type==='mcq'){$$('.opt',body).forEach(function(b){var i=+b.dataset.i;b.disabled=true;if(i===q.answer)b.classList.add('right');else if(i===r.pick)b.classList.add('wrong');});}
  if(q.type==='error'){$$('.tok',body).forEach(function(b){var i=+b.dataset.i;if(i===q.answer)b.classList.add('right');else if(i===r.pick)b.classList.add('wrong');});}
  var h='<div class="fb '+(r.ok?'ok':'bad')+'"><div class="verdict">'+(r.ok?'✅ 正确！':'❌ 不对')+'</div>';
  if(r.accent)h+='<div class="accent-note">⚠️ 注意重音/拼写：标准写法是 <b>'+esc(q.answer[0])+'</b></div>';
  if(!r.ok&&r.val!=null&&q.type!=='mcq')h+='<div class="ans">你的答案：'+esc(r.val)+'</div>';
  h+='<div class="ans">正确答案：<b>'+esc(correctText(q))+'</b></div>';
  if(q.type==='mcq'&&!r.ok)h+='<div class="ans muted">你选的「'+esc(q.options[r.pick])+'」不对。</div>';
  h+='<div class="exp" data-hl="q-'+q.id+'">💬 '+esc(q.explain)+'</div></div>';
  $('#qfb').innerHTML=h;applyHighlights($('#qfb'));
}
function next(){if(S.i<S.qs.length-1){S.i++;renderQ();}else if(S.mode==='mock')finishMock();else{var left=S.qs.filter(function(q){return !S.res[q.id]&&!(S.mode==='topic'&&st.ans[q.id]);}).length;if(!$('.endnote',S.el))S.el.insertAdjacentHTML('beforeend','<div class="card intro endnote">这是最后一题'+(left?'（还有 '+left+' 题没做，点上方编号跳过去）':'，全部完成！')+'</div>');}}
document.addEventListener('keydown',function(e){
  if(!S||!S.el||!document.body.contains(S.el)||!$('#qbody'))return;
  var tag=(e.target.tagName||'').toLowerCase();if(tag==='input'||tag==='textarea'||tag==='select')return;
  var q=S.qs[S.i];
  if(/^[1-9]$/.test(e.key)&&q.type==='mcq'&&!S.res[q.id]){var i=+e.key-1;if(i<q.options.length){answer(q,i===q.answer,{pick:i});}}
  else if(e.key==='Enter'){if(S.res[q.id]){e.preventDefault();next();}}
  else if(e.key==='ArrowRight'){if(S.i<S.qs.length-1){S.i++;renderQ();}}
  else if(e.key==='ArrowLeft'){if(S.i>0){S.i--;renderQ();}}
});
function viewMock(){
  if(R.a==='run'&&sessions.mock){main.innerHTML='<h1>模拟测试</h1><div id="mk"></div>';S=sessions.mock;S.el=$('#mk');renderQ();return;}
  var h='<h1>模拟测试</h1><p class="sub">从全部语法点随机抽题，像真正考试一样一题一题做，最后看分数和各语法点的薄弱环节。</p>';
  h+='<div class="card"><h3 style="margin-top:0">选择题量与范围</h3><div class="row">'+[20,40,60].map(function(n){return '<button class="btn" data-n="'+n+'">'+n+' 题</button>';}).join('')+'</div>';
  h+='<p style="margin-top:12px"><label><input type="checkbox" id="mkUnseen"> 优先抽我还没做过的题</label></p>';
  h+='<p><label>只考到第 <select id="mkUnit">'+UN.map(function(u){return '<option value="'+u.id+'"'+(u.id===17?' selected':'')+'>'+u.id+'</option>';}).join('')+'</select> 单元（含）</label></p></div>';
  main.innerHTML=h;
  $$('[data-n]',main).forEach(function(b){b.onclick=function(){
    var n=+b.dataset.n,maxU=+$('#mkUnit').value,unseen=$('#mkUnseen').checked;
    var pool=ALLQ.filter(function(q){var t=TOPIC[q.topic];return t.unit<=maxU;});
    pool=pool.map(function(q){return {q:q,r:Math.random()+(unseen&&!st.ans[q.id]?-1:0)};}).sort(function(a,b){return a.r-b.r;}).slice(0,n).map(function(x){return x.q;});
    sessions.mock=null;
    main.innerHTML='<h1>模拟测试</h1><div id="mk"></div>';
    startSession($('#mk'),{key:'mock',title:'模拟测试',qs:pool,mode:'mock'});
    history.replaceState(null,'','#/mock/run');R.a='run';};});
}
function finishMock(){
  var done=S.qs.filter(function(q){return S.res[q.id];}),ok=done.filter(function(q){return S.res[q.id].ok;});
  var by={};S.qs.forEach(function(q){var k=q.topic;by[k]=by[k]||{n:0,ok:0};by[k].n++;if(S.res[q.id]&&S.res[q.id].ok)by[k].ok++;});
  var pct=Math.round(100*ok.length/S.qs.length);
  var h='<div class="card" style="text-align:center"><div class="muted">得分</div><div class="score-big">'+pct+'</div><div>'+ok.length+' / '+S.qs.length+' 题正确（未作答 '+(S.qs.length-done.length)+'）</div></div>';
  h+='<div class="card"><h3 style="margin-top:0">各语法点</h3><table><tr><th>语法点</th><th>正确</th></tr>'+Object.keys(by).map(function(k){var t=TOPIC[k];var b=by[k];return '<tr><td><a href="#/grammar/'+t.id+'">'+esc(t.title)+'</a></td><td style="color:'+(b.ok<b.n?'var(--bad)':'var(--ok)')+'">'+b.ok+'/'+b.n+'</td></tr>';}).join('')+'</table></div>';
  h+='<div class="row"><a class="btn" href="#/wrong">去错题本重做</a><button class="btn ghost" id="again">再来一套</button><button class="btn ghost" id="review">回看本套题</button></div>';
  S.el.innerHTML=h;
  $('#again').onclick=function(){sessions.mock=null;S=null;if(location.hash==='#/mock')route();else location.hash='#/mock';};
  $('#review').onclick=function(){S.i=0;renderQ();};
  window.scrollTo(0,0);
}
function viewWrong(){
  var ids=Object.keys(st.wrong).filter(function(id){return QI[id];});
  if(R.a==='run'&&sessions.wrong){main.innerHTML='<h1>错题重做</h1><div id="wr"></div>';S=sessions.wrong;S.el=$('#wr');renderQ();return;}
  var h='<h1>错题本</h1><p class="sub">做错的题会自动收进来；重做答对后自动移出。现在共 <b>'+ids.length+'</b> 题。</p>';
  if(ids.length){h+='<div class="row"><button class="btn" id="redoAll">全部重做（'+ids.length+'）</button></div>';
    var by={};ids.forEach(function(id){var q=QI[id];(by[q.topic]=by[q.topic]||[]).push(q);});
    Object.keys(by).forEach(function(k){var t=TOPIC[k];h+='<div class="card"><div class="row" style="justify-content:space-between"><b>'+esc(t.title)+'（'+by[k].length+'）</b><button class="btn small ghost" data-redo="'+k+'">重做这组</button></div><ul class="clean">'+by[k].map(function(q){return '<li>'+esc(q.prompt)+' <span class="muted">→ '+esc(correctText(q))+'</span></li>';}).join('')+'</ul></div>';});
  } else h+='<div class="card intro">错题本是空的！去做练习或模拟测试吧。</div>';
  h+='<h2>设置</h2><div class="card"><div class="row"><button class="btn danger small" id="resetAns">重置全部做题记录</button><button class="btn danger small" id="resetHl">清除全部高亮</button></div><p class="muted" style="margin-bottom:0"><small>进度保存在本浏览器（localStorage）。换浏览器或清除网站数据会丢失。</small></p></div>';
  main.innerHTML=h;
  var run=function(list){sessions.wrong=null;main.innerHTML='<h1>错题重做</h1><div id="wr"></div>';startSession($('#wr'),{key:'wrong',title:'错题',qs:list,mode:'wrong'});history.replaceState(null,'','#/wrong/run');R.a='run';};
  var ra=$('#redoAll');if(ra)ra.onclick=function(){run(ids.map(function(id){return QI[id];}));};
  $$('[data-redo]',main).forEach(function(b){b.onclick=function(){run(ids.map(function(id){return QI[id];}).filter(function(q){return String(q.topic)===b.dataset.redo;}));};});
  $('#resetAns').onclick=function(){if(confirm('确定清空所有做题记录和错题本？（高亮会保留）')){st.ans={};st.wrong={};sessions={};save();route();}};
  $('#resetHl').onclick=function(){if(confirm('确定清除所有高亮？')){st.hl={};save();route();}};
}
function viewUnits(){
  if(R.a==null){
    main.innerHTML='<h1>单元复习</h1><p class="sub">每单元：内容概要 · 2 篇经典短文（黄色词可点看意思）· 口语问答 · 写作句型与范文 · 词汇表。</p><div class="grid">'+UN.map(function(u){return '<a class="tile" href="#/units/'+u.id+'"><span class="badge">第'+u.id+'单元</span><b>'+esc(u.title)+'</b><small>'+esc(u.focus)+'</small></a>';}).join('')+'</div>';return;}
  var u=UNIT[R.a];if(!u){main.innerHTML='<p>未找到。</p>';return;}
  var tab=R.b||'texts';
  var h='<span class="badge">第'+u.id+'单元</span><h1>'+esc(u.title)+'</h1>';
  h+='<div class="card intro" data-hl="u'+u.id+'-sum"><p style="margin-top:0">'+esc(u.sum)+'</p><b>交际目标：</b><ul class="clean">'+u.goals.map(function(g){return '<li>'+esc(g)+'</li>';}).join('')+'</ul>';
  var rel=G.filter(function(t){return t.unit===u.id;});
  if(rel.length)h+='<div><b>相关语法：</b>'+rel.map(function(t){return '<a href="#/grammar/'+t.id+'">'+esc(t.title)+'</a>';}).join('；')+'</div>';
  h+='</div>';
  var tabs=[['texts','📖 短文'],['oral','🗣 口语'],['writing','✍️ 写作'],['vocab','🔤 词汇']];
  h+='<div class="tabs">'+tabs.map(function(x){return '<button data-t="'+x[0]+'" class="'+(tab===x[0]?'on':'')+'">'+x[1]+'</button>';}).join('')+'</div><div id="utab"></div>';
  main.innerHTML=h;
  $$('.tabs button',main).forEach(function(b){b.onclick=function(){location.hash='#/units/'+u.id+'/'+b.dataset.t;};});
  var c=$('#utab');
  if(tab==='texts'){
    c.innerHTML='<div class="row"><button class="btn small ghost" id="allzh">显示/隐藏全部中文</button><span class="muted"><small>黄色 = 本单元词，虚线 = 其他课程词；点击看意思。每句右边「译」看翻译，🔊 朗读。</small></span></div>'+
    u.texts.map(function(tx,ti){return '<div class="card"><h3 style="margin-top:0">'+(ti+1)+'. '+esc(tx.t)+' <span class="muted" style="font-weight:400;font-size:15px">'+esc(tx.zh)+'</span> <button class="mini say" data-say="'+esc(tx.s.map(function(s){return s[0];}).join(' '))+'">🔊 全文</button></h3><div class="textit">'+tx.s.map(function(s,si){return '<div class="sent"><div class="stext"><div data-hl="u'+u.id+'-t'+ti+'-'+si+'">'+tagIt(s[0],u.id)+'</div><div class="szh">'+esc(s[1])+'</div></div><button class="mini tz">译</button><button class="mini say" data-say="'+esc(s[0])+'">🔊</button></div>';}).join('')+'</div></div>';}).join('')+
    '<div class="card"><h3 style="margin-top:0">本单元核心词（短文里出现的）</h3><div class="vocab-list">'+unitWordsInTexts(u).map(function(v){return '<div><b>'+esc(v.it)+'</b> — '+esc(v.zh)+'</div>';}).join('')+'</div></div>';
    $('#allzh').onclick=function(){c.classList.toggle('showallzh');};
    $$('.tz',c).forEach(function(b){b.onclick=function(){b.parentNode.classList.toggle('showzh');};});
  } else if(tab==='oral'){
    c.innerHTML='<div class="row"><button class="btn small ghost" id="hideA">遮住答案自测</button><span class="muted"><small>蓝框 = 安全模板，把 ___ 换成你自己的信息。</small></span></div>'+
    u.oral.map(function(o,i){return '<div class="card oral" data-hl="u'+u.id+'-o'+i+'"><div class="q">Q'+(i+1)+'. '+tagIt(o[0],u.id)+' <button class="mini say" data-say="'+esc(o[0])+'">🔊</button></div><div class="zh">'+esc(o[1])+'</div><div class="a"><span class="it">'+esc(o[2])+'</span> <button class="mini say" data-say="'+esc(o[2])+'">🔊</button></div><div class="zh az">'+esc(o[3])+'</div><div class="safe">🧩 安全模板：'+esc(o[4])+'</div></div>';}).join('');
    $('#hideA').onclick=function(){c.classList.toggle('hidea');$$('.a,.az',c).forEach(function(a){a.style.filter='';});};
    c.addEventListener('click',function(e){var a=e.target.closest('.a,.az');if(a&&c.classList.contains('hidea')){a.style.filter='none';}});
  } else if(tab==='writing'){
    c.innerHTML='<h2 style="margin-top:6px">写作句型</h2>'+u.wr.map(function(w,i){return '<div class="card" data-hl="u'+u.id+'-w'+i+'"><div class="pat">'+(i+1)+'. '+esc(w[0])+'</div><div class="zh">'+esc(w[1])+'</div><div style="margin-top:4px"><span class="it">例：'+esc(w[2])+'</span> <span class="zh">'+esc(w[3])+'</span></div></div>';}).join('')+
    '<h2>范文</h2>'+u.comp.map(function(cp,ci){return '<div class="card"><h3 style="margin-top:0">'+esc(cp.t)+' <span class="muted" style="font-weight:400;font-size:15px">'+esc(cp.zh)+'</span> <button class="mini say" data-say="'+esc(cp.s.map(function(s){return s[0];}).join(' '))+'">🔊</button></h3><div class="textit" data-hl="u'+u.id+'-c'+ci+'">'+cp.s.map(function(s){return '<span class="it" style="font-weight:500">'+esc(s[0])+'</span> ';}).join('')+'</div><details style="margin-top:8px"><summary>看中文</summary><p>'+cp.s.map(function(s){return esc(s[1]);}).join('')+'</p></details></div>';}).join('');
  } else {
    var list=VO.filter(function(v){return v[2].indexOf(u.id)>=0;});
    c.innerHTML='<div class="card"><input id="vq" placeholder="搜索本单元单词（意/中）" style="width:100%;font-size:17px;padding:9px 11px;border:1px solid var(--line);border-radius:9px"><p class="muted"><small>共 '+list.length+' 个词</small></p><div class="vocab-list" id="vl"></div></div>';
    var drawV=function(qs){qs=(qs||'').toLowerCase();$('#vl').innerHTML=list.filter(function(v){return !qs||v[0].toLowerCase().indexOf(qs)>=0||v[1].indexOf(qs)>=0;}).map(function(v){return '<div><b>'+esc(v[0])+'</b> <button class="mini say" data-say="'+esc(v[0])+'">🔊</button> — '+esc(v[1])+'</div>';}).join('');};
    drawV();$('#vq').oninput=function(e){drawV(e.target.value);};
  }
}
function unitWordsInTexts(u){var seen={},out=[];var tmp=document.createElement('div');
  u.texts.forEach(function(tx){tx.s.forEach(function(s){tmp.innerHTML=tagIt(s[0],u.id);$$('.vw.u',tmp).forEach(function(sp){var k=sp.dataset.it;if(!seen[k]){seen[k]=1;out.push({it:k,zh:sp.dataset.zh});}});});});return out;}
function viewCheat(){
  main.innerHTML='<h1>考前速查</h1><p class="sub">所有核心表格 + 万能口语回答 + 写作模板。考前 30 分钟从头到尾看一遍。</p><div class="cheat">'+CH.map(function(c,i){return '<div class="card" id="cs'+i+'" data-hl="cs-'+i+'"><h3 style="margin-top:0">'+esc(c.t)+'</h3><div class="tablewrap">'+c.h+'</div></div>';}).join('')+'</div>';
}
var pop=$('#pop');
function hidePop(){pop.hidden=true;}
document.addEventListener('click',function(e){
  var s=e.target.closest('.say');if(s){e.preventDefault();say(s.dataset.say);return;}
  var v=e.target.closest('.vw');
  if(v&&!hasSel()){var r=v.getBoundingClientRect();pop.innerHTML='<b>'+esc(v.dataset.it)+'</b>　'+esc(v.dataset.zh);pop.hidden=false;
    var x=Math.min(window.innerWidth-pop.offsetWidth-8,Math.max(8,r.left));var y=r.bottom+6;if(y+pop.offsetHeight>window.innerHeight-70)y=r.top-pop.offsetHeight-6;pop.style.left=x+'px';pop.style.top=y+'px';popY=window.scrollY;return;}
  if(!e.target.closest('#pop'))hidePop();
  var mk=e.target.closest('mark.hl');
  if(mk&&!hasSel()){pendingRemove={key:mk.closest('[data-hl]').dataset.hl,id:mk.dataset.hid};pending=null;showHl(true);return;}
});
var popY=0;window.addEventListener('scroll',function(){if(!pop.hidden&&Math.abs(window.scrollY-popY)>40)hidePop();},{passive:true});
function say(t){try{if(!window.speechSynthesis){alert('此浏览器不支持朗读');return;}speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(t);u.lang='it-IT';u.rate=0.9;var vs=speechSynthesis.getVoices().filter(function(v){return /^it/i.test(v.lang);});if(vs[0])u.voice=vs[0];speechSynthesis.speak(u);}catch(e){}}
var hlbar=$('#hlbar'),pending=null,pendingRemove=null,selTimer=null;
function hasSel(){var s=window.getSelection();return !!(s&&!s.isCollapsed&&String(s).trim().length>0);}
document.addEventListener('selectionchange',function(){clearTimeout(selTimer);selTimer=setTimeout(onSel,120);});
function onSel(){
  var s=window.getSelection();
  if(!s||s.isCollapsed||!String(s).trim()){ if(!pendingRemove) setTimeout(function(){if(!hasSel()&&!pendingRemove)hideHl();},300); return;}
  var rg=s.getRangeAt(0);var a=closestHl(rg.startContainer),b=closestHl(rg.endContainer);
  if(!a||a!==b){pending=null;hideHl();return;}
  var pre=document.createRange();pre.selectNodeContents(a);pre.setEnd(rg.startContainer,rg.startOffset);
  var start=pre.toString().length,len=rg.toString().length;if(!len)return;
  pending={key:a.dataset.hl,s:start,e:start+len};pendingRemove=null;showHl(false);
}
function closestHl(n){while(n&&n!==document.body){if(n.nodeType===1&&n.dataset&&n.dataset.hl)return n;n=n.parentNode;}return null;}
function showHl(removeMode){hlbar.hidden=false;$$('.sw',hlbar).forEach(function(b){b.style.display=removeMode?'none':'';});$('.hl-label',hlbar).textContent=removeMode?'这段高亮':'高亮';$('.rm',hlbar).style.display=removeMode?'':'none';}
function hideHl(){hlbar.hidden=true;pending=null;pendingRemove=null;}
function hlAction(c){
  if(c==='x'&&pendingRemove){var pk=pendingRemove.key,pid=pendingRemove.id;st.hl[pk]=(st.hl[pk]||[]).filter(function(h){return h.id!==pid;});if(!st.hl[pk].length)delete st.hl[pk];save();var el=document.querySelector('[data-hl="'+cssEsc(pk)+'"]');if(el)paint(el);hideHl();return;}
  if(pending&&c!=='x'){var p=pending;(st.hl[p.key]=st.hl[p.key]||[]).push({id:'h'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),s:p.s,e:p.e,c:c});save();
    var el2=document.querySelector('[data-hl="'+cssEsc(p.key)+'"]');try{window.getSelection().removeAllRanges();}catch(e){}if(el2)paint(el2);hideHl();}
}
$$('button',hlbar).forEach(function(b){
  b.addEventListener('mousedown',function(e){e.preventDefault();});
  b.addEventListener('touchend',function(e){e.preventDefault();hlAction(b.dataset.c);},{passive:false});
  b.addEventListener('click',function(){hlAction(b.dataset.c);});
});
function cssEsc(s){return String(s).replace(/["\\]/g,'\\$&');}
function applyHighlights(root){$$('[data-hl]',root).forEach(function(el){if(st.hl[el.dataset.hl])paint(el);});}
function paint(el){
  if(el.__orig==null)el.__orig=el.innerHTML;else el.innerHTML=el.__orig;
  var list=(st.hl[el.dataset.hl]||[]).slice().sort(function(a,b){return a.s-b.s;});
  list.forEach(function(h){wrap(el,h);});
}
function wrap(root,h){
  var walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),pos=0,nodes=[],n;
  while((n=walker.nextNode())){var len=n.nodeValue.length;if(pos+len>h.s&&pos<h.e)nodes.push({n:n,s:Math.max(0,h.s-pos),e:Math.min(len,h.e-pos)});pos+=len;if(pos>=h.e)break;}
  nodes.forEach(function(x){var t=x.n;if(x.e<=x.s)return;if(x.e<t.nodeValue.length)t.splitText(x.e);var mid=x.s>0?t.splitText(x.s):t;
    if(!mid.nodeValue.trim())return;var m=document.createElement('mark');m.className='hl '+h.c;m.dataset.hid=h.id;mid.parentNode.insertBefore(m,mid);m.appendChild(mid);});
}
if(!location.hash)history.replaceState(null,'','#/grammar');
route();
window.__iew={st:st,G:G,UN:UN,hlAction:hlAction,getPending:function(){return pending;}};
})();
