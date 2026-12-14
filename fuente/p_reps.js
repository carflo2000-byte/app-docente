
/* ---- Pestaña Reportes: formatos listos para imprimir, PDF o Excel ---- */
let rpAq='',rpMode='inst',rpT='asis',rpC=null,rpS=null,rpA='all';
const RTIP=[['asis','Asistencia y observaciones'],['ses','Evaluación por sesión'],['rae','Reporte final R.A.E.'],['siagie','Formato para el SIAGIE'],['ficha','Ficha por alumno']];
const RCSS=`.rch{margin:10px 0;page-break-inside:avoid}.rch h3{font-size:11px;margin:0 0 4px;text-transform:uppercase}.hb{display:flex;align-items:center;gap:6px;margin:2px 0;font-size:9px}.hb .hl{width:190px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.hb .ht{flex:none;width:240px;height:11px;background:#eef0f5;display:flex}.hb .ht i{display:block;height:100%}.hb .hv{width:70px}
.vb{display:flex;gap:14px;align-items:flex-end;height:120px;border-bottom:1px solid #000;padding:0 8px;margin-top:14px}.vb div{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;font-size:9px}.vb i{display:block;width:34px}.vb b{font-size:10px}
.lgd{display:flex;gap:12px;font-size:9px;margin:4px 0}.lgd i{display:inline-block;width:9px;height:9px;margin-right:3px;vertical-align:middle}
.rpg2 th,.rpg2 td{border:1px solid #000;padding:2px 4px;font-size:9px;text-align:center}.rpg2 th{background:#e7eef9}.rpg2 td.t{text-align:left}.pb{page-break-before:always}.cols{display:flex;gap:24px;flex-wrap:wrap;align-items:flex-start}
.LvAD{background:#1e7a4f}.LvA{background:#2f6fde}.LvB{background:#c77d1a}.LvC{background:#c2185b}.miss{color:#c00;font-weight:700}`;
const LVC={AD:'#1e7a4f',A:'#2f6fde',B:'#c77d1a',C:'#c2185b'};
const G=()=>rpMode==='doc';
const rpCl=()=>D.clases.find(x=>x.id===rpC)||clase();
function rpHead(c,tit,extra){const a=aula(c.aula),inst=instOf(a),p=perI(a),yr=new Date().getFullYear();
  return`<div class="rph"><div class="rpl"><b>${esc(inst.dre||'DIRECCIÓN REGIONAL DE EDUCACIÓN')}</b><br>${esc(inst.ugel||'UNIDAD DE GESTIÓN EDUCATIVA LOCAL')}<br>${/^I\.?E\.?/i.test(a.col)?esc(a.col):'I.E. «'+esc(a.col)+'»'}<br>${esc(inst.lugar||'')}</div>
  <div class="rpt"><h1>${tit} ${yr}</h1><table class="rpd"><tr><td>Nivel:</td><td class="v">${esc(CUR.niv[a.niv].n.toUpperCase())}</td><td>Grado:</td><td class="v">${a.gr}.°</td><td>Sección:</td><td class="v">${esc(a.sec)}</td><td>Periodo:</td><td class="v">${esc(perL(a)[p])}</td></tr>
  <tr><td>Área:</td><td class="v" colspan="3">${esc(areaN(c).toUpperCase())}</td><td>Docente:</td><td class="v" colspan="3">${esc(D.docente||'')}</td></tr>${extra||''}</table></div></div>`}
