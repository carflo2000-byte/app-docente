
/* ---- Prueba diagnóstica con matriz de respuestas (como el Excel de Refuerzo Escolar) ---- */
const PDR={ade:'Adecuada',par:'Parcial',ina:'Inadecuada',SR:'Sin respuesta'};
const PDC={ok:['Correcta','#1e7a4f'],ade:['Adecuada','#1e7a4f'],par:['Parcial','#d9a400'],mal:['Incorrecta','#c2185b'],ina:['Inadecuada','#c2185b'],nr:['No respondió','#9aa0a6']};
let pdTab='reg',pdSid=null;
const pdOf=c=>(D.pd||[]).filter(x=>x.clase===c.id);
const pdPts=(it,v)=>!v?null:it.clave?(v===it.clave?1:0):({ade:1,par:0.5,ina:0,SR:0})[v];
const pdCat=(it,v)=>!v?null:v==='SR'?'nr':it.clave?(v===it.clave?'ok':'mal'):v;
const ratioL=r=>{const t=D.cfg.cot;return r>=t[0]?'AD':r>=t[1]?'A':r>=t[2]?'B':'C'};
function pdCap(x,kid,sid){const r=(x.r||{})[sid]||{},its=x.items.filter(it=>it.cap===kid&&r[it.id]);if(!its.length)return null;return ratioL(its.reduce((s,it)=>s+pdPts(it,r[it.id]),0)/its.length)}
const PREV=0.6;
/* % de respuestas correctas o adecuadas sobre el total de preguntas (criterio MINEDU, Refuerzo Escolar) */
const pdPct=(x,sid)=>{const r=(x.r||{})[sid];if(!r||!Object.keys(r).length||!x.items.length)return null;return x.items.filter(it=>{const ct=pdCat(it,r[it.id]);return ct==='ok'||ct==='ade'}).length/x.items.length};
const pdPctC=(c,sid)=>{const v=pdOf(c).map(x=>pdPct(x,sid)).filter(v=>v!=null);return v.length?v.reduce((a,b)=>a+b,0)/v.length:null};
const pdN=(x,sid)=>x.items.filter(it=>((x.r||{})[sid]||{})[it.id]).length;
const pdEval=(x,al)=>al.filter(s=>pdN(x,s.id)>0);
const pdList=c=>pdOf(c).map(x=>{const al=aula(c.aula).al,n=al.filter(s=>pdN(x,s.id)===x.items.length).length;return`<button class="opt" data-pd="${x.id}"><b>${esc(x.tit)}</b><small>Prueba con matriz de respuestas · ${x.items.length} preguntas · ${n} de ${al.length} registrados · no suma al logro</small></button>`}).join('')+`<button class="btn sec" id="pdNew" style="margin:4px 0 10px">Nueva prueba diagnóstica</button>`;
const capT=(co,kid)=>{const k=capsAll(co).find(x=>x.id===kid);return k?k.t:''};

