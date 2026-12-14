
/* ---- Mi perfil (arriba a la izquierda) y rueda de Ajustes ---- */
const iniciales=n=>(n||'').trim().split(/\s+/).filter(Boolean).slice(0,2).map(x=>x[0].toUpperCase()).join('')||'?';
function topBar(){const b=$('#avI');if(b)b.textContent=iniciales(D.docente);const g=$('#gear');if(g)g.classList.toggle('on',view==='ajustes');const pf=$('#goPerfil2');if(pf)pf.classList.toggle('on',view==='perfil')}
function renderPerfil(m){
  D.perfil=D.perfil||{};const P=D.perfil,cols=[...new Set(D.aulas.map(a=>a.col))],al=D.aulas.reduce((s,a)=>s+a.al.length,0);
  m.innerHTML=`<div class="pf"><h2>Mi perfil</h2>
  <div class="pfh"><span class="av big">${esc(iniciales(D.docente))}</span><div><b>${esc(D.docente||'Docente')}</b><small>${D.aulas.length} aulas · ${D.clases.length} clases · ${al} estudiantes · ${cols.length} ${cols.length>1?'colegios':'colegio'}</small></div></div>
  <label for="pfN">Apellidos y nombres</label><input id="pfN" value="${esc(D.docente||'')}" placeholder="Como aparecerá en los reportes">
  <label for="pfD">DNI (opcional)</label><input id="pfD" data-pf="dni" inputmode="numeric" value="${esc(P.dni||'')}">
  <label for="pfE">Especialidad (opcional)</label><input id="pfE" data-pf="esp" value="${esc(P.esp||'')}" placeholder="Ej.: Educación Primaria, Matemática">
  <label for="pfC">Celular (opcional)</label><input id="pfC" data-pf="cel" inputmode="tel" value="${esc(P.cel||'')}">
  <h4>Mis colegios</h4><div class="mini" style="margin-bottom:6px">Estos datos salen en el encabezado de todos los reportes.</div>
  ${cols.map(col=>{const a=D.aulas.find(x=>x.col===col),I=instOf(a),au=D.aulas.filter(x=>x.col===col);return`<div class="comp"><b>${esc(col)}</b><div class="mini">${au.map(x=>esc(aulaNom(x))+' '+esc(CUR.niv[x.niv].n.toLowerCase())).join(' · ')}</div>
    <label>Dirección Regional</label><input data-col="${esc(col)}" data-k="dre" value="${esc(I.dre)}" placeholder="Dirección Regional de Educación de …">
    <label>UGEL</label><input data-col="${esc(col)}" data-k="ugel" value="${esc(I.ugel)}" placeholder="UGEL …">
    <label>Lugar (ciudad o distrito)</label><input data-col="${esc(col)}" data-k="lugar" value="${esc(I.lugar)}" placeholder="Ej.: Chontalí">
    <label>Inicio de clases</label><input type="date" data-col="${esc(col)}" data-k="ini" value="${esc(I.ini||(new Date().getFullYear()+'-03-02'))}">
    <label>Código modular</label><input data-col="${esc(col)}" data-k="cm" inputmode="numeric" value="${esc(I.cm||'')}"></div>`}).join('')}
  <p class="mini">Sus datos quedan solo en este dispositivo.</p></div>`;
}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.id==='goPerfil'||b.id==='goPerfil2'){view='perfil';evdId=pdId=null;closeSheet();render();scrollTo(0,0);return}
  if(b.id==='gear'){view='ajustes';evdId=pdId=null;closeSheet();render();scrollTo(0,0);return}
});
document.getElementById('main').addEventListener('change',e=>{if(view!=='perfil')return;const t=e.target;
  if(t.id==='pfN'){D.docente=t.value.trim();save();render();return}
  if(t.dataset.pf){D.perfil[t.dataset.pf]=t.value.trim();save();return}
  if(t.dataset.col){const a=D.aulas.find(x=>x.col===t.dataset.col);instOf(a)[t.dataset.k]=t.value.trim();if(t.dataset.k==='cm')D.aulas.filter(x=>x.col===t.dataset.col).forEach(x=>x.cm=t.value.trim());save();toast('Guardado')}
});
