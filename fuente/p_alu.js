
/* ---- Buscar alumno y ver su ficha al instante (por mes o rango de fechas) ---- */
let aluId=null,aluR='ini',aluD1='',aluD2='',aluQ='';
const aluFind=id=>{for(const a of D.aulas){const s=a.al.find(x=>x.id===id);if(s)return{a,s}}return null};
const iniCl=a=>instOf(a).ini||(new Date().getFullYear()+'-03-02');
function aluRange(a){const t=new Date(),y=t.getFullYear(),m=t.getMonth();
  if(aluR==='ini')return[iniCl(a),ymd(t)];
  if(aluR==='mes')return[ymd(new Date(y,m,1)),ymd(t)];
  if(aluR==='ant')return[ymd(new Date(y,m-1,1)),ymd(new Date(y,m,0))];
  if(aluR==='30')return[ymd(new Date(y,m,t.getDate()-29)),ymd(t)];
  if(aluR==='anio')return[y+'-01-01',ymd(t)];
  return[aluD1||ymd(new Date(y,m,1)),aluD2||ymd(t)]}
const fmtF=f=>{const[y,m,d]=f.split('-');return`${+d}/${+m}/${y}`};
function aluData(id){const r=aluFind(id);if(!r)return null;const{a,s}=r,[d1,d2]=aluRange(a),cls=D.clases.filter(c=>c.aula===a.id),inR=f=>f>=d1&&f<=d2;
  const ids=[...new Set(cls.map(asisId))],A=[];ids.forEach(id=>Object.keys(D.asis).forEach(k=>{const[kid,f]=k.split('|');if(kid===id&&inR(f)){const c=cls.find(x=>asisId(x)===id);A.push({f,c,v:D.asis[k][s.id]||'P'})}}));
  A.sort((x,y)=>x.f.localeCompare(y.f));
  const O=D.inc.filter(x=>x.al===s.id&&inR(x.fecha)).sort((x,y)=>(x.fecha+x.hora).localeCompare(y.fecha+y.hora));
  const E=[];D.evd.forEach(e=>{const c=cls.find(c=>e.clases.includes(c.id));if(!c||!e.m[s.id])return;const f=ymd(new Date(e.ts));if(!inR(f))return;
    const n=e.crit?sesNota(e,s.id):null,v=e.crit?(n?n.l:''):Object.values(e.m[s.id]).filter(Boolean).join(', ');E.push({f,c,e,v,det:e.crit&&n?`${n.y} de ${n.n} criterios`:''})});
  E.sort((x,y)=>x.f.localeCompare(y.f));
  const L=cls.map(c=>{const p=perI(a);return{c,comps:evalComps(c).map(co=>({co,g:logro(c,p,co,s.id)})),la:logroArea(c,p,s.id)}});
  return{a,s,d1,d2,A,O,E,L,F:A.filter(x=>x.v==='F').length,T:A.filter(x=>x.v==='T').length}}
function aluBody(d,forDoc){const{a,s,A,O,E,L}=d,pos=O.filter(x=>catOf(x.inc).pos).length,P=A.length-d.F;
  return`<div class="alh"><b>${esc(s.ap)}, ${esc(s.nom)}</b><span>${esc(aulaNom(a))} · ${esc(CUR.niv[a.niv].n)} · ${esc(a.col)}</span><span>Del ${fmtF(d.d1)} al ${fmtF(d.d2)}</span></div>
  <div class="alk"><div><b>${A.length?Math.round(P*100/A.length)+'%':'–'}</b><span>Asistencia</span></div><div><b>${d.F}</b><span>Faltas</span></div><div><b>${d.T}</b><span>Tardanzas</span></div><div><b>${O.length-pos}</b><span>Obs. por mejorar</span></div><div><b>${pos}</b><span>Obs. destacadas</span></div><div><b>${E.length}</b><span>Evaluaciones</span></div></div>
  <h4>Nivel de logro actual (${esc(perL(a)[perI(a)])})</h4>
  <table class="${forDoc?'rpg2':'est2'}"><thead><tr><th>Área</th><th>Competencias</th><th>Logro del área</th></tr></thead><tbody>${L.map(x=>`<tr><td class="t">${esc(areaN(x.c))}</td><td class="t">${x.comps.map(k=>`${esc(cS(k.co))}: <b>${k.g?k.g.l:'–'}</b>`).join(' · ')}</td><td><b>${x.la||'–'}</b></td></tr>`).join('')}</tbody></table>
  <h4>Evaluaciones en el rango</h4>
  ${E.length?`<table class="${forDoc?'rpg2':'est2'}"><thead><tr><th>Fecha</th><th>Área</th><th>Sesión o evidencia</th><th>Resultado</th></tr></thead><tbody>${E.map(x=>`<tr><td>${fmtF(x.f)}</td><td class="t">${esc(areaS(x.c))}</td><td class="t">${esc(x.e.tit)}</td><td><b>${esc(x.v)}</b>${x.det?' <small>('+x.det+')</small>':''}</td></tr>`).join('')}</tbody></table>`:'<div class="mini">Sin evaluaciones registradas en estas fechas.</div>'}
  <h4>Comportamiento: lo que debe mejorar (${O.length-pos})</h4>
  ${obsT(O.filter(x=>!catOf(x.inc).pos),forDoc)}
  <h4>Comportamiento: lo destacado (${pos})</h4>
  ${obsT(O.filter(x=>catOf(x.inc).pos),forDoc)}
  <h4>Detalle de asistencia (${A.length} registros: ${P-d.T} a tiempo, ${d.T} tardanzas, ${d.F} faltas)</h4>
  ${asisDet(A,forDoc)}`}
