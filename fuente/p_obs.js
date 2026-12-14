/* ---- Guardar observaciones ---- */
function registrar(sids,cid,via,nota){
  const c=D.cat.find(x=>x.id===cid);if(!c||!sids.length)return;
  const d=new Date(),ms=t0?Date.now()-t0:0;t0=0;const cl=clase(),a=aula(cl.aula);
  const nuevos=sids.map(s=>({id:uid(),clase:cl.id,area:cl.area,al:s,inc:cid,txt:c.t,via,nota:nota||'',fecha:ymd(d),hora:hm(d),ts:Date.now(),ms,per:perI(a)}));
  D.inc.push(...nuevos);D.uso[cid]=(D.uso[cid]||0)+1;save();
  const al=alumnos(),nm=sids.map(s=>((al.find(x=>x.id===s)||{}).ap||'').split(' ')[0]).join(', ');
  toast(`<b>${esc(nm)}</b>: ${esc(c.t)}<small>${esc(areaS(cl))} · guardado por ${via}${ms?' en '+(ms/1000).toFixed(1).replace('.',',')+' s':''}</small>`,()=>{const ids=new Set(nuevos.map(x=>x.id));D.inc=D.inc.filter(x=>!ids.has(x.id));D.uso[cid]--;save();render()});
  closeSheet();render();
}
function toast(h,u){$('#tMsg').innerHTML=h;undo=u;$('#tUndo').hidden=!u;$('#toast').hidden=false;clearTimeout(tT);tT=setTimeout(()=>{$('#toast').hidden=true;undo=null},6000)}
function sheet(h){$('#sh').innerHTML=h;$('#sheet').hidden=false;$('#sh').scrollTop=0}
function closeSheet(){$('#sheet').hidden=true}

function hojaAlumno(sid,nota,pre){
  const s=alumnos().find(x=>x.id===sid);if(!s)return;
  sheet(`<h3>${esc(s.ap)}</h3><div class="sub">${esc(s.nom)} · ${esc(areaS(clase()))} · toque una observación para guardar</div>
  <input class="f" id="obQ" data-for="${sid}" placeholder="Buscar o escribir una observación nueva" value="${esc(pre||'')}" autocomplete="off" enterkeyhint="done">
  <div id="obNew"></div>
  <div class="incs" id="obL">${catOrd().map(c=>`<button class="ib ${c.pos?'pos':''}" data-i="${c.id}" data-for="${sid}">${esc(c.t)}</button>`).join('')}<button class="ib nw" id="obPlus">+ Nueva</button></div>
  <label for="nota">Nota (opcional, antes de tocar)</label><textarea id="nota" placeholder="Ej.: segunda vez en la semana">${esc(nota||'')}</textarea>
  <div class="row"><button class="btn sec" data-close>Cancelar</button></div>`);
  if(pre)obFiltrar();
}
/* filtra el catálogo mientras escribe y ofrece guardar lo escrito como observación nueva */
function obFiltrar(){const q=$('#obQ');if(!q)return;const t=q.value.trim(),n=norm(t),sid=q.dataset.for;
  document.querySelectorAll('#obL .ib[data-i]').forEach(b=>{b.hidden=!!n&&!norm(b.textContent).includes(n)&&!(D.cat.find(c=>c.id===b.dataset.i)||{k:''}).k.split(',').some(k=>norm(k).trim()&&n.includes(norm(k).trim()))});
  const igual=D.cat.find(c=>norm(c.t)===n);
  $('#obNew').innerHTML=t.length>=3&&!igual?`<div class="obn"><span>Guardar «${esc(t)}» como nueva y registrarla:</span><div class="row"><button class="btn" data-nw="0" data-for="${sid}">Por mejorar</button><button class="btn sec pos" data-nw="1" data-for="${sid}">Destacada</button></div><small>Se agrega sola al catálogo para la próxima vez.</small></div>`:''}
function catNueva(t,pos){t=t.trim().replace(/^./,x=>x.toUpperCase());const ex=D.cat.find(c=>norm(c.t)===norm(t));if(ex)return{c:ex,nuevo:false};
  const k=[...new Set(norm(t).replace(/[^a-z0-9ñ ]/g,' ').split(/\s+/).filter(w=>w.length>=4))].slice(0,5).join(', ');
  const c={id:'x'+uid(),t,k:k||norm(t),pos:!!pos,propia:1};D.cat.push(c);return{c,nuevo:true}}
function registrarNueva(sids,t,pos,via,nota){const r=catNueva(t,pos);save();registrar(sids,r.c.id,via,nota);
  if(r.nuevo){const u0=undo;toast($('#tMsg').innerHTML+'<small>Nueva en el catálogo: «'+esc(r.c.t)+'»</small>',()=>{u0&&u0();D.cat=D.cat.filter(x=>x.id!==r.c.id);save();render()})}}