function renderPd(m){
  const x=(D.pd||[]).find(y=>y.id===pdId),c=clase();if(!x||x.clase!==c.id){pdId=null;renderEval(m);return}
  const a=aula(c.aula),al=a.al;if(!al.some(s=>s.id===pdSid))pdSid=al[0]&&al[0].id;
  const comps=[...new Set(x.items.map(it=>it.comp))],nOk=al.filter(s=>pdN(x,s.id)===x.items.length).length;
  const head=`<button class="back" id="pdBack">← Evaluar · Unidad 0</button><h2 style="font-size:19px">${esc(x.tit)}</h2>
  <div class="hint">${esc(areaN(c))} · ${esc(aulaNom(a))} · ${x.items.length} preguntas · ${nOk} de ${al.length} registrados. Es línea base: no suma al logro ni va al SIAGIE.</div>
  <div class="seg2"><button class="${pdTab==='reg'?'on':''}" data-pdtab="reg">Registro de respuestas</button><button class="${pdTab==='mat'?'on':''}" data-pdtab="mat">Matriz</button></div>`;
  if(pdTab==='mat'){
    m.innerHTML=head+`<div class="hint">Cada pregunta indica la competencia, la capacidad y el desempeño que evalúa. Con alternativa (A, B, C o D) se corrige sola; sin alternativa se califica Adecuada, Parcial o Inadecuada.</div>
    <div class="scroll"><table class="pdm"><thead><tr><th>Pregunta</th><th>Situación</th><th>Comp.</th><th>Cap.</th><th>Desempeño</th><th>Alt.</th><th></th></tr></thead><tbody>${x.items.map(it=>`<tr><td><b>${esc(it.cod)}</b></td><td>${esc(it.sit||'')}</td><td>${esc(cS(it.comp))}</td><td title="${esc(capT(it.comp,it.cap))}">C${capIdx(it.comp,it.cap)}</td><td>${esc(it.des||'')}</td><td>${it.clave||'<span class="mini">rúbrica</span>'}</td><td><button class="mini lnk" data-pdedit="${it.id}">Editar</button></td></tr>`).join('')}</tbody></table></div>
    <div class="row"><button class="btn" id="pdAdd">Agregar pregunta</button><button class="btn sec" id="pdPaste">Pegar matriz desde Excel</button></div>
    <div class="row"><button class="btn sec" id="pdRen">Cambiar título</button><button class="btn sec" id="pdDel">Eliminar prueba</button></div>`;return}
  const s=al.find(y=>y.id===pdSid),r=(x.r[pdSid]=x.r[pdSid]||{}),i=al.indexOf(s);
  const caps=comps.flatMap(co=>[...new Set(x.items.filter(it=>it.comp===co).map(it=>it.cap))].map(k=>({co,k})));
  m.innerHTML=head+`<div class="sel"><select id="pdS" aria-label="Estudiante">${al.map((y,j)=>`<option value="${y.id}" ${y.id===pdSid?'selected':''}>${j+1}. ${esc(y.ap)}, ${esc(y.nom)}${pdN(x,y.id)===x.items.length?' ✓':''}</option>`).join('')}</select></div>
  <div class="hint">Toque la alternativa que marcó el estudiante. Se guarda sola y se corrige con la matriz.</div>
  ${comps.map(co=>`<h4>${esc(cN(co,a.niv))}</h4>${x.items.filter(it=>it.comp===co).map(it=>{const v=r[it.id],ct=pdCat(it,v),op=it.clave?['A','B','C','D','SR']:['ade','par','ina','SR'];return`<div class="pdi"><div class="pdq"><b>${esc(it.cod)}</b> <span class="mini">C${capIdx(co,it.cap)} · ${esc(it.des||'')}</span>${ct?`<span class="pdc" style="color:${PDC[ct][1]}">${PDC[ct][0]}</span>`:''}</div><div class="pdo">${op.map(o=>`<button class="${v===o?'on':''} ${o==='SR'?'sr':''}" data-pda="${it.id}|${o}">${it.clave?(o==='SR'?'Sin resp.':o):(o==='SR'?'Sin resp.':PDR[o])}</button>`).join('')}</div></div>`}).join('')}`).join('')}
  <div class="comp"><div class="mini">Resultado diagnóstico de ${esc(s.ap.split(' ')[0])} por capacidad</div><table class="cap"><tbody>${caps.map(({co,k})=>{const l=pdCap(x,k,pdSid);return`<tr><td>${esc(cS(co))} · C${capIdx(co,k)}. ${esc(capT(co,k))}</td><td>${lvB(l)}</td></tr>`}).join('')}</tbody></table></div>
  <div class="row"><button class="btn" id="pdNext">${i<al.length-1?'Registrar y siguiente estudiante':'Terminar'}</button><button class="btn sec" id="pdClr">Borrar respuestas</button></div>`;
}

