
/* ---- Reporte final con el formato del R.A.E. (plantilla del video: hoja por bimestre) ---- */
const instOf=a=>{D.inst=D.inst||{};return D.inst[a.col]=D.inst[a.col]||{dre:'',ugel:'',lugar:''}};
const MES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','setiembre','octubre','noviembre','diciembre'],DIA=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
const fechaLarga=d=>`${DIA[d.getDay()]}, ${d.getDate()} de ${MES[d.getMonth()]} de ${d.getFullYear()}`;
function repData(c){
  const a=aula(c.aula),p=perI(a),all=evalComps(c),ar=all.filter(x=>!CUR.tr.includes(x)),tr=all.filter(x=>CUR.tr.includes(x));
  const blk=L=>L.map(co=>({co,cp:capsOf(c,co)}));
  const rows=a.al.map((s,i)=>{const cap=co=>capsOf(c,co).map(k=>{const r=capLevel(c,p,co,k.id,s.id);return r?r.l:''});
    const lg=co=>{const g=logro(c,p,co,s.id);return g?g.l:''};
    const la=agg(ar.map(lg).filter(Boolean).map(l=>VAL[l])),lt=agg(tr.map(lg).filter(Boolean).map(l=>VAL[l]));
    return{i:i+1,s,ar:ar.map(co=>({caps:cap(co),l:lg(co)})),tr:tr.map(co=>({caps:cap(co),l:lg(co)})),la:la||'',lt:lt||'',cd:all.map(co=>D.cd[evK(c.id,p,co,s.id)]).filter(Boolean)}});
  const L=rows.map(r=>r.la).filter(Boolean),f={AD:0,A:0,B:0,C:0};L.forEach(l=>f[l]++);const ev=L.length,mat=a.al.length,nums=L.map(l=>VAL[l]);
  const st={mat,ev,nev:mat-ev,apr:ev-f.C,des:f.C,f,prom:ev?nums.reduce((x,y)=>x+y,0)/ev:null,may:ev?Math.max(...nums):null,men:ev?Math.min(...nums):null};
  return{a,p,ar:blk(ar),tr:blk(tr),rows,st,inst:instOf(a)};
}
const pc2=(n,d)=>d?Math.round(n*100/d)+'%':'0%',n2=v=>String(v).padStart(2,'0'),fx2=v=>v==null?'-':v.toFixed(2).replace('.',',')+' ('+toL(v)+')';
const cellL=l=>l?`<td class="rl ${l}">${l}</td>`:'<td></td>';
function repHTML(c){
  const d=repData(c),{a,p,ar,tr,rows,st,inst}=d,U=unis(a).filter(u=>u.p===p&&!u.diag).map(u=>u.n),yr=new Date().getFullYear();
  const head=(B,tit)=>B.map(({co,cp})=>`<th colspan="${cp.length+1}" class="rc">${esc(cN(co,a.niv))}</th>`).join('');
  const sub=B=>B.map(({co,cp})=>cp.map((k,j)=>`<th class="rv"><div>${esc(k.t)}</div></th>`).join('')+'<th class="rv lg"><div>LOGRO</div></th>').join('');
  const resH=B=>B.map(({co})=>`<th class="rv rs"><div>${esc(cN(co,a.niv))}</div></th>`).join('');
  const body=rows.map(r=>`<tr><td class="rn">${r.i}</td><td class="rnm">${esc(r.s.ap.toUpperCase())} ${esc(r.s.nom.toUpperCase())}</td>${r.ar.map(x=>x.caps.map(cellL).join('')+cellL(x.l).replace('<td','<td data-lg="1"')).join('')}${r.ar.map(x=>cellL(x.l)).join('')}${r.la?`<td class="rl ra ${r.la}">${r.la}</td>`:'<td class="ra"></td>'}${tr.length?r.tr.map(x=>x.caps.map(cellL).join('')+cellL(x.l)).join('')+r.tr.map(x=>cellL(x.l)).join('')+cellL(r.lt):''}</tr>`).join('');
  return`<div class="rp" id="rp">
  <div class="rph"><div class="rpl"><b>${esc(inst.dre||'DIRECCIÓN REGIONAL DE EDUCACIÓN')}</b><br>${esc(inst.ugel||'UNIDAD DE GESTIÓN EDUCATIVA LOCAL')}<br>${/^I\.?E\.?/i.test(a.col)?esc(a.col):"I.E. «"+esc(a.col)+"»"}<br>${esc(inst.lugar||'')}</div>
  <div class="rpt"><h1>REGISTRO AUXILIAR DE EVALUACIÓN - EDUCACIÓN BÁSICA REGULAR ${yr}</h1>
  <table class="rpd"><tr><td>Nivel:</td><td class="v">${esc(CUR.niv[a.niv].n.toUpperCase())}</td><td>Grado:</td><td class="v">${a.gr}.°</td><td>Sección:</td><td class="v">${esc(a.sec)}</td><td>${a.per==='tri'?'Trimestre':'Bimestre'}:</td><td class="v">${esc(perL(a)[p].split(' ')[0])}</td></tr>
  <tr><td>Área curricular:</td><td class="v" colspan="3">${esc(areaN(c).toUpperCase())}</td><td>Docente:</td><td class="v">${esc(D.docente||'')}</td><td>Unidades:</td><td class="v">${U.join(', ')}</td></tr></table></div></div>
  <div class="rps"><table class="rpg"><thead>
  <tr><th rowspan="3" class="rv rn"><div>N.° de orden</div></th><th rowspan="3" class="rnm">APELLIDOS Y NOMBRES</th><th colspan="${ar.reduce((s,x)=>s+x.cp.length+1,0)}" class="rg">COMPETENCIAS</th><th colspan="${ar.length+1}" class="rg">RESUMEN</th>${tr.length?`<th colspan="${tr.reduce((s,x)=>s+x.cp.length+1,0)}" class="rg">COMPETENCIAS TRANSVERSALES</th><th colspan="${tr.length+1}" class="rg">RESUMEN</th>`:''}</tr>
  <tr>${head(ar)}${resH(ar)}<th rowspan="2" class="rv ra"><div>LOGRO DEL ÁREA CNEB</div></th>${tr.length?head(tr)+resH(tr)+'<th rowspan="2" class="rv ra"><div>LOGRO DE COMP. TRANS.</div></th>':''}</tr>
  <tr>${sub(ar)}${tr.length?sub(tr):''}</tr></thead><tbody>${body}</tbody></table></div>
  <div class="rpf">
  <table class="rpb"><tr><td>PROMEDIO MAYOR</td><td>${fx2(st.may)}</td></tr><tr><td>PROMEDIO DE LA SECCIÓN</td><td>${fx2(st.prom)}</td></tr><tr><td>PROMEDIO MENOR</td><td>${fx2(st.men)}</td></tr></table>
  <table class="rpb"><tr><td>MATRICULADOS</td><td>${n2(st.mat)}</td><td>100%</td></tr><tr><td>EVALUADOS</td><td>${n2(st.ev)}</td><td>${pc2(st.ev,st.mat)}</td></tr><tr><td>NO EVALUADOS</td><td>${n2(st.nev)}</td><td>${pc2(st.nev,st.mat)}</td></tr><tr><td>APROBADOS</td><td>${n2(st.apr)}</td><td>${pc2(st.apr,st.ev)}</td></tr><tr><td>DESAPROBADOS</td><td>${n2(st.des)}</td><td>${pc2(st.des,st.ev)}</td></tr></table>
  <table class="rpb"><tr><th>Niveles de logro</th><th>f</th><th>%</th></tr>${LV.map(l=>`<tr><td class="rl ${l}">${l}</td><td>${st.f[l]}</td><td>${pc2(st.f[l],st.ev)}</td></tr>`).join('')}</table>
  <div class="rpn">Los porcentajes de aprobados, desaprobados y nivel de logro se han calculado en base al número de estudiantes evaluados.</div></div>
  <div class="rpdt">${esc((inst.lugar||'').toUpperCase())}${inst.lugar?', ':''}${fechaLarga(new Date())}</div>
  <div class="rpfi"><div>____________________________<br>Docente</div><div>____________________________<br>Director(a)</div></div>
  </div>`;
}
function renderRep(m,c){
  const a=aula(c.aula),inst=instOf(a);
  m.innerHTML=`<h2>Registro auxiliar</h2>${regSel(c,a)}
  <div class="mini">Encabezado (DRE, UGEL, lugar, docente): se toma de <button class="lnk" id="goPerfil">Mi perfil</button>.</div>
  <div class="row"><button class="btn" id="rpHtml">Descargar para imprimir o PDF</button><button class="btn sec" id="rpXls">Descargar Excel</button></div>
  <div class="rpw">${repHTML(c)}</div>
  <p class="mini">Como la hoja de cada ${a.per==='tri'?'trimestre':'bimestre'} de su plantilla: capacidades y logro de cada competencia, resumen, logro del área y cuadro de nivel de logro. Para otro periodo, cámbielo arriba.</p>`;
}
const REPCSS=`.rp{font:10px Arial,sans-serif;color:#000;background:#fff;padding:8px;min-width:900px}.rp table{border-collapse:collapse}.rph{display:flex;gap:16px;align-items:flex-start;margin-bottom:6px}.rpl{font-size:9px;line-height:1.35;text-align:center;min-width:170px}.rpt{flex:1}.rpt h1{font-size:15px;text-align:center;text-decoration:underline;margin:0 0 6px;font-weight:800}
.rpd td{padding:1px 4px;font-size:10px;font-weight:700;text-align:right}.rpd td.v{border:1px solid #000;text-align:left;color:#1a7a2e;min-width:60px}
.rpg th,.rpg td{border:1px solid #000;padding:1px 2px;text-align:center}.rpg th{font-size:8px;font-weight:700;background:#fff}.rpg th.rg{background:#e7eef9;font-size:10px}.rpg th.rc{font-size:7.5px;max-width:120px;font-weight:700}
.rpg th.rv{height:120px;vertical-align:bottom;padding:2px 0;width:18px;min-width:18px}.rpg th.rv div{writing-mode:vertical-rl;transform:rotate(180deg);font-size:7px;font-weight:600;max-height:118px;overflow:hidden;line-height:1.05;margin:0 auto}
.rpg th.lg,.rpg td[data-lg]{background:#cfe2f3}.rpg th.ra,.rpg td.ra{background:#fde9c9}.rpg th.lg div,.rpg th.ra div{font-weight:800;font-size:8px}
.rpg td.rn{width:18px}.rpg .rnm{text-align:left;min-width:190px;font-size:9px;white-space:nowrap}.rpg td{height:14px;font-size:9px;font-weight:700}
.rl.C{color:#c00}.rpf{display:flex;gap:18px;align-items:flex-start;margin-top:12px;flex-wrap:wrap}.rpb td,.rpb th{border:1px solid #000;padding:2px 6px;font-size:9px}.rpb td:first-child{font-weight:700}.rpn{border:1px solid #000;padding:6px;font-size:9px;max-width:170px;text-align:center}
.rpdt{text-align:right;margin:10px 40px 0;font-size:10px;font-weight:700}.rpfi{display:flex;justify-content:space-around;margin-top:40px;text-align:center;font-size:9px}`;
function fallbackDl(base,xls,c){const blob=new Blob(['\ufeff'+curDoc(c)],{type:xls?'application/vnd.ms-excel':'text/html'}),u=URL.createObjectURL(blob),l=document.createElement('a');l.href=u;l.download=base+(xls?'.xls':'.html');document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),2000)}
const repDoc=c=>`<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><title>R.A.E. ${esc(aulaNom(aula(c.aula)))} ${esc(areaN(c))}</title><style>${REPCSS}@page{size:A4 landscape;margin:8mm}body{margin:0}</style></head><body>${repHTML(c)}</body></html>`;
const curDoc=c=>view==='reportes'?fullDoc(c,RDOC[rpT](c)):repDoc(c);
const curName=c=>{const a=aula(c.aula);return(view==='reportes'?({asis:'Asistencia',ses:'Sesion',rae:'RAE',siagie:'SIAGIE',ficha:'Ficha'})[rpT]:'RAE')+`_${a.gr}${a.sec}_${areaS(c)}_${perL(a)[perI(a)].replace(' ','_')}`};
document.getElementById('main').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const c=view==='reportes'?rpCl():(D.clases.find(x=>x.id===regCl)||clase());
  if(b.id==='rpPrint'){document.body.classList.add('printing');window.print();setTimeout(()=>document.body.classList.remove('printing'),800);return}
  if(b.id==='rpXls'||b.id==='rpHtml'){const base=curName(c).replace(/\s+/g,'_'),xls=b.id==='rpXls';
    const save=dl=>dl.save({filename:base+(xls?'.xls':'.html'),data:'\ufeff'+curDoc(c)}).then(()=>toast(xls?'Excel guardado<small>Ábralo con Excel; conserva el formato</small>':'Reporte guardado<small>Ábralo y use Imprimir para obtener el PDF</small>'),()=>toast('No se guardó el archivo'));
    if(window.claude&&window.claude.use){window.claude.use('downloads').then(dl=>dl?save(dl):fallbackDl(base,xls,c)).catch(()=>fallbackDl(base,xls,c))}else fallbackDl(base,xls,c);return}
});
document.getElementById('main').addEventListener('change',e=>{const t=e.target,c=view==='reportes'?rpCl():(D.clases.find(x=>x.id===regCl)||clase());const rr=()=>{if(view==='reportes')render();else $('.rpw').innerHTML=repHTML(c)};
  if(t.dataset.inst){instOf(aula(c.aula))[t.dataset.inst]=t.value.trim();save();rr();return}
  if(t.id==='rDoc'){D.docente=t.value.trim();save();rr()}
});