const rpFoot=c=>{const inst=instOf(aula(c.aula));return`<div class="rpdt">${esc((inst.lugar||'').toUpperCase())}${inst.lugar?', ':''}${fechaLarga(new Date())}</div><div class="rpfi"><div>____________________________<br>Docente</div><div>____________________________<br>Director(a)</div></div>`};
const hbar=(lab,parts,tot,val)=>`<div class="hb"><span class="hl">${lab}</span><span class="ht">${parts.map(([v,col])=>`<i style="width:${tot?v*100/tot:0}%;background:${col}"></i>`).join('')}</span><span class="hv">${val}</span></div>`;
const vbars=(f,tot)=>`<div class="vb">${['C','B','A','AD'].map(l=>`<div><span>${tot?Math.round(f[l]*100/tot):0}%</span><i style="height:${tot?f[l]*90/tot:0}px;background:${LVC[l]}"></i><b>${l}</b><span>${f[l]}</span></div>`).join('')}</div>`;
const pct=(n,d)=>d?Math.round(n*100/d):0;

/* 1. Asistencia y observaciones */
function asisData(c){const a=aula(c.aula),id=asisId(c),days=Object.keys(D.asis).filter(k=>k.startsWith(id+'|')).sort();
  return a.al.map(s=>{let F=0,T=0;days.forEach(k=>{const v=D.asis[k][s.id];if(v==='F')F++;else if(v==='T')T++});const n=days.length;return{s,n,F,T,P:n-F,pc:n?(n-F)/n:null}}).concat([]).map(r=>({...r,days}))}
const obsOf=(c,p,sid)=>D.inc.filter(x=>x.clase===c.id&&x.per===p&&(!sid||x.al===sid));
const catOf=id=>D.cat.find(x=>x.id===id)||{t:id};
function docAsis(c){const a=aula(c.aula),p=perI(a),R=asisData(c),days=R[0]?R[0].days:[],O=obsOf(c,p);
  const neg=O.filter(x=>!catOf(x.inc).pos),pos=O.filter(x=>catOf(x.inc).pos),byT={};O.forEach(x=>{byT[x.inc]=(byT[x.inc]||0)+1});
  const rng=days.length?`${days[0].split('|')[1]} al ${days[days.length-1].split('|')[1]}`:'sin registros';
  const mx=Math.max(1,...a.al.map(s=>obsOf(c,p,s.id).length));
  return`<div class="rp">${rpHead(c,'REGISTRO DE ASISTENCIA Y OBSERVACIONES',`<tr><td>Días registrados:</td><td class="v" colspan="3">${days.length} (${esc(rng)})</td><td>Observaciones:</td><td class="v" colspan="3">${O.length} (${neg.length} por mejorar, ${pos.length} destacadas)</td></tr>`)}
  <table class="rpg2"><thead><tr><th>N.°</th><th>Apellidos y nombres</th><th>Días</th><th>Asistió</th><th>Faltas</th><th>Tardanzas</th><th>% asistencia</th><th>Obs. por mejorar</th><th>Obs. destacadas</th><th>Detalle de observaciones</th></tr></thead><tbody>
  ${R.map((r,i)=>{const o=obsOf(c,p,r.s.id),on=o.filter(x=>!catOf(x.inc).pos).length;const cnt={};o.forEach(x=>cnt[x.inc]=(cnt[x.inc]||0)+1);return`<tr><td>${i+1}</td><td class="t">${esc(r.s.ap.toUpperCase())}, ${esc(r.s.nom)}</td><td>${r.n}</td><td>${r.P}</td><td${r.F?' class="miss"':''}>${r.F}</td><td>${r.T}</td><td>${r.pc==null?'-':Math.round(r.pc*100)+'%'}</td><td>${on||''}</td><td>${o.length-on||''}</td><td class="t">${Object.entries(cnt).map(([k,v])=>esc(catOf(k).t)+(v>1?' ('+v+')':'')).join('; ')}</td></tr>`}).join('')}</tbody></table>
${G()?`  <div class="cols"><div class="rch"><h3>Asistencia por alumno</h3><div class="lgd"><span><i style="background:#1e7a4f"></i>Asistió a tiempo</span><span><i style="background:#d9a400"></i>Tardanza</span><span><i style="background:#c2185b"></i>Falta</span></div>
  ${R.map(r=>hbar(esc(r.s.ap.split(' ')[0]+' '+r.s.nom.split(' ')[0]),[[r.P-r.T,'#1e7a4f'],[r.T,'#d9a400'],[r.F,'#c2185b']],r.n,r.pc==null?'-':Math.round(r.pc*100)+'%')).join('')}</div>
  <div class="rch"><h3>Comportamiento: observaciones por tipo</h3>${Object.entries(byT).sort((x,y)=>y[1]-x[1]).map(([k,v])=>hbar(esc(catOf(k).t),[[v,catOf(k).pos?'#1e7a4f':'#c2185b']],Math.max(...Object.values(byT)),v)).join('')||'<div>Sin observaciones en el periodo.</div>'}
  <h3 style="margin-top:12px">Observaciones por alumno</h3><div class="lgd"><span><i style="background:#c2185b"></i>Por mejorar</span><span><i style="background:#1e7a4f"></i>Destacada</span></div>
  ${a.al.map(s=>{const o=obsOf(c,p,s.id),on=o.filter(x=>!catOf(x.inc).pos).length;return hbar(esc(s.ap.split(' ')[0]+' '+s.nom.split(' ')[0]),[[on,'#c2185b'],[o.length-on,'#1e7a4f']],mx,o.length)}).join('')}</div></div>`:''}
  <div class="rch"><h3>Detalle de observaciones</h3><table class="rpg2"><thead><tr><th>Fecha</th><th>Hora</th><th>Alumno</th><th>Observación</th><th>Nota del docente</th></tr></thead><tbody>${O.slice().sort((x,y)=>(x.fecha+x.hora).localeCompare(y.fecha+y.hora)).map(x=>{const s=a.al.find(y=>y.id===x.al)||{ap:'?',nom:''};return`<tr><td>${esc(x.fecha)}</td><td>${esc(x.hora)}</td><td class="t">${esc(s.ap)}, ${esc(s.nom)}</td><td class="t">${esc(x.txt)}</td><td class="t">${esc(x.nota||'')}</td></tr>`}).join('')||'<tr><td colspan="5">Sin observaciones.</td></tr>'}</tbody></table></div>
  ${rpFoot(c)}</div>`}