/* gráficos y reporte de la prueba, dentro de Registro > Diagnóstico */
function pdStats(x,al,filt){const f={},ev=pdEval(x,al);let n=0;x.items.filter(filt).forEach(it=>ev.forEach(s=>{const ct=pdCat(it,(x.r[s.id]||{})[it.id]||'SR');f[ct]=(f[ct]||0)+1;n++}));return{f,n}}
const pdBar=(lab,st)=>{const ks=Object.keys(PDC).filter(k=>st.f[k]);return`<div class="pdb"><div class="pdl">${lab}</div><div class="pdbar">${ks.map(k=>{const p=Math.round(st.f[k]*100/st.n);return`<i style="width:${st.f[k]*100/st.n}%;background:${PDC[k][1]}" title="${PDC[k][0]}: ${p} %">${p>=9?p+' %':''}</i>`}).join('')}</div></div>`};
function pdReport(c){
  const a=aula(c.aula),al=a.al;return pdOf(c).map(x=>{const ev=pdEval(x,al),comps=[...new Set(x.items.map(it=>it.comp))];
  if(!ev.length)return`<h4>${esc(x.tit)}</h4><div class="mini">Aún no hay respuestas registradas.</div>`;
  const used=new Set();x.items.forEach(it=>used.add(pdCat(it,'SR')));ev.forEach(s=>x.items.forEach(it=>{const ct=pdCat(it,(x.r[s.id]||{})[it.id]||'SR');used.add(ct)}));
  return`<h4>${esc(x.tit)}: resultados por competencia</h4>
  <div class="est pdg"><div class="mini" style="margin-bottom:6px">Porcentaje de respuestas · ${ev.length} estudiantes evaluados</div>
  ${comps.map(co=>pdBar(`<b>${esc(cS(co))}</b>`,pdStats(x,al,it=>it.comp===co))).join('')}
  <div class="mini" style="margin:10px 0 6px">Porcentaje de respuestas por capacidad</div>
  ${comps.flatMap(co=>[...new Set(x.items.filter(it=>it.comp===co).map(it=>it.cap))].map(k=>pdBar(`${esc(cS(co))} · C${capIdx(co,k)}. ${esc(capT(co,k))}`,pdStats(x,al,it=>it.cap===k)))).join('')}
  <div class="pdlg">${Object.keys(PDC).filter(k=>used.has(k)).map(k=>`<span><i style="background:${PDC[k][1]}"></i>${PDC[k][0]}</span>`).join('')}</div></div>
  <details><summary>Detalle por pregunta</summary><div class="scroll"><table class="est2"><thead><tr><th>Pregunta</th><th>Cap.</th>${['ok','mal','ade','par','ina','nr'].filter(k=>used.has(k)).map(k=>`<th>${PDC[k][0]}</th>`).join('')}</tr></thead><tbody>${x.items.map(it=>{const st=pdStats(x,al,y=>y===it);return`<tr><td>${esc(it.cod)}</td><td>${esc(cS(it.comp))} C${capIdx(it.comp,it.cap)}</td>${['ok','mal','ade','par','ina','nr'].filter(k=>used.has(k)).map(k=>`<td>${st.f[k]?Math.round(st.f[k]*100/st.n)+' %':''}</td>`).join('')}</tr>`}).join('')}</tbody></table></div></details>`}).join('');
}
function gestRow(c){const d=diagData(c),a=d.a,hp=pdOf(c).length,ev=d.R.filter(r=>hp?r.pc!=null:r.g).length,prev=d.R.filter(r=>r.ref).length;return{a,ev,prev}}
function gestHTML(c){if(!esRef(c))return'';const{a,ev,prev}=gestRow(c);return`<h4>Información para reportar la prueba diagnóstica · Refuerzo Escolar</h4>
  <div class="scroll"><table class="est2"><thead><tr><th>Código modular I.E.</th><th>Grado</th><th>Sección</th><th>N.° evaluados en ${esc(areaN(c))}</th><th>N.° previo al grado</th></tr></thead><tbody><tr><td><input id="cmod" inputmode="numeric" value="${esc(a.cm||'')}" placeholder="Escriba" style="width:96px"></td><td>${a.gr}.°</td><td>${esc(a.sec)}</td><td>${ev}</td><td>${prev}</td></tr></tbody></table></div>
  <div class="mini">${pdOf(c).length?'«Previo al grado»: responde correcta o adecuadamente menos del 60 % del total de preguntas. «En el grado»: 60 % o más. Son los que se sugieren para Refuerzo Escolar.':'Sin prueba registrada se usa el resultado B o C del área.'}</div>`}