function hojaQuien(cid,nota){
  const c=D.cat.find(x=>x.id===cid);
  sheet(`<h3>¿Quién?</h3><div class="sub">${esc(c.t)} · toque uno o varios alumnos</div>
  <div class="grid">${alumnos().map(s=>`<button class="st" data-pick="${s.id}"><b>${esc(s.ap.split(' ')[0])}</b><span>${esc(s.nom.split(' ')[0])}</span></button>`).join('')}</div>
  <div class="row"><button class="btn acc" id="okPick" data-c="${cid}" data-n="${esc(nota||'')}">Guardar</button><button class="btn sec" data-close>Cancelar</button></div>`);
}
function hojaElegir(cands,cid,nota){
  sheet(`<h3>¿Cuál de ellos?</h3><div class="sub">Hay varios alumnos con ese nombre</div>
  ${cands.map(s=>`<button class="opt" data-one="${s.id}" data-c="${cid||''}" data-n="${esc(nota||'')}"><b>${esc(s.ap)}</b><small>${esc(s.nom)}</small></button>`).join('')}
  <div class="row"><button class="btn sec" data-close>Cancelar</button></div>`);
}

/* ---- Entender una frase (voz o texto) ---- */
function entender(frase){
  const f=' '+norm(frase).replace(/[^a-z0-9ñ ]/g,' ').replace(/\s+/g,' ')+' ';
  const words=new Set(f.trim().split(' '));
  const al=alumnos(),grupos=[],usados=new Set();
  for(const w of words){
    if(w.length<3)continue;
    let m=al.filter(s=>norm(s.ap+' '+s.nom).split(/\s+/).includes(w));
    if(m.length>1){const p=m.filter(s=>norm(s.ap).split(/\s+/)[0]===w);if(p.length===1)m=p}
    if(m.length)grupos.push({w,m});
  }
  const elegidos=[],dudas=[];
  for(const g of grupos){
    if(g.m.length===1){if(!usados.has(g.m[0].id)){usados.add(g.m[0].id);elegidos.push(g.m[0].id)}}
    else{const r=g.m.filter(s=>grupos.some(o=>o!==g&&o.m.length===1&&o.m[0].id===s.id));if(!r.length)dudas.push(g.m)}
  }
  let best=null,bl=0;
  for(const c of D.cat){for(const k of c.k.split(',').map(x=>norm(x).trim()).filter(Boolean)){if(f.includes(' '+k)&&k.length>bl&&!(k==='hicieron'&&!f.includes('tarea')&&!f.includes('deberes'))){best=c;bl=k.length}}}
  if(!best)for(const c of D.cat){const t=norm(c.t);if(f.includes(' '+t+' ')){best=c}}
  return{sids:elegidos,dudas,cat:best};
}
function procesar(frase,via){
  frase=frase.trim();if(!frase)return;
  if(!t0)t0=Date.now();
  const r=entender(frase);
  $('#txt').value='';
  if(r.dudas.length&&!r.sids.length){hojaElegir(r.dudas[0],r.cat&&r.cat.id,frase);return}
  if(r.sids.length&&r.cat){registrar(r.sids,r.cat.id,via,frase);return}
  if(r.sids.length){const al=alumnos(),nm=new Set(r.sids.flatMap(id=>{const s=al.find(x=>x.id===id);return norm(s.ap+' '+s.nom).split(/\s+/)}));const resto=frase.split(/\s+/).filter(w=>!nm.has(norm(w).replace(/[^a-z0-9ñ]/g,''))).join(' ').trim();hojaAlumno(r.sids[0],frase,resto);return}
  if(r.cat){hojaQuien(r.cat.id,frase);return}
  toast(`No reconocí alumno ni observación en «${esc(frase)}»<small>Pruebe con el apellido y una palabra clave del catálogo</small>`);
}


$('#sheet').addEventListener('input',e=>{if(e.target.id==='obQ')obFiltrar()});
$('#sheet').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.id==='obPlus'){const q=$('#obQ');q.focus();q.scrollIntoView({block:'center'});return}
  if(b.dataset.nw!=null){const t=$('#obQ').value.trim();if(t.length<3)return;registrarNueva([b.dataset.for],t,b.dataset.nw==='1','toque',($('#nota')||{}).value);return}});
$('#sheet').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='obQ'){e.preventDefault();const v=[...document.querySelectorAll('#obL .ib[data-i]')].filter(b=>!b.hidden);if(v.length===1)v[0].click();else{const nb=document.querySelector('[data-nw="0"]');if(nb)nb.click()}}});
