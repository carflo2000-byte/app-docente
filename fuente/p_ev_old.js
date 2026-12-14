/* ---- Eventos ---- */
$('#seg').onclick=e=>{const b=e.target.closest('button');if(b){mode=b.dataset.m;actId=null;render()}};
$('#nav').onclick=e=>{const b=e.target.closest('button');if(b){view=b.dataset.v;if(view==='registro')regCl=D.clase;actId=null;closeSheet();render()}};
$('#ctx').onclick=()=>{
  const w=new Date().getDay();
  sheet(`<h3>¿Qué clase?</h3><div class="sub">Las de hoy primero</div>${[...D.clases].sort((a,b)=>(b.dias.includes(w)-a.dias.includes(w))||a.ini.localeCompare(b.ini)).map(c=>{const a=aula(c.aula);return`<button class="opt ${c.id===D.clase?'on':''}" data-cl="${c.id}"><b>${esc(aulaNom(a))} · ${esc(areaN(c))}</b><small>${esc(ctxLine(c))} · ${c.ini}–${c.fin}${c.dias.includes(w)?' · hoy':''}</small></button>`}).join('')}<div class="row"><button class="btn sec" data-close>Cancelar</button></div>`);
};
$('#main').onclick=e=>{
  const s=e.target.closest('[data-s]');
  if(s){const id=s.dataset.s;
    if(mode==='asis'){const A=asis();A[id]=!A[id]?'F':A[id]==='F'?'T':'';if(!A[id])delete A[id];save();render();return}
    if(mode==='ev'){hojaEval(id);return}
    t0=Date.now();hojaAlumno(id);return}
  const ac=e.target.closest('[data-act]');if(ac){actId=ac.dataset.act;render();$('#main').scrollTop=0;return}
  if(e.target.id==='actBack'||e.target.id==='actBack2'){actId=null;render();return}
  const mk=e.target.closest('[data-mk]');if(mk){const x=D.act.find(a=>a.id===actId);if(!x)return;const[sid,kid]=mk.dataset.mk.split('|');x.m[sid]=x.m[sid]||{};const v=x.m[sid][kid];if(!v)x.m[sid][kid]='s';else if(v==='s')x.m[sid][kid]='n';else delete x.m[sid][kid];save();const nv=x.m[sid][kid]||'';mk.className='ck '+nv;mk.textContent=nv==='s'?'Sí':nv==='n'?'No':'';return}
  const fl=e.target.closest('[data-fill]');if(fl){const x=D.act.find(a=>a.id===actId);if(!x)return;const kid=fl.dataset.fill,ch=[];alumnos().forEach(s=>{x.m[s.id]=x.m[s.id]||{};if(!x.m[s.id][kid]){x.m[s.id][kid]='s';ch.push(s.id)}});save();render();toast(`${ch.length} marcados con Sí`,()=>{ch.forEach(id=>delete x.m[id][kid]);save();render()});return}
  const ao=e.target.closest('[data-aob]');if(ao){const x=D.act.find(a=>a.id===actId),s=alumnos().find(y=>y.id===ao.dataset.aob);if(!x||!s)return;sheet(`<h3>${esc(s.ap)}, ${esc(s.nom)}</h3><div class="sub">${esc(x.tit)}</div><label for="aObT">Observación</label><textarea id="aObT" data-aid="${x.id}" data-sid="${s.id}" placeholder="Ej.: Necesitó apoyo para cerrar el tejido">${esc(x.ob[s.id]||'')}</textarea><div class="row"><button class="btn" data-close>Listo</button></div>`);setTimeout(()=>$('#aObT').focus(),50);return}
  if(e.target.id==='actDel'){const x=D.act.find(a=>a.id===actId);if(!x)return;D.act=D.act.filter(a=>a!==x);actId=null;save();render();toast('Lista eliminada',()=>{D.act.push(x);save();render()});return}
  if(e.target.id==='edComps'){hojaComps();return}
  if(e.target.id==='edCrit'){hojaCrit();return}
  if(e.target.id==='newAct'){hojaNewAct();return}
  if(e.target.id==='apSug'){const c=clase(),a=aula(c.aula),p=perI(a),co=compSel(c),ks=[];alumnos().forEach(s=>{const k=evK(c.id,p,co,s.id),g=sugerido(c,p,co,s.id);if(!D.ev[k]&&g){D.ev[k]={l:g.l,ts:Date.now(),sug:1};ks.push(k)}});save();render();toast(`Nivel sugerido puesto a ${ks.length}<small>Revise los B y C: piden conclusión descriptiva</small>`,()=>{ks.forEach(k=>delete D.ev[k]);save();render()});return}
  if(e.target.id==='cpRAE'){const c=D.clases.find(x=>x.id===regCl)||clase(),t=raeTSV(c);(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast('Tabla copiada<small>Péguela en Excel con Ctrl+V</small>'),()=>{sheet(`<h3>Copiar para Excel</h3><div class="sub">Seleccione todo y cópielo</div><textarea style="min-height:200px" readonly>${esc(t)}</textarea><div class="row"><button class="btn sec" data-close>Cerrar</button></div>`)});return}
  const ch=e.target.closest('[data-co]');if(ch){D.comp[clase().id]=ch.dataset.co;save();render();return}
  const fi=e.target.closest('[data-ficha]');if(fi){ficha(fi.dataset.ficha,fi.dataset.aula);return}
  const ed=e.target.closest('[data-ed]');
  if(ed){const x=D.inc.find(i=>i.id===ed.dataset.ed);if(!x)return;
    sheet(`<h3>Corregir</h3><div class="sub">${esc(x.hora)} · ${esc(x.txt)}</div><label for="eInc">Observación</label><select class="f" id="eInc">${D.cat.map(c=>`<option value="${c.id}" ${c.id===x.inc?'selected':''}>${esc(c.t)}</option>`).join('')}</select><label for="eNota">Nota</label><textarea id="eNota">${esc(x.nota)}</textarea><div class="row"><button class="btn" id="eOk" data-id="${x.id}">Guardar</button><button class="btn sec" id="eDel" data-id="${x.id}">Eliminar</button><button class="btn sec" data-close>Cancelar</button></div>`);return}
  if(e.target.id==='cerrar'){toast('Clase cerrada<small>En la app real, aquí queda listo el reporte del día</small>');return}
  const cd=e.target.closest('[data-cd]');if(cd){const id=cd.dataset.cd,c=D.cat.find(x=>x.id===id);D.cat=D.cat.filter(x=>x.id!==id);save();render();toast(`Quitada: ${esc(c.t)}<small>Lo ya registrado se conserva</small>`,()=>{D.cat.push(c);save();render()});return}
  if(e.target.id==='addInc'){const t=$('#nInc').value.trim();if(!t)return;D.cat.push({id:uid(),t,k:$('#nKey').value.trim()||norm(t).split(' ').filter(w=>w.length>3).join(', '),pos:$('#nPos').checked});save();render();return}
  if(e.target.id==='addAula'){
    const col=$('#nCol').value.trim(),niv=$('#nNiv').value,gr=+$('#nGr').value,sec=($('#nSec').value.trim()||'A').toUpperCase(),per=$('#nPer').value;
    const ars=[...document.querySelectorAll('#nAr input:checked')].map(x=>x.value);
    const al=$('#nLst').value.split('\n').map(l=>l.trim()).filter(Boolean).map(l=>{const p=l.includes('\t')?l.split('\t').filter(Boolean):l.split(',');const ap=(p[0]||'').trim(),n=(p.slice(1).join(' ')||'').trim();return{id:uid(),ap:ap||l,nom:n}});
    if(!col||!ars.length||!al.length){toast('Complete colegio, al menos un área y un alumno');return}
    const a={id:uid(),col,niv,gr,sec,per,al:al.sort((x,y)=>x.ap.localeCompare(y.ap,'es'))};D.aulas.push(a);
    const cs=ars.map(ar=>({id:uid(),aula:a.id,area:ar,dias:[new Date().getDay()],ini:hm(new Date()),fin:'23:59'}));D.clases.push(...cs);D.clase=cs[0].id;sug=false;save();
    toast(`${esc(aulaNom(a))} creada con ${al.length} alumnos y ${cs.length} ${cs.length>1?'áreas':'área'}`);view='clase';render();return}
  if(e.target.id==='reset'){D=SEED();sugerir();save();render();return}
};
$('#main').onchange=e=>{const t=e.target;
  if(t.dataset.ct){const c=D.cat.find(x=>x.id===t.dataset.ct);if(c&&t.value.trim()){c.t=t.value.trim();save()}}
  if(t.dataset.ck){const c=D.cat.find(x=>x.id===t.dataset.ck);if(c){c.k=t.value;save()}}
  if(t.id==='perS'||t.id==='perR'){D.perSel[t.dataset.aula]=+t.value;save();render()}
  if(t.id==='regC'){regCl=t.value;render()}
  if(t.id==='regV'){regV=t.value;render()}
  if(t.id==='nNiv')fillNiv();
};
const pick=new Set();
$('#sheet').onclick=e=>{
  if(e.target===$('#sheet')||e.target.closest('[data-close]')){closeSheet();t0=0;pick.clear();if(mode==='ev')render();return}
  if(e.target.id==='addCr'||e.target.id==='cpCr'||e.target.closest('[data-crd]')){const c=clase(),a=aula(c.aula),p=perI(a),co=compSel(c),k=gkey(c,p,co);const L=D.crit[k]=D.crit[k]||[];
    if(e.target.id==='addCr'){const t=$('#nCr').value.trim();if(!t)return;L.push({id:uid(),t})}
    else if(e.target.id==='cpCr'){(D.crit[gkey(c,p-1,co)]||[]).forEach(x=>{if(!L.some(y=>y.t===x.t))L.push({id:uid(),t:x.t})})}
    else{const id=e.target.closest('[data-crd]').dataset.crd;D.crit[k]=L.filter(x=>x.id!==id)}
    save();render();hojaCrit();if(e.target.id==='addCr')setTimeout(()=>$('#nCr').focus(),30);return}
  if(e.target.id==='edCrit'){hojaCrit();return}
  if(e.target.id==='cmpOk'){const c=clase(),v=[...document.querySelectorAll('#cmpL input:checked,#cmpT input:checked')].map(x=>x.value);if(!v.length){toast('Elija al menos una competencia');return}c.cs=[...compsOf(c),...CUR.tr].filter(x=>v.includes(x));save();closeSheet();render();return}
  if(e.target.id==='aOk'){const c=clase(),a=aula(c.aula),p=perI(a),co=compSel(c),tit=$('#aTit').value.trim(),cr=[...document.querySelectorAll('#aCr input:checked')].map(x=>x.value),cls=[...document.querySelectorAll('#aSe input:checked')].map(x=>x.value);
    if(!tit||!cr.length||!cls.length){toast('Escriba la actividad y elija al menos un criterio y una sección');return}
    const x={id:uid(),gk:gkey(c,p,co),per:p,comp:co,tit,fecha:$('#aFe').value||today(),crit:cr,clases:cls,m:{},ob:{}};D.act.push(x);actId=x.id;save();closeSheet();render();$('#main').scrollTop=0;return}
  const lv=e.target.closest('[data-lv]');if(lv){ponerNivel(lv.dataset.for,lv.dataset.lv);return}
  const nx=e.target.closest('[data-next]');if(nx){const c=clase(),a=aula(c.aula),k=evK(c.id,perI(a),compSel(c),nx.dataset.next),ev=D.ev[k];if(ev&&needCD(a.niv,ev.l)&&!D.cd[k]){toast('Falta la conclusión descriptiva<small>Es obligatoria con '+ev.l+'. Puede completarla luego en Registro.</small>')}siguiente(nx.dataset.next);return}
  const q=e.target.closest('[data-quitar]');if(q){const c=clase(),a=aula(c.aula),k=evK(c.id,perI(a),compSel(c),q.dataset.quitar);delete D.ev[k];save();render();hojaEval(q.dataset.quitar);return}
  const ib=e.target.closest('[data-i]');if(ib){registrar([ib.dataset.for],ib.dataset.i,'toque',($('#nota')||{}).value);return}
  const cl=e.target.closest('[data-cl]');if(cl){D.clase=cl.dataset.cl;sug=false;save();closeSheet();render();return}
  const p=e.target.closest('[data-pick]');if(p){const id=p.dataset.pick;pick.has(id)?pick.delete(id):pick.add(id);p.classList.toggle('F',pick.has(id));return}
  if(e.target.id==='okPick'){if(!pick.size)return;registrar([...pick],e.target.dataset.c,'voz o texto',e.target.dataset.n);pick.clear();return}
  const one=e.target.closest('[data-one]');if(one){if(one.dataset.c)registrar([one.dataset.one],one.dataset.c,'voz o texto',one.dataset.n);else hojaAlumno(one.dataset.one,one.dataset.n);return}
  if(e.target.id==='eOk'){const x=D.inc.find(i=>i.id===e.target.dataset.id),c=D.cat.find(k=>k.id===$('#eInc').value);if(x&&c){x.inc=c.id;x.txt=c.t;x.nota=$('#eNota').value.trim();save()}closeSheet();render();return}
  if(e.target.id==='eDel'){D.inc=D.inc.filter(i=>i.id!==e.target.dataset.id);save();closeSheet();render();return}
};
$('#sheet').onkeydown=e=>{if(e.key==='Enter'&&e.target.id==='nCr'){e.preventDefault();$('#addCr').click()}};
$('#sheet').oninput=e=>{
  if(e.target.dataset.crt){Object.values(D.crit).forEach(L=>L.forEach(x=>{if(x.id===e.target.dataset.crt&&e.target.value.trim())x.t=e.target.value.trim()}));save();return}
  if(e.target.id==='aObT'){const x=D.act.find(a=>a.id===e.target.dataset.aid);if(x){const v=e.target.value.trim();if(v)x.ob[e.target.dataset.sid]=v;else delete x.ob[e.target.dataset.sid];save()}return}
  if(e.target.id==='cdT'){const k=e.target.dataset.k,v=e.target.value.trim();if(v)D.cd[k]=v;else delete D.cd[k];save()}};
$('#tUndo').onclick=()=>{if(undo){undo();undo=null}$('#toast').hidden=true};
$('#txt').addEventListener('input',()=>{if(!t0)t0=Date.now()});
$('#txt').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();procesar($('#txt').value,'texto')}});