/* pegar la hoja MATRIZ: Pregunta, Situación, Competencia, Capacidad, Desempeño, Alternativa */
const nrm=t=>String(t||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z ]/g,' ').replace(/\s+/g,' ').trim();
function pdParse(c,txt){const a=aula(c.aula),cs=compsOf(c),out=[],bad=[];
  txt.split(/\r?\n/).map(l=>l.split('\t')).filter(r=>r.join('').trim()).forEach(r=>{if(nrm(r[0])==='pregunta')return;
    const cn=nrm(r[2]),co=cs.find(x=>{const t=nrm(cN(x,a.niv));return t&&(t.startsWith(cn.slice(0,28))||cn.startsWith(t.slice(0,28)))});
    if(!co){bad.push(r[0]);return}
    const kn=nrm(r[3]),k=capsAll(co).find(y=>{const t=nrm(y.t);return t.startsWith(kn.slice(0,22))||kn.startsWith(t.slice(0,22))})||capsAll(co)[0];
    const al=String(r[5]||'').trim().toUpperCase();out.push({id:uid(),cod:String(r[0]).trim(),sit:String(r[1]||'').trim(),comp:co,cap:k.id,des:String(r[4]||'').trim(),clave:/^[A-D]$/.test(al)?al:''})});
  return{out,bad}}

function pdItemSheet(x,it){const c=clase(),cs=compsOf(c),co=it?it.comp:cs[0];
  sheet(`<h3>${it?'Editar pregunta':'Agregar pregunta'}</h3>
  <label for="piC">Pregunta</label><input id="piC" value="${esc(it?it.cod:'P'+(x.items.length+1))}">
  <label for="piS">Situación o texto</label><input id="piS" value="${esc(it?it.sit:'')}">
  <label for="piCo">Competencia</label><select id="piCo">${cs.map(y=>`<option value="${y}" ${y===co?'selected':''}>${esc(cS(y))}</option>`).join('')}</select>
  <label for="piK">Capacidad</label><select id="piK">${capsAll(co).map((k,j)=>`<option value="${k.id}" ${it&&it.cap===k.id?'selected':''}>C${j+1}. ${esc(k.t)}</option>`).join('')}</select>
  <label for="piD">Desempeño</label><input id="piD" value="${esc(it?it.des:'')}">
  <label for="piA">Alternativa correcta</label><select id="piA">${['','A','B','C','D'].map(o=>`<option value="${o}" ${(it?it.clave:'A')===o?'selected':''}>${o||'Sin alternativa (Adecuada, Parcial, Inadecuada)'}</option>`).join('')}</select>
  <div class="row"><button class="btn" id="piOk" data-it="${it?it.id:''}">Guardar</button>${it?`<button class="btn sec" id="piDel" data-it="${it.id}">Quitar</button>`:''}<button class="btn sec" data-close>Cancelar</button></div>`)}

