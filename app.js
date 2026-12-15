const art = [`<svg viewBox="0 0 580 280" aria-hidden="true">
          <rect width="580" height="280" fill="#f6d7a4"/>
          <rect y="210" width="580" height="70" fill="#e2b57a"/>
          <rect x="390" y="28" width="130" height="210" rx="6" fill="#8d5a32"/>
          <rect x="404" y="42" width="102" height="182" rx="4" fill="#c9844a"/>
          <circle cx="492" cy="140" r="7" fill="#f2d27a"/>
          <ellipse cx="250" cy="214" rx="92" ry="16" fill="#d7a56a" opacity=".55"/>
          <!-- cat -->
          <ellipse cx="230" cy="168" rx="62" ry="48" fill="#3f3a36"/>
          <circle cx="268" cy="122" r="40" fill="#3f3a36"/>
          <polygon points="238,96 248,62 266,94" fill="#3f3a36"/>
          <polygon points="278,92 300,60 306,100" fill="#3f3a36"/>
          <polygon points="246,92 252,74 260,94" fill="#e7b7a4"/>
          <polygon points="286,90 296,72 300,96" fill="#e7b7a4"/>
          <ellipse cx="256" cy="124" rx="6" ry="8" fill="#f4e7b0"/>
          <ellipse cx="282" cy="124" rx="6" ry="8" fill="#f4e7b0"/>
          <circle cx="257" cy="126" r="3" fill="#2a241c"/>
          <circle cx="283" cy="126" r="3" fill="#2a241c"/>
          <path d="M262 140 Q270 148 278 140" stroke="#f0c2b0" stroke-width="3" fill="none"/>
          <path d="M176 176 Q130 150 150 118" stroke="#3f3a36" stroke-width="14" fill="none" stroke-linecap="round"/>
          <!-- paw pointing at door -->
          <path d="M286 168 Q350 150 392 132" stroke="#3f3a36" stroke-width="16" fill="none" stroke-linecap="round"/>
          <circle cx="400" cy="128" r="12" fill="#3f3a36"/>
          </svg>`,`<svg viewBox="0 0 580 280" aria-hidden="true">
          <rect width="580" height="280" fill="#d7e6f1"/>
          <rect y="214" width="580" height="66" fill="#c3d5e2"/>
          <circle cx="168" cy="108" r="46" fill="#f0c7a4"/>
          <path d="M122 100 Q168 52 214 100" fill="#5c4636"/>
          <circle cx="154" cy="110" r="4" fill="#2a241c"/>
          <circle cx="184" cy="110" r="4" fill="#2a241c"/>
          <path d="M156 128 Q168 138 182 128" stroke="#b56b5a" stroke-width="3" fill="none"/>
          <path d="M128 154 Q168 146 210 154 L222 230 L112 230 Z" fill="#3d6f8f"/>
          <circle cx="390" cy="112" r="46" fill="#e7b892"/>
          <path d="M348 98 Q392 58 436 104 Q420 78 348 98" fill="#2f2a28"/>
          <circle cx="376" cy="114" r="4" fill="#2a241c"/>
          <circle cx="406" cy="114" r="4" fill="#2a241c"/>
          <path d="M378 132 Q392 140 406 132" stroke="#b56b5a" stroke-width="3" fill="none"/>
          <path d="M350 158 Q390 148 432 158 L444 230 L338 230 Z" fill="#c46b4a"/>
          <!-- speech bubble -->
          <rect x="214" y="28" width="250" height="58" rx="16" fill="#fff"/>
          <polygon points="250,84 238,108 278,84" fill="#fff"/>
          <text x="260" y="66" font-size="29" fill="#254367">Tu crois ?</text></svg>`,`<svg viewBox="0 0 580 280" aria-hidden="true">
          <rect width="580" height="280" fill="#d9dcc0"/>
          <rect y="210" width="580" height="70" fill="#adb98e"/>
          <ellipse cx="250" cy="214" rx="92" ry="16" fill="#d7a56a" opacity=".55"/>
          <!-- cat -->
          <ellipse cx="230" cy="168" rx="62" ry="48" fill="#3f3a36"/>
          <circle cx="268" cy="122" r="40" fill="#3f3a36"/>
          <polygon points="238,96 248,62 266,94" fill="#3f3a36"/>
          <polygon points="278,92 300,60 306,100" fill="#3f3a36"/>
          <polygon points="246,92 252,74 260,94" fill="#e7b7a4"/>
          <polygon points="286,90 296,72 300,96" fill="#e7b7a4"/>
          <ellipse cx="256" cy="124" rx="6" ry="8" fill="#f4e7b0"/>
          <ellipse cx="282" cy="124" rx="6" ry="8" fill="#f4e7b0"/>
          <circle cx="257" cy="126" r="3" fill="#2a241c"/>
          <circle cx="283" cy="126" r="3" fill="#2a241c"/>
          <path d="M262 140 Q270 148 278 140" stroke="#f0c2b0" stroke-width="3" fill="none"/>
          <path d="M176 176 Q130 150 150 118" stroke="#3f3a36" stroke-width="14" fill="none" stroke-linecap="round"/>
          <!-- paw pointing at door -->
          <path d="M286 168 Q350 150 392 132" stroke="#3f3a36" stroke-width="16" fill="none" stroke-linecap="round"/>
          <circle cx="400" cy="128" r="12" fill="#3f3a36"/>
          <ellipse cx="451" cy="214" rx="91" ry="15" fill="#929f77"/>
<path d="M383 88 Q315 211 450 211 Q585 211 517 88Z" fill="#eafffb" stroke="#fff" stroke-width="7"/>
<path d="M375 119 Q450 137 525 119 Q552 203 450 203 Q348 203 375 119" fill="#83ccc7"/>
<path d="M493 158l24 -18v36z" fill="#de623b"/><ellipse cx="458" cy="158" rx="40" ry="23" fill="#f78443"/><circle cx="436" cy="154" r="5"/><g fill="white"><circle cx="417" cy="131" r="6"/><circle cx="428" cy="111" r="9"/></g></svg>`]
const main = document.querySelector('main')
const key = 'subjonctif.progress.v1'
let progress = {}
let saved = true
try {
  const data = JSON.parse(localStorage.getItem(key))
  if (data && typeof data === 'object' && !Array.isArray(data)) progress = data
} catch { saved = false }
const titles = ['Où faut-il le subjonctif ?', 'Образование', 'Исключения', 'Итоговое']
const hints = ['Распределите выражения по двум корзинам.', 'Выберите основу, затем окончание.', 'Найдите ошибку и выберите замену.', 'Заполните пропуски в письме.']
const bins = ['Нужен subjonctif','Не нужен']
const phrase = (person,verb) => (person==='je' && /^[ae]/.test(verb) ? 'que j’' : (person.startsWith('i')?'qu’':'que ')+person+' ')+verb
const tasks = levels.map((_,l)=>[
  triggers[l].map(([label,example,why])=>[label.replace(/^\+/,''),bins[+!label.startsWith('+')],null,why,example]),
  forms[l].map(([verb,p,a,b,other],i)=>[verb+' · '+p,a+b,other,'Основа '+a+'- и окончание -'+b+'.',examples[l][i],a,b]),
  errors[l].map(([line,bad,good,why])=>[line.replace('*',bad),good,bad,why,line.replace('*',good)]),
  Array.from(letters[l].matchAll(/\[([^\]]+)\]/g),m=>['',...m[1].split('|')]).concat(extra[l],translations[l])
])
function count(prefix='') {
  const ids = tasks.flatMap((blocks,l)=>blocks.flatMap((items,b)=>items.map((_,i)=>l+'-'+b+'-'+i))).filter(id=>id.startsWith(prefix))
  return ids.filter(id=>progress[id]).length+' / '+ids.length
}
function update(){
  document.querySelector('#score').textContent='Решено '+count()
  document.querySelector('#storage').textContent=saved?'Прогресс хранится только в этом браузере.':'Сохранение недоступно. Прогресс виден до перезагрузки.'
}
function save(){
  try { localStorage.setItem(key,JSON.stringify(progress)) } catch { saved=false }
  update()
}
document.querySelector('#reset').onclick=()=>{
  if(confirm('Сбросить результаты всех уровней?')){progress={};save();render()}
}
function theory(l){
  const table=tables.slice(0,l+1).join('\n').split('\n').map(line=>'<tr>'+line.split(' ').map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')
  return `<details class="paper"><summary>Правила и таблица форм</summary>${rules[l].split('\n').map(t=>'<p>'+t+'</p>').join('')}
  <h2>Subjonctif présent</h2>У большинства глаголов уберите -ent у формы ils в présent и добавьте -e, -es, -e, -ent для je, tu, il, ils. Для nous и vous обычно берите формы imparfait (окончания -ions, -iez). Сравните ils prennent → que je prenne и nous prenons → que nous prenions. Особые формы сверяйте по таблице.
  <div class="scroll"><table><tr><th>Infinitif</th>${persons.map(p=>'<th>'+p+'</th>').join('')}</tr>${table}</table></div></details>`
}
function deck(l,b){
  const list=b===3?tasks[l].slice(0,3).map((arr,i)=>[arr[i],i]):tasks[l][b].map(t=>[t,b])
  let n=0
  const area=main.querySelector('.deck')
  function show(){
    const [[q,a,,why,example],kind]=list[n]
    const answer=kind===1?phrase(q.split(' · ')[1],a):a
    area.innerHTML=`<button class="flip" aria-pressed="false"><span class="inner"><span class="face">${art[kind===0?(a===bins[0]?0:1):2]}<strong>${q}</strong><small>Нажмите, чтобы перевернуть</small></span><span class="face back" aria-hidden="true"><strong>${answer}</strong>${example}<small>${why}</small></span></span></button>
    <div class="controls"><button>Назад</button>${n+1} / ${list.length}<button>Далее</button></div>`
    const [card,prev,next]=area.querySelectorAll('button')
    card.onclick=()=>{
      const on=card.classList.toggle('turned')
      card.setAttribute('aria-pressed',on)
      card.querySelector('.face').setAttribute('aria-hidden',on)
      card.querySelector('.back').setAttribute('aria-hidden',!on)
    }
    prev.onclick=()=>{n=(n+list.length-1)%list.length;show();area.querySelector('.controls button').focus()}
    next.onclick=()=>{n=(n+1)%list.length;show();area.querySelector('.controls button:last-child').focus()}
  }
  show()
}
function exercise(l,b){
  const items=tasks[l][b]
  const prefix=l+'-'+b+'-'
  let j=0
  const letter=(b===3?letters[l]:'').replace(/\[[^\]]+\]/g,()=>{
    const i=j++, [,good,bad]=items[i]
    return `<select aria-label="Пропуск ${j}"><option value="">${j}. …</option>${(i%3===1?[good,bad]:[bad,good]).map(v=>'<option>'+v+'</option>').join('')}</select><span role="status"></span>`
  })
  const gaps=j
  const follow=(b===3?items.slice(gaps):[]).map(([q],k)=>{
    const heading=k===extra[l].length?'Выберите перевод':k===0?(l===1?'Выберите форму':'Subjonctif passé'):l===2&&k===8?'Определите роль ne':''
    return (heading?'<h2>'+heading+'</h2>':'')+'<article class="paper"><h2>'+q+'</h2><div class="choices"></div><div role="status"></div></article>'
  }).join('')
  const speaking=l===1?'<details class="paper"><summary>Проблема и совет</summary>Je dors mal avant les examens. Дайте пять советов, используя il faut que, je doute que, bien que, pour que, avant que. Сравните с примером.<details><summary>Показать ключи</summary>Il faut que tu te reposes. Je doute que le café puisse t’aider. Bien que tu sois occupé, fais une pause. Éteins ton téléphone pour que personne ne te dérange. Prépare ton sac avant que la nuit tombe.</details></details>':''
  const tips=l===2?'<details class="paper"><summary>Типичные ошибки</summary><table><tr><th>Ошибка</th><th>Исправление</th></tr><tr><td>bien qu’il est</td><td>bien qu’il soit</td></tr><tr><td>même s’il soit</td><td>même s’il est</td></tr><tr><td>qu’elles soient arrivé</td><td>qu’elles soient arrivées</td></tr></table></details>':''
  main.innerHTML+=`<h1>${titles[b]}</h1><p>${hints[b]} <b id="local"></b></p><button id="jump">${b===3?'К повторению':'К флешкартам'}</button>
  ${b===3?'<article class="paper letter">'+letter+'</article>'+follow:items.map(([q],i)=>`<article class="paper"><small>${i+1} / ${items.length}</small><h2>${q}</h2><div class="choices"></div><div role="status"></div></article>`).join('')}
  <details class="paper"><summary>Показать ключи</summary><ol>${items.map(([,a,,why,ex])=>'<li>'+a+' — '+(ex||why)+'</li>').join('')}</ol></details>
  ${b===3?speaking+tips:''}<h2>${b===3?'Повторение':'Флешкарты'}</h2><div class="deck"></div>
  <a class="next" href="#${levels[l].toLowerCase()}${b<3?'/'+(b+2):''}">${titles[b+1]||'К уровню'} →</a>`
  const articles=main.querySelectorAll('article')
  const selects=main.querySelectorAll('select')
  const local=main.querySelector('#local')
  local.textContent=count(prefix)
  items.forEach(([,a,bad,why,ex,stem,end],i)=>{
    const id=prefix+i
    const gap=b===3 && i<gaps
    const box=gap?selects[i]:articles[b===3?i-gaps+1:i]
    const status=gap?box.nextElementSibling:box.querySelector('[role=status]')
    function check(value){
      const ok=value===a
      status.textContent=(ok?'Верно. ':'Попробуйте ещё раз. ')+why+(ok&&ex?' '+ex:'')
      status.className=ok?'right':'wrong'
      if(ok){
        progress[id]=true
        if(gap){box.value=a;box.disabled=true}
        else box.querySelector('.choices').textContent=a
        save()
        local.textContent=count(prefix)
      }
    }
    if(progress[id]) return check(a)
    if(gap){box.onchange=()=>box.value?check(box.value):status.textContent='';return}
    const choices=box.querySelector('.choices')
    function buttons(values,action){
      values.forEach(v=>{
        const btn=document.createElement('button')
        btn.textContent=v
        btn.onclick=()=>action(v,btn)
        choices.append(btn)
      })
    }
    if(b===1){
      let part=''
      buttons(i%2?[bad,stem]:[stem,bad],(v,btn)=>{
        part=v
        choices.querySelectorAll('button').forEach(el=>el.classList.toggle('chosen',el===btn))
        status.className=''
        status.textContent=v+'…'
      })
      choices.append(' + ')
      buttons(['e','es','ions','iez','ent'],v=>part?check(part+v):status.textContent='Сначала выберите основу.')
    } else buttons(b===0?bins:i%3===0?[a,bad]:[bad,a],check)
  })
  deck(l,b)
  main.querySelector('#jump').onclick=()=>main.querySelector('.flip').focus()
}
function render(){
  const [route,num]=location.hash.slice(1).split('/')
  const l=levels.indexOf(route.toUpperCase()), b=Number(num)-1
  update()
  if(l<0){
    main.innerHTML=`<small>Французская грамматика</small><h1>Le subjonctif</h1><p>Выберите уровень, чтобы разобрать правила и потренироваться.</p>
    <div class="grid">${levels.map((level,i)=>`<a class="tile" href="#${level.toLowerCase()}">${art[i]}<div><strong>${level} <span>→</span></strong><p>${descriptions[i]}</p><small>Решено ${count(i+'-')}</small></div></a>`).join('')}</div>`
  }else{
    const base=levels[l].toLowerCase()
    main.innerHTML=`<a href="#">Все уровни</a> / <a href="#${base}">${levels[l]}</a>`
    if(titles[b]) exercise(l,b)
    else main.innerHTML+=`<h1>${levels[l]} · Le subjonctif</h1>${theory(l)}${titles.map((t,i)=>`<a class="paper block" href="#${base}/${i+1}"><b>0${i+1}</b><div><h2>${t}</h2>${hints[i]} ${i<3?'Флешкарты':'Повторение'}</div><small>${count(l+'-'+i+'-')}</small></a>`).join('')}`
  }
  window.scrollTo(0,0)
}
window.onhashchange=render
render()