const obsT=(L,forDoc)=>L.length?`<table class="${forDoc?'rpg2':'est2'}"><thead><tr><th>Fecha</th><th>Hora</th><th>Área</th><th>Observación</th><th>Nota</th></tr></thead><tbody>${L.map(x=>`<tr><td>${fmtF(x.fecha)}</td><td>${esc(x.hora)}</td><td class="t">${esc(areaS(D.clases.find(c=>c.id===x.clase)||{area:x.area}))}</td><td class="t">${esc(x.txt)}</td><td class="t">${esc(x.nota||'')}</td></tr>`).join('')}</tbody></table>`:'<div class="mini">Ninguna en estas fechas.</div>';
const MESC=['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Set','Oct','Nov','Dic'];
function asisDet(A,forDoc){if(!A.length)return'<div class="mini">No hay días con lista tomada en estas fechas.</div>';const M={};A.forEach(x=>{const k=x.f.slice(0,7);(M[k]=M[k]||[]).push(x)});
  return`<div class="adl"><span><i class="ad P">P</i>Asistió</span><span><i class="ad T">T</i>Tardanza</span><span><i class="ad F">F</i>Falta</span></div><table class="${forDoc?'rpg2':'est2'} adt"><tbody>${Object.entries(M).map(([k,L])=>`<tr><td class="t"><b>${MESC[+k.slice(5)-1]} ${k.slice(0,4)}</b></td><td class="t">${L.map(x=>`<span class="ad ${x.v}" title="${esc(areaS(x.c))}">${+x.f.slice(8)}${esPrim(x.c)?'':'<small>'+esc(cS0(x.c))+'</small>'}</span>`).join('')}</td><td>${L.filter(x=>x.v==='F').length} F · ${L.filter(x=>x.v==='T').length} T</td></tr>`).join('')}</tbody></table>`}
const cS0=c=>(AR(c.area).s||AR(c.area).n||'').slice(0,3);
function renderAlu(m){const d=aluData(aluId);if(!d){view='inicio';render();return}
  m.innerHTML=`<button class="back" id="aluBack">← Inicio</button><h2>Ficha del estudiante</h2>
  ${aluRngUI(d)}
  ${aluBody(d,false)}
  <div class="row"><button class="btn" id="aluDl">Descargar para imprimir o PDF</button></div>`}