/* 2. Evaluación por sesión (lista de cotejo o escala) */
const sesOf=c=>{const a=aula(c.aula),p=perI(a);return D.evd.filter(e=>e.clases.includes(c.id)&&e.p===p).sort((x,y)=>x.un-y.un||x.ts-y.ts)};
function docSes(c){const a=aula(c.aula),E=sesOf(c),e=E.find(x=>x.id===rpS)||E[0];if(!e)return`<div class="rp">${rpHead(c,'EVALUACIÓN DE SESIÓN')}<p>No hay sesiones en este periodo.</p></div>`;
  const ses=!!e.crit,cols=ses?e.crit:e.caps.map(id=>({id,t:(capsAll(e.comp).find(k=>k.id===id)||{}).t||''})),U=unis(a).find(u=>u.n===e.un)||{n:e.un},f={AD:0,A:0,B:0,C:0};let nv=0;
  const rows=a.al.map((s,i)=>{const st=npOf(e,s.id),m=st==='np'&&!ses?Object.fromEntries(cols.map(k=>[k.id,'C'])):st==='ju'?{}:(e.m[s.id]||{}),g=ses?sesNota(e,s.id):null;if(g){f[g.l]++;nv++}if(!ses)cols.forEach(k=>{if(m[k.id]){f[m[k.id]]++;nv++}});
    return`<tr><td>${i+1}</td><td class="t">${esc(s.ap.toUpperCase())}, ${esc(s.nom)}</td>${cols.map(k=>{const v=m[k.id]||'';return`<td>${v==='s'?'Sí':v==='n'?'<span class="miss">No</span>':v}</td>`}).join('')}${ses?`<td><b>${g?g.l:''}</b></td><td>${g?g.y+'/'+g.n:''}</td>`:''}<td class="t">${st?'<b>'+esc(npEtq(e,s.id))+'</b> ':''}${esc(e.ob[s.id]||'')}</td></tr>`}).join('');
  return`<div class="rp">${rpHead(c,ses?'LISTA DE COTEJO':'REGISTRO DE EVIDENCIA',`<tr><td>Evidencia:</td><td class="v" colspan="7">${esc(evTN(e))}: ${esc(e.tit)}</td></tr><tr><td>Competencia:</td><td class="v" colspan="3">${esc(cN(e.comp,a.niv))}</td><td>Unidad:</td><td class="v" colspan="3">${esc(uName(U))}${e.diag?' (no suma al logro)':''}</td></tr>${ses?`<tr><td>Capacidad:</td><td class="v" colspan="7">C${capIdx(e.comp,e.caps[0])}. ${esc((capsAll(e.comp).find(k=>k.id===e.caps[0])||{}).t||'')}</td></tr>`:''}`)}
  ${ses?`<div class="rch"><h3>Criterios de evaluación</h3>${e.crit.map((k,i)=>`<div style="font-size:9px">C${i+1}. ${esc(k.t)}</div>`).join('')}</div>`:''}
  <table class="rpg2"><thead><tr><th>N.°</th><th>Apellidos y nombres</th>${cols.map((k,i)=>`<th title="${esc(k.t)}">${ses?'C'+(i+1):'C'+capIdx(e.comp,k.id)}</th>`).join('')}${ses?'<th>Nota</th><th>Sí</th>':''}<th>Observación</th></tr></thead><tbody>${rows}</tbody></table>
${G()?`  <div class="cols">${ses?`<div class="rch"><h3>Logro por criterio (% de Sí)</h3>${e.crit.map((k,i)=>{const mk=a.al.filter(s=>(e.m[s.id]||{})[k.id]),y=mk.filter(s=>e.m[s.id][k.id]==='s').length;return hbar('C'+(i+1)+'. '+esc(k.t),[[y,'#1e7a4f'],[mk.length-y,'#c2185b']],mk.length,pct(y,mk.length)+'% Sí')}).join('')}</div>`:''}
  <div class="rch"><h3>Notas ${ses?'de la sesión':'registradas'}</h3>${vbars(f,nv)}</div></div>`:''}
  ${ses?`<p style="font-size:8px">Nota de la sesión: ${Math.round(D.cfg.cot[0]*100)} % de Sí o más = AD; ${Math.round(D.cfg.cot[1]*100)} % = A; ${Math.round(D.cfg.cot[2]*100)} % = B; menos = C.</p>`:''}${rpFoot(c)}</div>`}

