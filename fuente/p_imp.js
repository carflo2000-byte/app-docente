
/* ---- Subir alumnos desde Excel o desde una foto/escaneo de la nómina ---- */
let IMP=null;/* {rows:[{gr,sec,ap,nom}], src} */
const nrm2=t=>String(t??'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const GRW={primero:1,primer:1,segundo:2,tercero:3,tercer:3,cuarto:4,quinto:5,sexto:6};
const toGr=v=>{const t=nrm2(v);const n=t.match(/\d/);if(n)return+n[0];for(const k in GRW)if(t.includes(k))return GRW[k];return null};
const toSec=v=>{const t=String(v??'').trim().toUpperCase().replace(/^SECCION\s*/,'');const m=t.match(/[A-Z]$|^[A-Z]\b/);return m?m[0]:(t?t.slice(0,3):null)};
const cap1=t=>String(t||'').trim().toLowerCase().replace(/(^|[\s-])(\p{L})/gu,(m,a,b)=>a+b.toUpperCase());
let xlsxP=null;
const loadXLSX=()=>xlsxP||(xlsxP=new Promise((ok,ko)=>{if(window.XLSX)return ok(window.XLSX);const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js';s.onload=()=>ok(window.XLSX);s.onerror=()=>{xlsxP=null;ko(new Error('xlsx'))};document.head.appendChild(s)}));
/* encuentra la fila de títulos y arma {gr,sec,ap,nom}; si no hay columnas de grado/sección usa las elegidas */
function rowsFromTable(T,defGr,defSec){
  let h=-1,ix={};
  for(let i=0;i<Math.min(T.length,30);i++){const r=T[i].map(nrm2);if(r.some(c=>c.includes('apellido')||c==='nombres'||c.includes('nombre'))){h=i;r.forEach((c,j)=>{
    if(/^grado|grado$/.test(c)||c==='grado')ix.gr=j;else if(c.includes('secc'))ix.sec=j;
    else if(c.includes('paterno'))ix.pat=j;else if(c.includes('materno'))ix.mat=j;
    else if(c.includes('apellidos y nombres')||c.includes('nombres y apellidos')||c.includes('apellidos nombres')||c==='estudiante'||c==='alumno')ix.full=j;
    else if(c.includes('apellido'))ix.ap=j;else if(c.includes('nombre'))ix.nom=j;});break}}
  const out=[];let gr=defGr,sec=defSec;
  if(h<0){/* sin títulos: una columna con «Apellidos, Nombres» o dos columnas */
    T.forEach(r=>{const c=r.map(x=>String(x??'').trim()).filter(Boolean);if(!c.length)return;const t=c.join(' ');const gg=t.match(/(\d)\s*[°º.]?\s*(grado)?\s*(secci[oó]n)?\s*["“]?([A-Z])["”]?\s*$/i);
      if(c.length===1&&/grado|secci/i.test(t)){const g=toGr(t);if(g)gr=g;const s=t.match(/secci[oó]n\s*:?\s*["“]?([A-Z])/i);if(s)sec=s[1].toUpperCase();return}
      if(/^\d+$/.test(c[0]))c.shift();if(!c.length)return;
      let ap,nom;if(c.length>=2&&!c[0].includes(',')){ap=c[0];nom=c.slice(1).join(' ')}else{const p=c.join(' ').split(',');ap=p[0];nom=p.slice(1).join(' ')}
      if(ap&&/[a-záéíóúñ]/i.test(ap))out.push({gr,sec,ap:cap1(ap),nom:cap1(nom)})});
    return out}
  for(let i=h+1;i<T.length;i++){const r=T[i];const g=(k)=>ix[k]!=null?String(r[ix[k]]??'').trim():'';
    let ap='',nom='';if(ix.full!=null){const t=g('full');if(t.includes(',')){[ap,...nom]=t.split(',');nom=nom.join(' ')}else{const w=t.split(/\s+/);ap=w.slice(0,2).join(' ');nom=w.slice(2).join(' ')}}else{ap=[g('pat'),g('mat'),g('ap')].filter(Boolean).join(' ');nom=g('nom')}
    if(!ap&&!nom)continue;if(/total|firma|director/i.test(ap))continue;
    out.push({gr:(ix.gr!=null&&toGr(g('gr')))||defGr,sec:(ix.sec!=null&&toSec(g('sec')))||defSec,ap:cap1(ap),nom:cap1(nom)})}
  return out}

function impSheet(){const cols=[...new Set(D.aulas.map(a=>a.col))];
  sheet(`<h3>Subir alumnos</h3><div class="sub">Desde un Excel (nómina del SIAGIE o su propia lista) o desde una foto o escaneo de la lista. La app los ubica en su grado y sección.</div>
  <label for="iCol">Colegio</label><input class="f" id="iCol" list="iCols" value="${esc(cols[0]||'')}"><datalist id="iCols">${cols.map(c=>`<option value="${esc(c)}">`).join('')}</datalist>
  <div class="sel" style="margin:10px 0 0"><select id="iNiv" aria-label="Nivel"><option value="sec">Secundaria</option><option value="prim">Primaria</option></select><select id="iPer" aria-label="Periodos"><option value="bim">Bimestres</option><option value="tri">Trimestres</option></select></div>
  <div class="mini" style="margin-top:8px">Si el archivo no trae columnas de grado y sección, se usan estos:</div>
  <div class="sel"><select id="iGr" aria-label="Grado">${[1,2,3,4,5,6].map(g=>`<option value="${g}">${g}.° grado</option>`).join('')}</select><input class="f" id="iSec" value="A" aria-label="Sección" style="flex:1 1 80px"></div>
  <div class="imp2"><label class="btn" for="iXls">Elegir Excel<input type="file" id="iXls" accept=".xlsx,.xls,.csv,.ods" hidden></label><label class="btn sec" for="iImg">Tomar foto o escanear<input type="file" id="iImg" accept="image/*" capture="environment" hidden></label></div>
  <div class="mini" id="iMsg">El Excel puede tener columnas como: Grado, Sección, Apellido paterno, Apellido materno, Nombres (o «Apellidos y nombres»).</div>
  <div id="iPrev"></div>`)}

function impPreview(){const box=$('#iPrev');if(!box)return;if(!IMP||!IMP.rows.length){box.innerHTML='<div class="warn">No se encontraron alumnos. Revise que el archivo tenga apellidos y nombres.</div>';return}
  const niv=$('#iNiv').value,col=$('#iCol').value.trim(),G={};IMP.rows.forEach(r=>{const k=r.gr+'|'+r.sec;(G[k]=G[k]||[]).push(r)});
  const keys=Object.keys(G).sort();
  box.innerHTML=`<h4>${IMP.rows.length} alumnos en ${keys.length} ${keys.length>1?'secciones':'sección'}</h4>
  ${keys.map(k=>{const[gr,sec]=k.split('|'),ex=D.aulas.find(a=>a.col===col&&a.niv===niv&&a.gr==gr&&a.sec===sec);return`<details class="comp"><summary><b>${gr}.° ${esc(sec)}</b> · ${G[k].length} alumnos · ${ex?'se agregan al aula existente':'aula nueva'}</summary><ol class="crl">${G[k].map(r=>`<li>${esc(r.ap)}, ${esc(r.nom)}</li>`).join('')}</ol></details>`}).join('')}
  <label>Áreas que usted dicta (para las aulas nuevas)</label><div class="ac" id="iAr">${nivAreas(niv).map(x=>`<label><input type="checkbox" value="${x}" ${(niv==='prim'?!['c2l','ef','ing'].includes(x):x==='mat')?'checked':''}> ${esc(AR(x).s||AR(x).n)}</label>`).join('')}</div>
  <div class="row"><button class="btn" id="iOk">Guardar alumnos</button><button class="btn sec" data-close>Cancelar</button></div>
  ${IMP.src==='foto'?'<div class="mini">Leído de la foto: revise los nombres antes de guardar.</div>':''}`}

function impSave(){const col=$('#iCol').value.trim(),niv=$('#iNiv').value,per=$('#iPer').value,ars=[...document.querySelectorAll('#iAr input:checked')].map(x=>x.value);
  if(!col){toast('Escriba el nombre del colegio');return}
  let nA=0,nAl=0,nDup=0;const G={};IMP.rows.forEach(r=>{const k=r.gr+'|'+r.sec;(G[k]=G[k]||[]).push(r)});
  Object.entries(G).forEach(([k,L])=>{const[gr,sec]=k.split('|');let a=D.aulas.find(x=>x.col===col&&x.niv===niv&&x.gr==gr&&x.sec===sec);
    if(!a){if(!ars.length)return;a={id:uid(),col,niv,gr:+gr,sec,per,uni:(per==='tri'?[2,2,2]:[2,2,2,2]),al:[]};D.aulas.push(a);nA++;
      D.clases.push(...ars.filter(ar=>nivAreas(niv).includes(ar)).map(ar=>({id:uid(),aula:a.id,area:ar,dias:[1,2,3,4,5],ini:'08:00',fin:'13:00'})))}
    L.forEach(r=>{const key=nrm2(r.ap+' '+r.nom);if(a.al.some(s=>nrm2(s.ap+' '+s.nom)===key)){nDup++;return}a.al.push({id:uid(),ap:r.ap,nom:r.nom});nAl++});
    a.al.sort((x,y)=>x.ap.localeCompare(y.ap,'es'))});
  if(!nAl&&!nDup){toast('Elija al menos un área para las aulas nuevas');return}
  IMP=null;save();closeSheet();render();toast(`${nAl} alumnos guardados${nA?' en '+nA+' aulas nuevas':''}${nDup?`<small>${nDup} ya estaban y no se repitieron</small>`:''}`)}

async function impXls(f){const msg=$('#iMsg');msg.textContent='Leyendo el archivo…';
  try{const X=await loadXLSX(),wb=X.read(await f.arrayBuffer(),{type:'array'}),rows=[];
    wb.SheetNames.forEach(n=>{const T=X.utils.sheet_to_json(wb.Sheets[n],{header:1,defval:'',raw:false});const g=toGr(n),s=(n.match(/\b([A-F])\b\s*$/i)||[])[1];rows.push(...rowsFromTable(T,g||+$('#iGr').value,(s||$('#iSec').value||'A').toUpperCase()))});
    IMP={rows,src:'excel'};msg.textContent=`Archivo: ${f.name}`;impPreview()}
  catch(err){msg.textContent=err.message==='xlsx'?'No se pudo cargar el lector de Excel. Revise su conexión e intente de nuevo.':'No se pudo leer el archivo. Guárdelo como .xlsx e intente de nuevo.'}}

async function impImg(f){const msg=$('#iMsg');let s=null;try{s=await window.claude.use('sample')}catch{}
  if(!s){msg.textContent='La lectura de fotos no está disponible aquí. Use un Excel.';return}
  msg.textContent='Leyendo la foto… puede tardar unos segundos.';
  const p=`Esta imagen es una nómina o lista de estudiantes de un colegio del Perú. Extrae TODOS los estudiantes en orden. Si la lista indica grado y sección, inclúyelos. Responde SOLO JSON con esta forma: {"filas":[{"grado":3,"seccion":"A","apellidos":"Quispe Mamani","nombres":"Rosa Elena"}]}. Usa null en grado o seccion si no aparecen. No inventes nombres; si una palabra no se lee, escribe lo que se vea.`;
  try{let v;try{v=await s.json(p,{images:[f],modelTier:'default'})}catch(e1){const r=await s(p,{images:[f],modelTier:'default'});v=JSON.parse((r.text.match(/\{[\s\S]*\}/)||['{}'])[0])}
    const gr=+$('#iGr').value,sec=($('#iSec').value||'A').toUpperCase();
    const rows=((v&&v.filas)||[]).filter(x=>x&&(x.apellidos||x.nombres)).map(x=>({gr:toGr(x.grado)||gr,sec:toSec(x.seccion)||sec,ap:cap1(x.apellidos),nom:cap1(x.nombres)}));
    IMP={rows,src:'foto'};msg.textContent=`Foto: ${rows.length} alumnos leídos`;impPreview()}
  catch(err){msg.textContent=err&&err.code==='not_granted'?'No se dio permiso para leer la foto.':err&&err.code==='rate_limited'?'Demasiadas lecturas seguidas. Espere un momento.':'No se pudo leer la foto. Intente con más luz o con un Excel.'}}

document.getElementById('main').addEventListener('click',e=>{const b=e.target.closest('button');if(b&&b.id==='impBtn')impSheet()});
document.getElementById('sheet').addEventListener('change',e=>{const t=e.target;
  if(t.id==='iXls'&&t.files[0]){impXls(t.files[0]);t.value=''}
  if(t.id==='iImg'&&t.files[0]){impImg(t.files[0]);t.value=''}
  if((t.id==='iNiv'||t.id==='iCol')&&IMP)impPreview();
});
document.getElementById('sheet').addEventListener('click',e=>{const b=e.target.closest('button');if(b&&b.id==='iOk')impSave()});
