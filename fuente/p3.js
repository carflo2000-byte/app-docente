/* ---- Eventos ---- */
$('#seg').onclick=e=>{const b=e.target.closest('button');if(b){mode=b.dataset.m;evdId=pdId=null;render()}};
$('#nav').onclick=e=>{const b=e.target.closest('button');if(b){view=b.dataset.v;if(view==='registro')regCl=D.clase;evdId=pdId=null;closeSheet();render()}};
$('#ctx').onclick=()=>{
  const w=new Date().getDay();
  sheet(`<h3>¿Qué clase?</h3><div class="sub">Las de hoy primero</div>${[...D.clases].sort((a,b)=>(b.dias.includes(w)-a.dias.includes(w))||a.ini.localeCompare(b.ini)).map(c=>{const a=aula(c.aula);return`<button class="opt ${c.id===D.clase?'on':''}" data-cl="${c.id}"><b>${esc(aulaNom(a))} · ${esc(areaN(c))}</b><small>${esc(ctxLine(c))} · ${c.ini}–${c.fin}${c.dias.includes(w)?' · hoy':''}</small></button>`}).join('')}<div class="row"><button class="btn sec" data-close>Cancelar</button></div>`);
};
$('#main').onclick=e=>{
  const s=e.target.closest('[data-s]');
  if(s){const id=s.dataset.s;
    if(mode==='asis'){const A=asis(),k=asisKey(),c=clase(),dd=asD(k);
      if(!A[id]){A[id]='F';delete dd[id]}
      else if(A[id]==='F'&&!dd[id]){const h=hm(new Date()),mn=minsD(c.ini,h);A[id]='T';dd[id]={h,ini:c.ini};if(D.cfg.tmax&&mn>D.cfg.tmax){A[id]='F';dd[id].mot=motFalta(h,mn,c);toast('Llegó '+mn+' min tarde: queda como falta')}}
      else{hojaAsis(id);return}
      save();render();return}
    if(mode==='ev'){hojaLogro(id);return}
    t0=Date.now();hojaAlumno(id);return}
  const go=e.target.closest('[data-go]');if(go){D.clase=go.dataset.go;sug=false;save();view='clase';mode='asis';evdId=pdId=null;render();return}
  const ev=e.target.closest('[data-evd]');if(ev){evdId=ev.dataset.evd;render();$('#main').scrollTop=0;return}
  if(e.target.id==='evBack'||e.target.id==='evBack2'){evdId=pdId=null;render();return}
  const mk=e.target.closest('[data-mk]');if(mk){const x=D.evd.find(a=>a.id===evdId);if(!x)return;const[sid,kid]=mk.dataset.mk.split('|'),C=CYC[x.tipo];x.m[sid]=x.m[sid]||{};const nv=C[(C.indexOf(x.m[sid][kid]||'')+1)%C.length];if(nv)x.m[sid][kid]=nv;else delete x.m[sid][kid];x.ts=x.ts||Date.now();save();if(x.crit){render();return}mk.className='ck '+nv;mk.textContent=nv==='s'?'Sí':nv==='n'?'No':nv;return}
  const fl=e.target.closest('[data-fill]');if(fl){const x=D.evd.find(a=>a.id===evdId);if(!x)return;const kid=fl.dataset.fill,v=x.tipo==='cot'?'s':'A',ch=[];alumnos().forEach(s=>{x.m[s.id]=x.m[s.id]||{};if(!x.m[s.id][kid]){x.m[s.id][kid]=v;ch.push(s.id)}});save();render();toast(`${ch.length} marcados con ${v==='s'?'Sí':v}`,()=>{ch.forEach(id=>delete x.m[id][kid]);save();render()});return}
  const ao=e.target.closest('[data-aob]');if(ao){const x=D.evd.find(a=>a.id===evdId),s=alumnos().find(y=>y.id===ao.dataset.aob);if(!x||!s)return;const st=npOf(x,s.id);sheet(`<h3>${esc(s.ap)}, ${esc(s.nom)}</h3><div class="sub">${evTN(x)}: ${esc(x.tit)}</div><label>Estado de esta evidencia</label><div class="ac col" id="npL">${[['','Evaluado normalmente (con las casillas)'],['np',npTxt(x)+': cuenta como C'],['ju','Ausente justificado: no cuenta para el promedio']].map(([v,t])=>`<label><input type="radio" name="npS" value="${v}" data-aid="${x.id}" data-sid="${s.id}" ${st===v?'checked':''}> ${esc(t)}</label>`).join('')}</div><label for="aObT">Nota para la ficha (la verá el apoderado)</label><textarea id="aObT" data-aid="${x.id}" data-sid="${s.id}" placeholder="Ej.: Dejó en blanco las preguntas 3 y 4">${esc(x.ob[s.id]||'')}</textarea><div class="row"><button class="btn" data-close>Listo</button></div>`);setTimeout(()=>$('#aObT').focus(),50);return}
  if(e.target.id==='evDel'){const x=D.evd.find(a=>a.id===evdId);if(!x)return;D.evd=D.evd.filter(a=>a!==x);evdId=pdId=null;save();render();toast('Evidencia eliminada',()=>{D.evd.push(x);save();render()});return}
  if(e.target.id==='edCaps'){hojaCaps();return}
  if(e.target.id==='edSes'){hojaSes();return}
  if(e.target.id==='newEvd'){hojaNewEvd();return}
  const au=e.target.closest('[data-aul]');if(au){hojaAula(au.dataset.aul);return}
  const xd=e.target.closest('[data-xard]');if(xd){const k=xd.dataset.xard,x=D.xar[k];if(D.clases.some(c=>c.area===k)){toast('Este curso tiene clases<small>Quite primero esas clases</small>');return}delete D.xar[k];save();render();toast('Curso quitado',()=>{D.xar[k]=x;save();render()});return}
  if(e.target.id==='addX'){const n=$('#xN').value.trim(),nv=$('#xNiv').value,cs=$('#xC').value.split('\n').map(x=>x.trim()).filter(Boolean);if(!n){toast('Escriba el nombre del curso');return}
    if(nivAreas('prim').concat(nivAreas('sec')).some(k=>norm(AR(k).n)===norm(n))){toast('Ese curso ya existe');return}
    const id='x'+uid(),c=cs.map(t=>{const k='xc'+uid();D.xco[k]=[t.split(' ').slice(0,2).join(' '),t];return k});D.xar[id]={n,niv:nv==='ambos'?['prim','sec']:[nv],c};save();render();toast(`Curso «${esc(n)}» agregado<small>Ya puede elegirlo al crear un aula</small>`);return}
  if(e.target.id==='edComps'){hojaComps();return}
  if(e.target.id==='cpEst'){const c=D.clases.find(x=>x.id===regCl)||clase(),t=estTSV(c);(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast('Estadística copiada<small>Péguela en Excel con Ctrl+V</small>'),()=>{sheet(`<h3>Copiar para Excel</h3><textarea style="min-height:200px" readonly>${esc(t)}</textarea><div class="row"><button class="btn sec" data-close>Cerrar</button></div>`)});return}
  if(e.target.id==='cpDiag'){const c=D.clases.find(x=>x.id===regCl)||clase(),t=diagTSV(c);(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast('Diagnóstico copiado<small>Péguelo en Excel con Ctrl+V</small>'),()=>{sheet(`<h3>Copiar para Excel</h3><textarea style="min-height:200px" readonly>${esc(t)}</textarea><div class="row"><button class="btn sec" data-close>Cerrar</button></div>`)});return}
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
    const nu=+$('#nUni').value,a={id:uid(),col,niv,gr,sec,per,uni:(per==='tri'?[1,1,1]:[1,1,1,1]).map(()=>nu),al:al.sort((x,y)=>x.ap.localeCompare(y.ap,'es'))};D.aulas.push(a);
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
  if(t.id==='areaSw'){D.clase=t.value;sug=false;evdId=pdId=null;save();render()}
  if(t.id==='estAmb'){estAmb=t.value;render()}
  if(t.id==='nNiv')fillNiv();
  if(t.id==='cfgTmax'){D.cfg.tmax=+t.value;save();toast('Regla de tardanza actualizada')}
  if(t.id==='cfgCot'){D.cfg.cot=t.value.split(',').map(Number);save();toast('Nota de sesiones actualizada')}
  if(t.id==='cfgCalc'){D.cfg.calc=t.value;save();toast('Cálculo actualizado<small>Los logros ajustados a mano se mantienen</small>')}
};
const pick=new Set();
$('#sheet').onclick=e=>{
  if(e.target===$('#sheet')||e.target.closest('[data-close]')){closeSheet();t0=0;pick.clear();if(mode==='ev')render();return}
  const nx=e.target.closest('[data-next]');if(nx){const c=clase(),a=aula(c.aula),p=perI(a),co=compSel(c);if(faltaCD(c,p,co,nx.dataset.next))toast('Falta la conclusión descriptiva<small>Puede completarla luego desde Evaluar o Registro</small>');siguiente(nx.dataset.next);return}
  const q=e.target.closest('[data-quitar]');if(q){const c=clase(),a=aula(c.aula);delete D.ev[evK(c.id,perI(a),compSel(c),q.dataset.quitar)];save();render();hojaLogro(q.dataset.quitar);return}
  const cpd=e.target.closest('[data-capd]');if(cpd){e.preventDefault();const co=compSel(clase()),id=cpd.dataset.capd;D.xcap[co]=(D.xcap[co]||[]).filter(x=>x.id!==id);save();render();hojaCaps();return}
  if(e.target.id==='addCap'){const t=$('#nCap').value.trim();if(!t)return;const c=clase(),co=compSel(c),id='xp'+uid();(D.xcap[co]=D.xcap[co]||[]).push({id,t});if(c.cap&&c.cap[co])c.cap[co].push(id);save();render();hojaCaps();setTimeout(()=>$('#nCap').focus(),30);return}
  if(e.target.id==='capOk'){const c=clase(),co=compSel(c),v=[...document.querySelectorAll('#capL input:checked')].map(x=>x.value);if(!v.length){toast('Elija al menos una capacidad');return}c.cap=c.cap||{};c.cap[co]=v;save();closeSheet();render();return}
  if(e.target.id==='eOk2'){const c=clase(),a=aula(c.aula),co=compSel(c),tit=$('#eTit').value.trim(),caps=[...document.querySelectorAll('#eCap input:checked')].map(x=>x.value),cls=[...document.querySelectorAll('#eSe input:checked')].map(x=>x.value),u=unis(a).find(x=>x.n===+$('#eUn').value);
    const tipo=$('#eTipo').value,c1=(document.querySelector('#eCap1 input:checked')||{}).value,cr=$('#eCr').value.split('\n').map(x=>x.trim()).filter(Boolean);
    if(!tit||!cls.length||(tipo==='cot'?(!c1||!cr.length):!caps.length)){toast(tipo==='cot'?'Escriba el título, elija la capacidad y escriba al menos un criterio':'Escriba el título y elija al menos una capacidad');return}
    const x=tipo==='cot'?{id:uid(),clases:cls,comp:co,un:u.n,p:u.p,diag:u.diag||0,tit,ev:$('#eEv').value,tipo,caps:[c1],crit:cr.map(t=>({id:uid(),t})),m:{},np:{},ob:{},ts:Date.now()}:{id:uid(),clases:cls,comp:co,un:u.n,p:u.p,diag:u.diag||0,tit,ev:$('#eEv').value,tipo,caps,m:{},np:{},ob:{},ts:Date.now()};D.evd.push(x);evdId=x.id;save();closeSheet();render();$('#main').scrollTop=0;return}
  if(e.target.id==='sOk'){const x=D.evd.find(a=>a.id===evdId);if(!x)return;const t=$('#sTit').value.trim();if(t)x.tit=t;x.ev=$('#sEv').value;
    if(x.crit){const L=$('#sCr').value.split('\n').map(y=>y.trim()).filter(Boolean);if(!L.length){toast('Deje al menos un criterio');return}const nc=L.map((t,i)=>x.crit[i]?{id:x.crit[i].id,t}:{id:uid(),t}),ids=new Set(nc.map(k=>k.id));Object.values(x.m).forEach(r=>Object.keys(r).forEach(k=>{if(!ids.has(k))delete r[k]}));x.crit=nc}
    save();closeSheet();render();return}
  if(e.target.id==='unOk'){const a=aula(e.target.dataset.aid);a.uni=perL(a).map((p,i)=>+$('#un'+i).value);D.evd.forEach(x=>{if(x.clases.some(id=>(D.clases.find(c=>c.id===id)||{}).aula===a.id)){const u=unis(a).find(y=>y.n===x.un);if(u)x.p=u.p}});save();closeSheet();render();return}
  if(e.target.id==='cmpOk'){const c=clase(),v=[...document.querySelectorAll('#cmpL input:checked,#cmpT input:checked')].map(x=>x.value),nc=$('#nCo').value.trim();
    if(nc){const k='xc'+uid();D.xco[k]=[nc.split(' ').slice(0,2).join(' '),nc];if(D.xar[c.area])D.xar[c.area].c.push(k);else(D.xac[c.area]=D.xac[c.area]||[]).push(k);v.push(k)}
    if(!v.length){toast('Elija al menos una competencia');return}c.cs=[...compsOf(c),...CUR.tr].filter(x=>v.includes(x));save();closeSheet();render();return}
  const lv=e.target.closest('[data-lv]');if(lv){ponerNivel(lv.dataset.for,lv.dataset.lv);return}
  const ib=e.target.closest('[data-i]');if(ib){registrar([ib.dataset.for],ib.dataset.i,'toque',($('#nota')||{}).value);return}
  const cl=e.target.closest('[data-cl]');if(cl){D.clase=cl.dataset.cl;sug=false;save();closeSheet();render();return}
  const p=e.target.closest('[data-pick]');if(p){const id=p.dataset.pick;pick.has(id)?pick.delete(id):pick.add(id);p.classList.toggle('F',pick.has(id));return}
  if(e.target.id==='okPick'){if(!pick.size)return;registrar([...pick],e.target.dataset.c,'voz o texto',e.target.dataset.n);pick.clear();return}
  const one=e.target.closest('[data-one]');if(one){if(one.dataset.c)registrar([one.dataset.one],one.dataset.c,'voz o texto',one.dataset.n);else hojaAlumno(one.dataset.one,one.dataset.n);return}
  if(e.target.id==='eOk'){const x=D.inc.find(i=>i.id===e.target.dataset.id),c=D.cat.find(k=>k.id===$('#eInc').value);if(x&&c){x.inc=c.id;x.txt=c.t;x.nota=$('#eNota').value.trim();save()}closeSheet();render();return}
  if(e.target.id==='asOk'){const sid=e.target.dataset.sid,A=asis(),dd=asD(asisKey()),c=clase(),st=(document.querySelector('input[name=asS]:checked')||{}).value||'',h=$('#asH').value,j=$('#asJ').value;let mot=$('#asMot').value.trim();
    if(!st){delete A[sid];delete dd[sid]}else{A[sid]=st;if(st==='F'&&h&&!mot)mot=motFalta(h,minsD(c.ini,h),c);dd[sid]={h:h||'',ini:c.ini,mot,j};if(!h&&!mot&&!j)delete dd[sid]}
    save();closeSheet();render();return}
  if(e.target.id==='eDel'){D.inc=D.inc.filter(i=>i.id!==e.target.dataset.id);save();closeSheet();render();return}
};
$('#sheet').onchange=e=>{if(e.target.name==='npS'){const x=D.evd.find(a=>a.id===e.target.dataset.aid);if(x){x.np=x.np||{};if(e.target.value)x.np[e.target.dataset.sid]=e.target.value;else delete x.np[e.target.dataset.sid];x.ts=x.ts||Date.now();save();render()}return}if(e.target.id==='eTipo'){const c=e.target.value==='cot';$('#bCot').hidden=!c;$('#bEsc').hidden=c}};
$('#sheet').onkeydown=e=>{if(e.key==='Enter'&&e.target.id==='nCap'){e.preventDefault();$('#addCap').click()}};
$('#sheet').oninput=e=>{if(e.target.id==='asH'){const c=clase(),v=e.target.value;$('#asMin').textContent=v?minsD(c.ini,v)+' min después del inicio ('+c.ini+')':'';return}
  if(e.target.id==='aObT'){const x=D.evd.find(a=>a.id===e.target.dataset.aid);if(x){const v=e.target.value.trim();if(v)x.ob[e.target.dataset.sid]=v;else delete x.ob[e.target.dataset.sid];save()}return}
  if(e.target.id==='cdT'){const k=e.target.dataset.k,v=e.target.value.trim();if(v)D.cd[k]=v;else delete D.cd[k];save()}};