/* 3. R.A.E. con gráfico, 4. SIAGIE */
function docRae(c){if(!G())return repHTML(c);const d=repData(c);return repHTML(c).replace(/<div class="rpdt">/,`<div class="cols"><div class="rch"><h3>Logro del área: estudiantes por nivel</h3>${vbars(d.st.f,d.st.ev)}</div>${d.ar.map(({co})=>{const f={AD:0,A:0,B:0,C:0};let n=0;d.a.al.forEach(s=>{const g=logro(c,d.p,co,s.id);if(g){f[g.l]++;n++}});return`<div class="rch"><h3 style="max-width:220px">${esc(cS(co))}</h3>${vbars(f,n)}</div>`}).join('')}</div><div class="rpdt">`)}
function docSiagie(c){const a=aula(c.aula),p=perI(a),cs=evalComps(c);let miss=0;
  const rows=a.al.slice().sort((x,y)=>(x.ap+x.nom).localeCompare(y.ap+y.nom)).map((s,i)=>`<tr><td>${i+1}</td><td class="t">${esc(s.ap.toUpperCase())}, ${esc(s.nom.toUpperCase())}</td>${cs.map(co=>{const g=logro(c,p,co,s.id),cd=D.cd[evK(c.id,p,co,s.id)]||'',req=g&&needCD(a.niv,g.l);if(req&&!cd)miss++;return`<td><b>${g?g.l:''}</b></td><td class="t" style="max-width:200px;white-space:normal">${esc(cd)}${req&&!cd?'<span class="miss">Falta conclusión</span>':''}</td>`}).join('')}</tr>`).join('');
  return`<div class="rp">${rpHead(c,'CALIFICACIONES PARA EL SIAGIE')}
  <p style="font-size:9px">Nivel de logro de cada competencia al cierre del periodo y su conclusión descriptiva (obligatoria con ${a.niv==='prim'?'B o C':'C'}). Orden alfabético, como la nómina del SIAGIE.${miss?` <span class="miss">Faltan ${miss} conclusiones descriptivas.</span>`:''}</p>
  <table class="rpg2"><thead><tr><th rowspan="2">N.°</th><th rowspan="2">Apellidos y nombres</th>${cs.map(co=>`<th colspan="2">${esc(cN(co,a.niv))}</th>`).join('')}</tr><tr>${cs.map(()=>'<th>NL</th><th>Conclusión descriptiva</th>').join('')}</tr></thead><tbody>${rows}</tbody></table>${rpFoot(c)}</div>`}