function aluRngUI(d){return`<div class="chips">${[['ini','Desde el inicio de clases'],['mes','Este mes'],['30','Últimos 30 días'],['rng','Elegir fechas']].map(([k,t])=>`<button class="chip ${aluR===k?'on':''}" data-alr="${k}">${t}</button>`).join('')}</div>
  ${aluR==='rng'?`<div class="sel"><input type="date" id="alD1" value="${d.d1}" aria-label="Desde"><input type="date" id="alD2" value="${d.d2}" aria-label="Hasta"></div><div class="mini">Cualquier rango: 45 días, 70 días o el que necesite (${Math.round((new Date(d.d2)-new Date(d.d1))/864e5)+1} días elegidos).</div>`:''}
  ${aluR==='ini'?`<div class="mini">Inicio de clases en ${esc(d.a.col)}: <input type="date" id="alIni" value="${iniCl(d.a)}" aria-label="Inicio de clases" style="width:auto"> (se guarda para este colegio)</div>`:''}
`}
const aluDoc=d=>`<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><title>Ficha ${esc(d.s.ap)}</title><style>${REPCSS}${RCSS}${ALCSS}@page{size:A4;margin:12mm}body{margin:0}</style></head><body><div class="rp" style="min-width:0">${(()=>{const inst=instOf(d.a);return`<div class="rph"><div class="rpl"><b>${esc(inst.dre||'DIRECCIÓN REGIONAL DE EDUCACIÓN')}</b><br>${esc(inst.ugel||'UNIDAD DE GESTIÓN EDUCATIVA LOCAL')}<br>${esc(d.a.col)}<br>${esc(inst.lugar||'')}</div><div class="rpt"><h1>FICHA DEL ESTUDIANTE</h1><div style="text-align:center;font-size:10px">Docente: ${esc(D.docente||'')}</div></div></div>`})()}${aluBody(d,true)}${rpFoot(D.clases.find(c=>c.aula===d.a.id))}</div></body></html>`;
const ALCSS=`.alh{display:grid;gap:2px;margin:6px 0 10px}.alh b{font-size:18px}.alh span{font-size:13px;opacity:.75}.alk{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:8px 0 12px}.alk div{border:1px solid #d9dee8;border-radius:10px;padding:8px;text-align:center}.alk b{display:block;font-size:20px}.alk span{font-size:11px;opacity:.75}
.rp .alh b{font-size:13px}.rp .alh span{font-size:9px}.rp .alk{grid-template-columns:repeat(6,1fr)}.rp .alk b{font-size:13px}.rp .alk span{font-size:8px}.rp h4{font-size:11px;margin:10px 0 4px}.alr{display:grid;gap:6px;margin:6px 0 12px}
.ad{display:inline-flex;align-items:baseline;gap:1px;min-width:26px;justify-content:center;margin:2px;padding:2px 4px;border-radius:6px;font-size:12px;font-weight:700;background:#dcfce7;color:#166534;font-style:normal}.ad small{font-size:8px;font-weight:600;opacity:.7}.ad.T{background:#fef3c7;color:#92400e}.ad.F{background:#fee2e2;color:#b91c1c}.adl{display:flex;gap:12px;font-size:12px;margin:2px 0 6px}.adl .ad{min-width:20px}.adt td{white-space:normal!important}.rp .ad{font-size:9px;min-width:18px;padding:1px 3px;margin:1px}`;
{const st=document.createElement('style');st.textContent=ALCSS;document.head.appendChild(st)}
function aluResults(){const q=nrm2(aluQ);if(q.length<2)return'';const R=[];D.aulas.forEach(a=>a.al.forEach(s=>{if(nrm2(s.ap+' '+s.nom).includes(q)||nrm2(s.nom+' '+s.ap).includes(q))R.push({a,s})}));
  return R.slice(0,12).map(({a,s})=>`<button class="opt" data-alu="${s.id}"><b>${esc(s.ap)}, ${esc(s.nom)}</b><small>${esc(aulaNom(a))} · ${esc(a.col)}</small></button>`).join('')||'<div class="mini">No se encontró ningún alumno.</div>'}
document.getElementById('main').addEventListener('input',e=>{if(e.target.id==='aluQ'){aluQ=e.target.value;const r=$('#aluRes');if(r)r.innerHTML=aluResults()}});
document.getElementById('main').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.alu){aluId=b.dataset.alu;view='alumno';closeSheet();render();scrollTo(0,0);return}
  if(view!=='alumno'&&view!=='reportes')return;
  if(b.id==='aluBack'){view='inicio';render();return}
  if(b.dataset.alr){aluR=b.dataset.alr;render();return}
  if(b.id==='aluDl'){const d=aluData(aluId),name=`Ficha_${d.s.ap.replace(/\s+/g,'_')}_${d.d1}_${d.d2}.html`,html='﻿'+aluDoc(d);
    const fb=()=>{const u=URL.createObjectURL(new Blob([html],{type:'text/html'})),l=document.createElement('a');l.href=u;l.download=name;document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),2000)};
    if(window.claude&&window.claude.use)window.claude.use('downloads').then(dl=>dl?dl.save({filename:name,data:html}).then(()=>toast('Ficha guardada<small>Ábrala y use Imprimir para el PDF</small>'),()=>toast('No se guardó')):fb()).catch(fb);else fb();return}
});
document.getElementById('main').addEventListener('change',e=>{if(view!=='alumno'&&view!=='reportes')return;const t=e.target;if(t.id==='alIni'){const d=aluData(view==='reportes'?((aula(rpCl().aula).al.find(s=>s.id===rpA)||aula(rpCl().aula).al[0]).id):aluId);instOf(d.a).ini=t.value;save();render();return}if(t.id==='alD1'){aluD1=t.value;render()}if(t.id==='alD2'){aluD2=t.value;render()}});