$('#tUndo').onclick=()=>{if(undo){undo();undo=null}$('#toast').hidden=true};
$('#txt').addEventListener('input',()=>{if(!t0)t0=Date.now()});
$('#txt').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();procesar($('#txt').value,'texto')}});


function hojaAsis(sid){const c=clase(),A=asis(),dd=(D.asisD[asisKey()]||{})[sid]||{},s=alumnos().find(x=>x.id===sid),st=A[sid]||'',h=dd.h||(st==='T'?hm(new Date()):'');
  sheet(`<h3>${esc(s.ap)}, ${esc(s.nom)}</h3><div class="sub">${fmtF(today())} · clase de ${c.ini} a ${c.fin}</div>
  <label>Asistencia</label><div class="ac" id="asL">${[['','Presente'],['T','Tardanza'],['F','Falta']].map(([v,t])=>`<label><input type="radio" name="asS" value="${v}" ${st===v?'checked':''}> ${t}</label>`).join('')}</div>
  <label for="asH">Hora de llegada</label><input class="f" type="time" id="asH" value="${h}"><div class="mini" id="asMin">${h?minsD(c.ini,h)+' min después del inicio ('+c.ini+')':'Si llegó tarde, ponga la hora de llegada.'}</div>
  <label for="asMot">Motivo o detalle</label><input class="f" id="asMot" value="${esc(dd.mot||'')}" placeholder="Ej.: Llegó faltando 30 min para terminar; se consideró falta">
  <label for="asJ">Justificación</label><select class="f" id="asJ"><option value="">Sin justificación</option>${Object.entries(JUS).map(([k,t])=>`<option value="${k}" ${dd.j===k?'selected':''}>${t}</option>`).join('')}</select>
  <div class="row"><button class="btn" id="asOk" data-sid="${sid}">Guardar</button><button class="btn sec" data-close>Cancelar</button></div>`)}