/* 5. Ficha por alumno */
function fichaDoc(c,s){const HB=G()?hbar:(l,pa,t,v)=>`<div style="font-size:9px">${l}: <b>${v}</b></div>`;const a=aula(c.aula),P=perL(a),cs=evalComps(c),cur=perI(a),R=asisData(c).find(r=>r.s.id===s.id)||{n:0,F:0,T:0,P:0,pc:null};
  const O=D.inc.filter(x=>x.clase===c.id&&x.al===s.id),cnt={};O.forEach(x=>cnt[x.inc]=(cnt[x.inc]||0)+1);
  const L=(p,co)=>{const g=logro(c,p,co,s.id);return g?g.l:''},LA=p=>logroArea(c,p,s.id)||'';
  return`<div class="rp">${rpHead(c,'FICHA DEL ESTUDIANTE',`<tr><td>Estudiante:</td><td class="v" colspan="7">${esc(s.ap.toUpperCase())}, ${esc(s.nom.toUpperCase())}</td></tr>`)}
  <div class="cols"><div class="rch"><h3>Nivel de logro por periodo</h3><table class="rpg2"><thead><tr><th>Competencia</th>${P.map(x=>`<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>${cs.map(co=>`<tr><td class="t">${esc(cN(co,a.niv))}</td>${P.map((x,p)=>`<td><b>${L(p,co)}</b></td>`).join('')}</tr>`).join('')}<tr><td class="t"><b>Logro del área</b></td>${P.map((x,p)=>`<td><b>${LA(p)}</b></td>`).join('')}</tr></tbody></table>
${G()?`  <h3 style="margin-top:10px">Evolución del logro del área</h3><div class="vb" style="height:100px">${P.map((x,p)=>{const l=LA(p);return`<div><i style="height:${l?VAL[l]*20:0}px;background:${l?LVC[l]:'#ccc'}"></i><b>${l||'–'}</b><span>${esc(x.split(' ')[0])}</span></div>`}).join('')}`:''}</div></div>
  <div class="rch"><h3>Capacidades · ${esc(P[cur])}</h3><table class="rpg2"><tbody>${cs.map(co=>capsOf(c,co).map(k=>{const r=capLevel(c,cur,co,k.id,s.id);return`<tr><td class="t">${esc(cS(co))} · ${esc(k.t)}</td><td><b>${r?r.l:''}</b></td></tr>`}).join('')).join('')}</tbody></table></div></div>
  <div class="cols"><div class="rch"><h3>Asistencia</h3>${HB('Días registrados: '+R.n,[[R.P-R.T,'#1e7a4f'],[R.T,'#d9a400'],[R.F,'#c2185b']],R.n,R.pc==null?'-':Math.round(R.pc*100)+'%')}<div style="font-size:9px">Asistió ${R.P} · Tardanzas ${R.T} · Faltas ${R.F}</div></div>
  <div class="rch"><h3>Comportamiento (observaciones del año)</h3>${Object.entries(cnt).map(([k,v])=>HB(esc(catOf(k).t),[[v,catOf(k).pos?'#1e7a4f':'#c2185b']],Math.max(...Object.values(cnt)),v)).join('')||'<div style="font-size:9px">Sin observaciones.</div>'}</div></div>
  ${O.length?`<div class="rch"><h3>Historial</h3><table class="rpg2"><tbody>${O.slice().sort((x,y)=>(x.fecha+x.hora).localeCompare(y.fecha+y.hora)).map(x=>`<tr><td>${esc(x.fecha)}</td><td class="t">${esc(x.txt)}</td><td class="t">${esc(x.nota||'')}</td></tr>`).join('')}</tbody></table></div>`:''}
  ${cs.map(co=>{const t=D.cd[evK(c.id,cur,co,s.id)];return t?`<div style="font-size:9px;margin:3px 0"><b>${esc(cS(co))}:</b> ${esc(t)}</div>`:''}).join('')}
  ${rpFoot(c)}</div>`}
const docFicha=c=>{const a=aula(c.aula),L=a.al.some(s=>s.id===rpA)?a.al.filter(s=>s.id===rpA):a.al;return L.map((s,i)=>(i?'<div class="pb"></div>':'')+`<div class="rp">${rpHead(c,'FICHA DEL ESTUDIANTE')}${aluBody(aluData(s.id),true)}${G()?fichaCharts(c,s):''}${rpFoot(c)}</div>`).join('')};
const fichaCharts=(c,s)=>{const h=fichaDoc(c,s),i=h.indexOf('<div class="cols">');return i<0?'':'<h4>Gráficos</h4>'+h.slice(i,h.indexOf('<div class="rpdt">'))};
const rpAres=a=>{const q=nrm2(rpAq);if(q.length<2)return'';const R=a.al.filter(s=>nrm2(s.ap+' '+s.nom).includes(q));return R.slice(0,10).map(s=>`<button class="opt" data-rpa="${s.id}"><b>${esc(s.ap)}, ${esc(s.nom)}</b></button>`).join('')||'<div class="mini">No se encontró.</div>'};

const RDOC={asis:docAsis,ses:docSes,rae:docRae,siagie:docSiagie,ficha:docFicha};
const fullDoc=(c,body)=>`<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><title>${esc(RTIP.find(x=>x[0]===rpT)[1])} ${esc(aulaNom(aula(c.aula)))}</title><style>${REPCSS}${RCSS}${ALCSS}@page{size:A4 landscape;margin:8mm}body{margin:0}</style></head><body>${body}</body></html>`;
function renderReps(m){
  const c=rpCl(),a=aula(c.aula),E=sesOf(c);rpC=c.id;
  m.innerHTML=`<h2>Reportes</h2><div class="chips">${RTIP.map(([k,t])=>`<button class="chip ${k===rpT?'on':''}" data-rpt="${k}">${t}</button>`).join('')}</div>
  <div class="seg2"><button class="${rpMode==='inst'?'on':''}" data-rpm="inst">Para la institución<br><small>solo registros</small></button><button class="${rpMode==='doc'?'on':''}" data-rpm="doc">Para mi control<br><small>con gráficos</small></button></div>
  <div class="sel"><select id="rpCs" aria-label="Clase">${D.clases.map(x=>{const y=aula(x.aula);return`<option value="${x.id}" ${x.id===c.id?'selected':''}>${esc(aulaNom(y))} · ${esc(areaS(x))} · ${esc(y.col)}</option>`}).join('')}</select>${perSelect(a,'rpPs')}</div>
  ${rpT==='ses'?`<div class="sel"><select id="rpSs" aria-label="Sesión">${E.map(e=>`<option value="${e.id}" ${e.id===rpS?'selected':''}>U${e.un} · ${esc(cS(e.comp))} · ${esc(e.tit)}</option>`).join('')||'<option>Sin sesiones en este periodo</option>'}</select></div>`:''}
  ${rpT==='ficha'?(()=>{const s=a.al.find(x=>x.id===rpA);return`<div class="alr"><input class="f" id="rpAq" type="search" placeholder="Buscar alumno por apellido (${a.al.length} en ${esc(aulaNom(a))})" value="${esc(rpAq)}" autocomplete="off" aria-label="Buscar alumno"><div id="rpAr">${rpAres(a)}</div></div>
  <div class="mini">${s?`Ficha de <b>${esc(s.ap)}, ${esc(s.nom)}</b> · <button class="lnk" data-rpall="1">ver todos (una página por alumno)</button>`:'Mostrando todos los alumnos, una página por alumno. Busque un apellido para ver solo uno.'}</div>${aluRngUI(aluData(s?s.id:a.al[0].id))}`})():''}
  <div class="mini">Encabezado (DRE, UGEL, lugar, docente): se toma de <button class="lnk" id="goPerfil">Mi perfil</button>.</div>
  <div class="row"><button class="btn" id="rpHtml">Descargar para imprimir o PDF</button><button class="btn sec" id="rpXls">Descargar Excel</button></div>
  <div class="rpw">${RDOC[rpT](c)}</div>
  <p class="mini">${rpT==='siagie'?'El SIAGIE recibe el nivel de logro por competencia de cada periodo y la conclusión descriptiva. Use esta hoja para transcribirlo o pegarlo.':rpT==='asis'?'La asistencia cuenta los días en que tomó lista en la app.':(G()?'Versión para su control, con gráficos. No es para presentar.':'Versión para presentar a la institución: solo registros, sin gráficos.')}</p>`;
}
document.getElementById('main').addEventListener('click',e=>{if(view!=='reportes')return;const b=e.target.closest('button');if(!b)return;
  if(b.dataset.rpt){rpT=b.dataset.rpt;render();return}
  if(b.dataset.rpm){rpMode=b.dataset.rpm;render();return}
  if(b.dataset.rpa){rpA=b.dataset.rpa;rpAq='';render();return}
  if(b.dataset.rpall){rpA='all';render();return}
});
document.getElementById('main').addEventListener('change',e=>{if(view!=='reportes')return;const t=e.target;
  if(t.id==='rpCs'){rpC=t.value;rpS=null;rpA='all';render();return}
  if(t.id==='rpPs'){const c=rpCl();D.perSel[c.aula]=+t.value;rpS=null;save();render();return}
  if(t.id==='rpSs'){rpS=t.value;render();return}

});

{const st=document.createElement('style');st.textContent=REPCSS+RCSS+'.rp table{width:auto;font-size:9px}.rp th,.rp td{color:#000;line-height:1.1;vertical-align:middle}.rp .rpg td,.rp .rpg th{border:1px solid #000}.rp .rpb td,.rp .rpb th{border:1px solid #000;padding:2px 6px}.rp .rpd td{border-bottom:0;padding:1px 4px}.rp .rpd td.v{border:1px solid #000}.rpw .rp{zoom:.8}.rpw{overflow:auto;border:1px solid #ccd;border-radius:10px;margin:10px 0;background:#fff}.rpe{margin:8px 0}@media print{body.printing>*:not(main){display:none!important}body.printing main>*:not(.rpw){display:none!important}body.printing .rpw{overflow:visible;border:0}}';document.head.appendChild(st)}

document.getElementById('main').addEventListener('input',e=>{if(e.target.id==='rpAq'){rpAq=e.target.value;const r=$('#rpAr'),c=rpCl();if(r)r.innerHTML=rpAres(aula(c.aula))}});
