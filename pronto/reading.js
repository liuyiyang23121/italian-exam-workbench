/* 课文精读板块：每单元 2 篇短文（《AZIONE!》课本场景改编 + 单元词汇句式综合短文）。
   支持：MP3 真人朗读 + 倍速控制 + 进度条、点词查义（100% 覆盖）、新词难点高亮与精讲卡片、常见句式拆解、2 题快速自测。
   阅读记录写入 state.reading（不触碰其他任何进度字段与存储键）。 */
const ReadingPractice=(()=>{
  const h=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const get=id=>document.getElementById(id);
  let cb={},tab='texts',showZh=false,current={},revealed=new Set(),submitted=new Set(),rate=1.0,lastState=null;
  let playingId=null;
  const rdAudio=new Audio();
  rdAudio.preload='metadata';
  rdAudio.playsInline=true;
  rdAudio.setAttribute('playsinline','');
  rdAudio.setAttribute('webkit-playsinline','');
  rdAudio.style.cssText='position:absolute;width:0;height:0;opacity:0;pointer-events:none';
  if(document.body)document.body.appendChild(rdAudio);
  else document.addEventListener('DOMContentLoaded',()=>document.body.appendChild(rdAudio));

  const unitData=u=>READING.find(r=>r.unit===u)||{unit:u,theme:'',textbookRef:'',key:[],texts:[]};
  const rec=(state,id)=>(state.reading||{})[id]||{read:false,quiz:{}};
  function textOf(state){
    const d=unitData(state.unit);
    if(!d.texts.some(t=>t.id===current[state.unit]))current[state.unit]=d.texts[0]?.id;
    return d.texts.find(t=>t.id===current[state.unit]);
  }
  function fmtTime(sec){
    if(!isFinite(sec)||sec<0)return '0:00';
    const m=Math.floor(sec/60),s=Math.floor(sec%60);
    return m+':'+String(s).padStart(2,'0');
  }
  function syncAudioUI(){
    const btn=get('rd-play-mp3'),cur=get('rd-cur'),dur=get('rd-dur'),fill=get('rd-bar-fill');
    const isThis=playingId&&!rdAudio.paused&&!rdAudio.ended;
    if(btn){btn.textContent=isThis?'❚❚ 暂停朗读':'▶ 朗读本篇';btn.classList.toggle('is-playing',isThis)}
    if(cur)cur.textContent=fmtTime(rdAudio.currentTime);
    if(dur)dur.textContent=fmtTime(rdAudio.duration);
    if(fill){const pct=rdAudio.duration?Math.min(100,(rdAudio.currentTime/rdAudio.duration)*100):0;fill.style.width=pct+'%'}
  }
  rdAudio.addEventListener('timeupdate',syncAudioUI);
  rdAudio.addEventListener('loadedmetadata',syncAudioUI);
  rdAudio.addEventListener('playing',syncAudioUI);
  rdAudio.addEventListener('pause',syncAudioUI);
  rdAudio.addEventListener('ended',()=>{playingId=null;syncAudioUI()});
  rdAudio.addEventListener('error',()=>{playingId=null;syncAudioUI();cb.toast?.('音频加载失败，请稍后重试。')});

  function stop(){
    playingId=null;
    try{rdAudio.pause()}catch{}
    syncAudioUI();
  }
  function togglePassageAudio(t){
    if(!t||!t.audio)return;
    try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch{}
    if(typeof ListeningPractice!=='undefined')ListeningPractice.pause();
    if(window.ProntoAudio)window.ProntoAudio.stop(true);
    if(playingId===t.id&&!rdAudio.paused){
      rdAudio.pause();syncAudioUI();return;
    }
    if(playingId!==t.id||!rdAudio.src.endsWith(t.audio)){
      rdAudio.src=t.audio;
      playingId=t.id;
    }
    rdAudio.playbackRate=rate;
    const p=rdAudio.play();
    if(p&&p.catch)p.catch(()=>cb.toast?.('请再点一次播放按钮开始朗读。'));
    syncAudioUI();
  }

  // ---- 点词查义 ----
  const norm=x=>String(x).toLocaleLowerCase('it').normalize('NFC').replace(/[’‘]/g,"'");
  const WORD_RE=/[\p{L}\p{M}]+(?:[’'][\p{L}\p{M}]+)*|\d+(?:[.,]\d+)*/gu;
  const toks=x=>[...String(x).matchAll(WORD_RE)].map(m=>norm(m[0]));
  const glossCache=new Map();

  function textGlossIndex(t){
    if(!t)return{single:new Map(),phrases:[],hardSet:new Set()};
    if(glossCache.has(t.id))return glossCache.get(t.id);
    const single=new Map(),phrases=[],hardSet=new Set();
    const list=(t.notes||[]).map(n=>[n.word,n.zh,n]);
    for(const [w,z,note] of list){
      const main=w.replace(/\([^)]*\)/g,' ');
      const alts=[];
      main.split(/\s*[\/→,、]\s*/).forEach(a=>{a=a.trim();if(a)alts.push(a)});
      for(const a of alts){
        const ws=toks(a);if(!ws.length)continue;
        ws.forEach(tok=>{if(tok.length>=3)hardSet.add(tok)});
        if(ws.length===1){if(!single.has(ws[0]))single.set(ws[0],{key:w,zh:z,note})}
        else phrases.push({words:ws,key:w,zh:z,note});
      }
    }
    const out={single,phrases,hardSet};
    glossCache.set(t.id,out);
    return out;
  }

  function isName(raw,sentence,offset){
    if(!/^\p{Lu}/u.test(raw)||offset==null)return false;
    const before=sentence.slice(0,offset).replace(/[\s«»"“”'’(]+$/u,'');
    return before.length>0&&!/[.!?:;—–-]$/.test(before);
  }

  function lookup(raw,sentence='',t=null,offset=null){
    const token=norm(raw),G=typeof READING_GLOSSARY!=='undefined'?READING_GLOSSARY:{};
    const ap=token.indexOf("'");
    const bare=ap>0?token.slice(ap+1):'';
    const gl=G[token]||(bare?G[bare]:null)||null;
    const out={form:raw,token,zh:'',source:'',lemma:'',pos:'',vocab:null,note:null,phrases:[]};
    if(gl){out.lemma=gl[1]||'';out.pos=gl[2]||'';out.formZh=gl[0]}
    const ix=textGlossIndex(t),st=toks(sentence);
    for(const p of ix.phrases){
      if(!p.words.includes(token))continue;
      for(let i=0;i+p.words.length<=st.length;i++){
        if(p.words.every((w,j)=>st[i+j]===w)){out.phrases.push(p);break}
      }
    }
    const vm=typeof ListeningText!=='undefined'?ListeningText.lookup(raw,sentence):null;
    if(vm)out.vocab=vm.word;
    const nameFirst=gl&&/人名|地名|专有名词/.test(gl[2]||'')&&isName(raw,sentence,offset);
    if(nameFirst){out.zh=gl[0];out.source='查词表';out.vocab=null;return out}
    const C=typeof READING_GLOSSARY_CTX!=='undefined'?READING_GLOSSARY_CTX:[];
    for(const [f,re,zh,lemma,pos] of C){
      if(f===token&&new RegExp(re,'iu').test(sentence)){out.zh=zh;out.lemma=lemma||out.lemma;out.pos=pos||out.pos;out.source='查词表（按本句语境）';return out}
    }
    const tg=ix.single.get(token)||(bare?ix.single.get(bare):null);
    if(tg){out.zh=tg.zh;out.note=tg.note||null;out.source='本篇难点词精讲';return out}
    if(out.vocab){out.zh=out.vocab.zh;out.lemma=out.lemma||out.vocab.it;out.source='课堂词库';return out}
    if(gl){out.zh=gl[0];out.source='查词表';return out}
    if(out.phrases.length){out.zh=out.phrases[0].zh;out.note=out.phrases[0].note||null;out.source='本篇搭配精讲';return out}
    return out;
  }

  function renderTokens(sentence,t){
    const ix=textGlossIndex(t);
    let out='',last=0;
    for(const m of sentence.matchAll(WORD_RE)){
      out+=h(sentence.slice(last,m.index));
      const raw=m[0],tok=norm(raw);
      const ap=tok.indexOf("'"),bare=ap>0?tok.slice(ap+1):'';
      const isHard=ix.hardSet.has(tok)||(bare&&ix.hardSet.has(bare));
      out+='<span class="rd-tok'+(isHard?' rd-hard-word':'')+'" data-rd-word="'+h(raw)+'" data-rd-off="'+m.index+'">'+h(raw)+'</span>';
      last=m.index+raw.length;
    }
    return out+h(sentence.slice(last));
  }

  function ensureGlossSheet(){
    let el=get('rd-gloss');if(el)return el;
    el=document.createElement('div');el.id='rd-gloss';el.className='rd-gloss';el.hidden=true;
    el.innerHTML='<div class="rd-gloss-backdrop" data-rd-close></div><div class="rd-gloss-card" role="dialog" aria-label="点词查义"></div>';
    document.body.appendChild(el);
    el.addEventListener('click',e=>{
      if(e.target.closest('[data-rd-close]'))closeGloss();
      const sp=e.target.closest('[data-rd-gloss-speak]');
      if(sp&&window.ProntoAudio)window.ProntoAudio.speak(sp.dataset.rdGlossSpeak,false,sp);
    });
    return el;
  }
  function closeGloss(){const el=get('rd-gloss');if(el)el.hidden=true;document.querySelectorAll('#reading .rd-tok.is-picked').forEach(x=>x.classList.remove('is-picked'))}
  function openGloss(tokEl,sentence,t){
    document.querySelectorAll('#reading .rd-tok.is-picked').forEach(x=>x.classList.remove('is-picked'));
    tokEl.classList.add('is-picked');
    const info=lookup(tokEl.dataset.rdWord,sentence,t,Number(tokEl.dataset.rdOff));
    const el=ensureGlossSheet(),card=el.querySelector('.rd-gloss-card');
    const speakTarget=info.lemma&&!/\s/.test(info.lemma)?info.lemma:info.form;
    const meta=[info.pos,info.lemma&&norm(info.lemma)!==info.token?'原形 '+info.lemma:''].filter(Boolean).join(' · ');
    card.innerHTML=
      '<div class="rd-gloss-head"><div><strong class="rd-gloss-word">'+h(info.form)+'</strong>'+(meta?'<span class="rd-gloss-meta">'+h(meta)+'</span>':'')+'</div>'
      +'<div class="rd-gloss-actions"><button class="audio-button" data-rd-gloss-speak="'+h(speakTarget)+'" aria-label="朗读单词">🔊</button><button class="rd-gloss-x" data-rd-close aria-label="关闭">✕</button></div></div>'
      +'<p class="rd-gloss-zh">'+(info.zh?h(info.zh):'暂未收录该词，可结合整句译文理解。')+'</p>'
      +(info.note?'<div class="rd-gloss-extra"><p><b>词形与要点：</b>'+h(info.note.form)+'</p><p><b>搭配与例句：</b>'+h(info.note.usage)+'</p></div>':'')
      +(info.vocab&&!info.note?'<div class="rd-gloss-extra"><p><b>课堂例句：</b>'+h(info.vocab.ex)+'</p><p class="rd-gloss-exzh">'+h(info.vocab.exZh)+'</p></div>':'')
      +(info.phrases.length?'<div class="rd-gloss-phrases">'+info.phrases.map(p=>'<div><b>'+h(p.key)+'</b>：'+h(p.zh)+'</div>').join('')+'</div>':'')
      +(info.source?'<p class="rd-gloss-src">来源：'+h(info.source)+'</p>':'');
    el.hidden=false;
  }

  function renderText(state,d){
    const t=textOf(state);
    if(!t)return '<p class="empty">本单元暂无精读短文。</p>';
    const r=rec(state,t.id);
    const pills=d.texts.map((x,i)=>{
      const xr=rec(state,x.id),act=x.id===t.id;
      return '<button class="rd-pill'+(act?' active':'')+(xr.read?' is-done':'')+'" data-rd-pick="'+h(x.id)+'">'
        +'<span class="rd-pill-kind">篇 '+(i+1)+' · '+h(x.kind)+'</span>'
        +'<b>'+h(x.zh)+'</b>'
        +(xr.read?'<span class="rd-done-badge">✓ 已学</span>':'')
        +'</button>';
    }).join('');

    const isPlayingThis=playingId===t.id&&!rdAudio.paused&&!rdAudio.ended;
    const speeds=[0.75,0.9,1.0].map(sp=>'<button class="rd-speed'+(Math.abs(rate-sp)<0.01?' active':'')+'" data-rd-rate="'+sp+'">'+(sp===1?'1×':sp+'×')+'</button>').join('');

    const lines=t.s.map(([it,zh],i)=>{
      const open=showZh||revealed.has(t.id+':'+i);
      return '<div class="rd-line" data-rd-line="text:'+i+'">'
        +'<div class="rd-line-main">'
        +'<p class="rd-it" data-rd-idx="'+i+'">'+renderTokens(it,t)+'</p>'
        +'<button class="rd-peek" data-rd-toggle="'+i+'">'+(open?'收起译文':'看译文')+'</button>'
        +'<button class="audio-button rd-say" data-rd-say="'+h(it)+'" aria-label="朗读此句">🔊</button>'
        +'</div>'
        +(open?'<p class="rd-zh">'+h(zh)+'</p>':'')
        +'</div>';
    }).join('');

    const notesHtml=(t.notes||[]).map(n=>{
      const speakWord=n.word.split(/[\/→,、]/)[0].trim();
      return '<article class="rd-note-card">'
        +'<div class="rd-note-top"><div><strong class="rd-note-word">'+h(n.word)+'</strong><span class="rd-note-pos">'+h(n.pos)+'</span></div>'
        +'<button class="audio-button" data-rd-say="'+h(speakWord)+'" aria-label="朗读词条">🔊</button></div>'
        +'<p class="rd-note-zh">'+h(n.zh)+'</p>'
        +'<p class="rd-note-form"><b>词形/要点：</b>'+h(n.form)+'</p>'
        +'<p class="rd-note-usage"><b>常用搭配：</b>'+h(n.usage)+'</p>'
        +'</article>';
    }).join('');

    const patternsHtml=(t.patterns||[]).map(p=>'<article class="rd-pat-card">'
      +'<div class="rd-pat-head"><strong class="rd-pat-title">'+h(p.pattern)+'</strong></div>'
      +'<div class="rd-pat-quote"><span>文中原句：</span><em>'+h(p.inText)+'</em>'
      +'<button class="audio-button" data-rd-say="'+h(p.inText)+'" aria-label="朗读原句">🔊</button></div>'
      +'<p class="rd-pat-explain">'+h(p.explain)+'</p>'
      +(p.examples?.length?'<ul class="rd-pat-ex">'+p.examples.map(ex=>'<li>'+h(ex)+'</li>').join('')+'</ul>':'')
      +'</article>').join('');

    const quizHtml=(t.q||[]).map((q,qi)=>{
      const chosen=r.quiz?.[qi],done=submitted.has(t.id+':'+qi)||chosen!==undefined;
      const opts=q[2].map((o,oi)=>{
        let cls='rd-opt';
        if(done){
          if(oi===q[3])cls+=' is-right';
          else if(oi===chosen)cls+=' is-wrong';
        }
        return '<button class="'+cls+'" data-rd-ans="'+qi+':'+oi+'">'+h(o)+'</button>';
      }).join('');
      return '<div class="rd-q"><p class="rd-q-it">'+(qi+1)+'. '+h(q[0])+'</p><p class="rd-q-zh">'+h(q[1])+'</p><div class="rd-opts">'+opts+'</div>'+(done?'<p class="rd-q-exp">解析：'+h(q[4])+'</p>':'')+'</div>';
    }).join('');

    return ''
      +(d.textbookRef?'<div class="rd-unit-banner"><span class="rd-tb-badge">📖 '+h(d.textbookRef)+'</span><span class="rd-theme-text">'+h(d.theme||'')+'</span></div>':'')
      +'<div class="rd-pills">'+pills+'</div>'
      +'<article class="rd-card">'
        +'<div class="rd-head"><div><span class="rd-tag">'+h(t.kind)+' · '+h(t.level)+'</span><h2>'+h(t.title)+'</h2><p class="rd-sub">'+h(t.zh)+'</p></div></div>'
        +'<div class="rd-audio-bar">'
          +'<button id="rd-play-mp3" class="primary-button'+(isPlayingThis?' is-playing':'')+'" data-rd-play-mp3>'+(isPlayingThis?'❚❚ 暂停朗读':'▶ 朗读本篇')+'</button>'
          +'<div class="rd-speeds">'+speeds+'</div>'
          +'<button class="outline-button" data-rd-all-zh>'+(showZh?'隐藏全部中文':'显示全部中文')+'</button>'
        +'</div>'
        +'<div class="rd-progress-row"><span id="rd-cur">0:00</span><div class="rd-bar" data-rd-seek><div id="rd-bar-fill" class="rd-bar-fill"></div></div><span id="rd-dur">0:00</span></div>'
        +'<p class="rd-tip">提示：点击任意意大利语单词可立即查义；带<span class="rd-hard-demo">暖色下划线</span>的是本单元新词与难点词。</p>'
        +'<div class="rd-lines">'+lines+'</div>'
      +'</article>'
      +'<section class="rd-section"><div class="rd-sec-head"><h3>本篇新词与难点词精讲</h3><span>'+h((t.notes||[]).length)+' 个重点词</span></div><div class="rd-notes-grid">'+notesHtml+'</div></section>'
      +'<section class="rd-section"><div class="rd-sec-head"><h3>本篇常见句式与核心表达</h3><span>'+h((t.patterns||[]).length)+' 组高频句式</span></div><div class="rd-pats-list">'+patternsHtml+'</div></section>'
      +(quizHtml?'<section class="rd-section rd-quiz-box"><div class="rd-sec-head"><h3>快速自测</h3><span>检查是否真正读懂</span></div>'+quizHtml+'<div class="rd-foot"><button class="'+(r.read?'outline-button':'primary-button')+'" data-rd-done>'+(r.read?'✓ 本篇已学完（点击取消）':'标记本篇已学完 ✓')+'</button></div></section>':'');
  }

  function renderKey(d){
    const rows=(d.key||[]).map(([it,zh],i)=>'<div class="rd-key-row">'
      +'<div><p class="rd-key-it">'+renderTokens(it,null)+'</p><p class="rd-key-zh">'+h(zh)+'</p></div>'
      +'<button class="audio-button" data-rd-say="'+h(it)+'" aria-label="朗读句子">🔊</button>'
      +'</div>').join('');
    return '<article class="rd-card"><div class="rd-head"><div><span class="rd-tag">UNIT '+String(d.unit).padStart(2,'0')+' 高频句式</span><h2>本单元核心实用句汇总</h2><p class="rd-sub">'+h(d.theme||'')+' · 点击任意单词可查义，点喇叭跟读。</p></div></div><div class="rd-key-list">'+rows+'</div></article>';
  }

  function render(state){
    lastState=state;
    const d=unitData(state.unit);
    const cnt=get('reading-count');if(cnt)cnt.textContent=String(d.texts.length);
    document.querySelectorAll('#reading [data-rd-tab]').forEach(b=>b.classList.toggle('active',b.dataset.rdTab===tab));
    const panel=get('reading-panel');
    if(!panel)return;
    panel.innerHTML=tab==='texts'?renderText(state,d):renderKey(d);
    if(tab==='texts')syncAudioUI();
  }

  function init(callbacks){
    cb=callbacks||{};
    const root=get('reading');if(!root)return;
    root.addEventListener('click',e=>{
      const state=cb.state?.()||lastState;if(!state)return;
      const d=unitData(state.unit),t=textOf(state);
      const tabBtn=e.target.closest('[data-rd-tab]');
      if(tabBtn){stop();tab=tabBtn.dataset.rdTab;render(state);return}
      const pick=e.target.closest('[data-rd-pick]');
      if(pick){stop();current[state.unit]=pick.dataset.rdPick;render(state);return}
      if(e.target.closest('[data-rd-play-mp3]')){togglePassageAudio(t);return}
      const sp=e.target.closest('[data-rd-rate]');
      if(sp){rate=Number(sp.dataset.rdRate)||1;rdAudio.playbackRate=rate;root.querySelectorAll('[data-rd-rate]').forEach(b=>b.classList.toggle('active',b===sp));return}
      const seek=e.target.closest('[data-rd-seek]');
      if(seek&&rdAudio.duration){
        const rect=seek.getBoundingClientRect(),ratio=Math.max(0,Math.min(1,(e.clientX-rect.left)/rect.width));
        rdAudio.currentTime=ratio*rdAudio.duration;syncAudioUI();return;
      }
      if(e.target.closest('[data-rd-all-zh]')){showZh=!showZh;render(state);return}
      const tog=e.target.closest('[data-rd-toggle]');
      if(tog&&t){const k=t.id+':'+tog.dataset.rdToggle;revealed.has(k)?revealed.delete(k):revealed.add(k);render(state);return}
      const say=e.target.closest('[data-rd-say]');
      if(say){if(window.ProntoAudio)window.ProntoAudio.speak(say.dataset.rdSay,false,say);return}
      const tok=e.target.closest('.rd-tok');
      if(tok){
        const p=tok.closest('[data-rd-idx]');
        const sent=p&&t?t.s[Number(p.dataset.rdIdx)]?.[0]:(tok.closest('.rd-key-it')?.textContent||'');
        openGloss(tok,sent,tab==='texts'?t:null);
        return;
      }
      const ans=e.target.closest('[data-rd-ans]');
      if(ans&&t){
        const [qi,oi]=ans.dataset.rdAns.split(':').map(Number);
        submitted.add(t.id+':'+qi);
        cb.commit?.('reading-quiz',{id:t.id,index:qi,choice:oi,correct:oi===t.q[qi][3]});
        render(cb.state?.()||state);return;
      }
      if(e.target.closest('[data-rd-done]')&&t){
        const cur=rec(state,t.id).read;
        cb.commit?.('reading-done',{id:t.id,done:!cur});
        render(cb.state?.()||state);return;
      }
    });
  }

  return{init,render,stop};
})();