const pdCur=()=>(D.pd||[]).find(y=>y.id===pdId);
document.getElementById('main').addEventListener('click',e=>{
  const t=e.target,b=t.closest('button');if(!b)return;const c=clase();
  if(b.dataset.pd){pdId=b.dataset.pd;pdTab='reg';pdSid=null;render();scrollTo(0,0);return}
  if(b.id==='pdNew'){const x={id:uid(),clase:c.id,tit:'Evaluación diagnóstica de entrada · '+areaN(c),items:[],r:{}};D.pd.push(x);save();pdId=x.id;pdTab='mat';render();return}
  if(b.id==='pdBack'){pdId=null;render();return}
  const x=pdCur();if(!x)return;
  if(b.dataset.pdtab){pdTab=b.dataset.pdtab;render();return}
  if(b.dataset.pda){const[iid,o]=b.dataset.pda.split('|'),r=x.r[pdSid]=x.r[pdSid]||{};if(r[iid]===o)delete r[iid];else r[iid]=o;save();const y=scrollY;render();scrollTo(0,y);return}
  if(b.id==='pdNext'){const al=aula(c.aula).al,i=al.findIndex(s=>s.id===pdSid),n=pdN(x,pdSid);toast(`${n} de ${x.items.length} respuestas registradas`);if(i<al.length-1){pdSid=al[i+1].id;render();scrollTo(0,0)}else{pdId=null;render()}return}
  if(b.id==='pdClr'){const old=x.r[pdSid];delete x.r[pdSid];save();render();undo=()=>{x.r[pdSid]=old;save();render()};toast('Respuestas borradas');return}
  if(b.id==='pdAdd'){pdItemSheet(x,null);return}
  if(b.dataset.pdedit){pdItemSheet(x,x.items.find(it=>it.id===b.dataset.pdedit));return}
  if(b.id==='pdPaste'){sheet(`<h3>Pegar matriz desde Excel</h3><div class="sub">Copie en Excel las columnas Pregunta, Situación, Competencia, Capacidad, Desempeño y Alternativa (como la hoja MATRIZ) y péguelas aquí.</div><textarea id="pdTx" style="min-height:180px" placeholder="P1	Texto 1	Lee diversos tipos de textos…	Obtiene información…	Identifica información explícita	B"></textarea><div class="row"><button class="btn" id="pdTxOk">Agregar preguntas</button><button class="btn sec" data-close>Cancelar</button></div>`);return}
  if(b.id==='pdRen'){sheet(`<h3>Título de la prueba</h3><input id="pdT" value="${esc(x.tit)}"><div class="row"><button class="btn" id="pdTOk">Guardar</button><button class="btn sec" data-close>Cancelar</button></div>`);return}
  if(b.id==='pdDel'){const i=D.pd.indexOf(x);D.pd.splice(i,1);save();pdId=null;render();undo=()=>{D.pd.splice(i,0,x);save();render()};toast('Prueba eliminada');return}
});
document.getElementById('main').addEventListener('change',e=>{const t=e.target;
  if(t.id==='pdS'){pdSid=t.value;render();return}
  if(t.id==='cmod'){const c=D.clases.find(x=>x.id===regCl)||clase();aula(c.aula).cm=t.value.trim();save();toast('Código modular guardado')}
});
document.getElementById('sheet').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const x=pdCur();if(!x)return;
  if(b.id==='piOk'){const cod=$('#piC').value.trim();if(!cod){toast('Escriba el código de la pregunta');return}
    const v={cod,sit:$('#piS').value.trim(),comp:$('#piCo').value,cap:$('#piK').value,des:$('#piD').value.trim(),clave:$('#piA').value};
    const it=x.items.find(y=>y.id===b.dataset.it);if(it){if(it.clave!==v.clave)Object.values(x.r).forEach(r=>delete r[it.id]);Object.assign(it,v)}else x.items.push({id:uid(),...v});save();closeSheet();render();return}
  if(b.id==='piDel'){x.items=x.items.filter(y=>y.id!==b.dataset.it);save();closeSheet();render();return}
  if(b.id==='pdTxOk'){const{out,bad}=pdParse(clase(),$('#pdTx').value);x.items.push(...out);save();closeSheet();render();toast(`${out.length} preguntas agregadas${bad.length?`<small>${bad.length} sin competencia reconocida: ${esc(bad.slice(0,4).join(', '))}</small>`:''}`);return}
  if(b.id==='pdTOk'){const v=$('#pdT').value.trim();if(v){x.tit=v;save()}closeSheet();render();return}
});
document.getElementById('sheet').addEventListener('change',e=>{if(e.target.id==='piCo'){const co=e.target.value;$('#piK').innerHTML=capsAll(co).map((k,j)=>`<option value="${k.id}">C${j+1}. ${esc(k.t)}</option>`).join('')}});
