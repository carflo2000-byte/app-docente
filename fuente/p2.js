/* ---- Unidades didácticas ---- */
const uniDef=a=>a.per==='tri'?[3,3,2]:[2,2,2,2];
const unis=a=>{const u=a.uni||uniDef(a);const L=[{n:0,p:0,diag:1}];let k=1;u.forEach((cnt,p)=>{for(let i=0;i<cnt;i++)L.push({n:k++,p})});return L};
const uName=u=>u.diag?'Unidad 0 · diagnóstica':'Unidad '+u.n;

function SEED(){
  const a1={id:'a1',col:'I.E. San Martín',niv:'sec',gr:3,sec:'B',per:'bim',al:mk(['Apaza Ccori, Luis','Cáceres Huamán, Valeria','Condori Mamani, Jhon','Flores Quispe, Camila','Huanca Ramos, Diego','Mamani Torres, Ana','Pérez Gómez, Sebastián','Quispe Laura, Mía','Ramos Cutipa, Thiago','Salas Pinto, Luciana','Ticona Vargas, Fabián','Vilca Choque, Daniela'])};
  const a2={id:'a2',col:'Colegio Santa Rosa',niv:'prim',gr:5,sec:'A',per:'tri',al:mk(['Aguilar Ríos, Mateo','Benites Cruz, Sofía','Chávez León, Adrián','Espinoza Paz, Valentina','Gutiérrez Sosa, Joaquín','Medina Rojas, Renata','Ortiz Lazo, Gael','Rojas Vera, Isabella','Torres Silva, Nicolás'])};
  const a3={id:'a3',col:'I.E. San Martín',niv:'sec',gr:1,sec:'A',per:'bim',al:mk(['Alanoca Cruz, Jimena','Arpasi Ticona, Kevin','Calizaya Rojas, Brenda','Choque Vilca, Yeferson','Flores Mamani, Ariana','Huanca Quispe, Elmer','Laura Condori, Milagros','Mamani Ccama, Jhoel','Pari Chura, Sheyla','Quispe Apaza, Rodrigo'])};
  const a4={id:'a4',col:'I.E. San Martín',niv:'sec',gr:1,sec:'B',per:'bim',al:mk(['Aduviri Paz, Yazmín','Aguilar Coila, Samir','Ancco Ramos, Elizabeth','Cahui Torres, Brandon','Coaquira Lima, Luz','Estaña Pino, Ricardo','Gómez Ari, Nayeli','Limachi Soto, Anthony','Ramos Tito, Greysi','Yupanqui Cruz, Diego'])};
  const S={ver:12,aulas:[a1,a2,a3,a4],
    clases:[
      {id:'c1',aula:'a1',area:'mat',dias:[1,2,3,4,5],ini:'08:00',fin:'09:30'},
      {id:'c2',aula:'a1',area:'cyt',dias:[1,3],ini:'10:00',fin:'11:30'},
      {id:'c3',aula:'a2',area:'mat',dias:[1,2,3,4,5],ini:'14:00',fin:'18:00'},
      {id:'c7',aula:'a2',area:'com',dias:[1,2,3,4,5],ini:'14:00',fin:'18:00'},
      {id:'c4',aula:'a2',area:'ps',dias:[1,2,3,4,5],ini:'14:00',fin:'18:00',cs:['iden','conv','amb','hist']},
      {id:'c8',aula:'a2',area:'cyt',dias:[1,2,3,4,5],ini:'14:00',fin:'18:00'},
      {id:'c10',aula:'a2',area:'ayc',dias:[1,2,3,4,5],ini:'14:00',fin:'18:00'},
      {id:'c11',aula:'a2',area:'rel',dias:[1,2,3,4,5],ini:'14:00',fin:'18:00'},
      {id:'c5',aula:'a3',area:'ept',dias:[2,4],ini:'11:30',fin:'13:00'},
      {id:'c6',aula:'a4',area:'ept',dias:[2,4],ini:'13:00',fin:'14:30'}
    ],
    cat:CAT0.map(x=>({...x})),uso:{},inc:[],asis:{},asisD:{},ev:{},cd:{},perSel:{},comp:{},evd:[],pd:[],xar:{},xco:{},xac:{},xcap:{},cfg:{calc:'prom'},clase:null,seedCD:1};
  const AU={a1,a2,a3,a4},P=['A','A','B','A','AD','B','A','C','A','B','A','AD','B','A'];
  let sDay=15;const ses=(cl,co,u,tit,cap,crit,al,f,ev,np,ob)=>{const cr=crit.map(t=>({id:uid(),t})),m={};al.forEach((s,i)=>{const r=f(i);if(r){m[s.id]={};cr.forEach((k,j)=>{const v=r(j);if(v)m[s.id][k.id]=v})}});S.evd.push({id:uid(),clases:cl,comp:co,un:u.n,p:u.p,diag:u.diag||0,tit,ev:ev||'ses',tipo:'cot',caps:[cap],crit:cr,m,np:np||{},ob:ob||{},ts:Date.now()-(sDay-=3)*864e5})};
  const ev=(cl,co,u,tit,tipo,caps,al,f,ts)=>{const m={};al.forEach((s,i)=>{const r=f(i);if(r){m[s.id]={};caps.forEach((k,j)=>{const v=r(j);if(v)m[s.id][k]=v})}});S.evd.push({id:uid(),clases:cl,comp:co,un:u.n,p:u.p,diag:u.diag||0,tit,tipo,caps,m,ob:{},ts:ts||Date.now()})};
  S.clases.forEach((c,ci)=>{const a=AU[c.aula],cur=perDef(a),U=unis(a);
    (c.cs||CUR.ar[c.area].c).forEach((co,j)=>{const caps=(CAP[co]||[]).map((t,i)=>co+'.'+i);
      for(let p=0;p<cur;p++){const us=U.filter(u=>u.p===p&&!u.diag);
        us.forEach((u,ui)=>ev([c.id],co,u,ui?'Producto de la unidad '+u.n:'Prácticas y sesiones de la unidad '+u.n,'esc',caps,a.al,i=>k=>{const b=[3,2,3,4,1,3,2,3,2,3,4,2][(i+ci+j)%12],v=Math.max(1,Math.min(4,b+((k+ui+p+i)%3-1)*((i+p)%2)));return['','C','B','A','AD'][v]},Date.now()-((cur-p)*55+(1-ui)*20+5)*864e5))}
    });
  });
  [['c1',a1],['c3',a2],['c7',a2]].forEach(([cid,a],ci)=>{const c=S.clases.find(x=>x.id===cid),u0=unis(a)[0];(c.cs||CUR.ar[c.area].c).filter(co=>!(cid==='c7'&&co!=='oral')).forEach((co,j)=>{const caps=(CAP[co]||[]).map((t,i)=>co+'.'+i);ev([cid],co,u0,j?'Situación diagnóstica '+(j+1):'Evaluación diagnóstica de entrada','esc',caps,a.al,i=>k=>['','C','B','A','AD'][Math.max(1,Math.min(4,[2,3,2,3,1,3,2,4,2,3,2,3][(i+ci+j)%12]+((k+i)%3===0?(i%2?1:-1):0)))],new Date(new Date().getFullYear(),2,12+j).getTime())})});
  {const L=[['P1','Texto 1: «La chacra de mi abuelo» (cuento)','lee.0','Identifica información explícita y relevante','B'],['P2','Texto 1: «La chacra de mi abuelo» (cuento)','lee.1','Deduce el significado de expresiones por el contexto','C'],['P3','Texto 1: «La chacra de mi abuelo» (cuento)','lee.1','Deduce características y sentimientos de los personajes','A'],['P4','Texto 1: «La chacra de mi abuelo» (cuento)','lee.1','Deduce relaciones de causa y efecto','D'],['P5','Texto 1: «La chacra de mi abuelo» (cuento)','lee.2','Opina sobre el contenido del texto','B'],['P6','Texto 2: «Cuidemos el agua» (afiche)','lee.0','Identifica información explícita y relevante','C'],['P7','Texto 2: «Cuidemos el agua» (afiche)','lee.1','Deduce el propósito comunicativo del texto','A'],['P8','Texto 2: «Cuidemos el agua» (afiche)','lee.1','Deduce el tema central','B'],['P9','Texto 2: «Cuidemos el agua» (afiche)','lee.2','Opina sobre el sentido de los recursos textuales','D'],['P10','Texto 3: «El cóndor andino» (infografía)','lee.0','Identifica información explícita y relevante','A'],['P11','Texto 3: «El cóndor andino» (infografía)','lee.1','Deduce relaciones lógicas entre las ideas','C'],['P12','Texto 3: «El cóndor andino» (infografía)','lee.2','Utiliza ideas del texto para sustentar una opinión','B'],
    ['E1','Carta a la directora','esc.0','Adecúa el texto al destinatario',''],['E2','Carta a la directora','esc.0','Adecúa el texto al propósito comunicativo',''],['E3','Carta a la directora','esc.0','Usa el tipo textual y el registro pertinentes',''],['E4','Carta a la directora','esc.1','Desarrolla las ideas en torno al tema sin digresiones',''],['E5','Carta a la directora','esc.1','Relaciona las ideas con conectores y referentes',''],['E6','Carta a la directora','esc.2','Usa recursos ortográficos y de puntuación',''],['E7','Carta a la directora','esc.2','Usa recursos gramaticales que dan claridad al texto','']];
    const items=L.map(([cod,sit,cap,des,clave])=>({id:uid(),cod,sit,comp:cap.split('.')[0],cap,des,clave})),r={},OP=['A','B','C','D'],RB=['ade','par','ina'];
    a2.al.forEach((st,i)=>{if(i>=a2.al.length-2)return;const q=[3,2,4,1,3,2,4,3,2,1][i%10];r[st.id]={};items.forEach((it,j)=>{const h=(i*7+j*3)%10;r[st.id][it.id]=it.clave?(h<q*2+2?it.clave:h===9?'SR':OP[(OP.indexOf(it.clave)+1+h%3)%4]):(h===9&&q<2?'SR':RB[Math.max(0,Math.min(2,Math.floor((h+(4-q)*2)/5)-0))])})});
    S.pd.push({id:uid(),clase:'c7',tit:'Evaluación diagnóstica de entrada · Comunicación',items,r});}
  const cur1=perDef(a1),u1=unis(a1).filter(u=>u.p===cur1&&!u.diag)[0];
  const yn=(i,k)=>((i*3+k*5)%7<5||k===1)?'s':'n';
  ses(['c1'],'cant',u1,'Sesión 1: Ofertas del mercado, descuentos y porcentajes','cant.0',['Expresa un descuento como porcentaje.','Plantea la operación que resuelve el problema.','Representa el porcentaje con material o gráfico.','Escribe la respuesta con la unidad correcta.'],a1.al,i=>k=>yn(i,k));
  ses(['c1'],'cant',u1,'Sesión 2: Calculamos el precio final','cant.2',['Calcula el descuento mentalmente o por escrito.','Usa el porcentaje equivalente (por ejemplo, 25 % = 1/4).','Verifica su resultado con la calculadora.'],a1.al,i=>i<9?(k=>yn(i+2,k)):null);
  ses(['c1'],'cant',u1,'Sesión 3: ¿Qué oferta conviene más?','cant.3',['Compara dos ofertas con argumentos.','Justifica su elección con cálculos.'],a1.al,i=>i<6?(k=>yn(i+1,k+1)):null);
  {const J=a1.al[2].id,A5=a1.al[5].id;
  ses(['c1'],'cant',u1,'Examen de la unidad: porcentajes y descuentos','cant.1',['Resuelve problemas de descuentos sucesivos.','Calcula el porcentaje de una cantidad.','Explica el procedimiento que usó.','Comprueba su respuesta.'],a1.al,i=>i===2?(k=>k===1?'s':'n'):(k=>yn(i+3,k)),'exa',{},{[J]:'Dejó en blanco las preguntas 3 y 4.'});
  ses(['c1'],'cant',u1,'Proyecto: presupuesto de la fiesta del aula','cant.3',['Presenta el presupuesto en una tabla ordenada.','Aplica descuentos y porcentajes correctamente.','Justifica qué oferta conviene.'],a1.al,i=>i===2||i===5?null:(k=>yn(i,k+2)),'pro',{[J]:'np',[A5]:'ju'},{[J]:'No entregó en la fecha ni en la prórroga.',[A5]:'Estuvo con descanso médico.'});}
  ev(['c1'],'cant',u1,'Práctica calificada: porcentajes','esc',['cant.0','cant.1','cant.2'],a1.al,i=>i<7?(k=>P[(i*5+k*3)%P.length]):null);
  const cur3=perDef(a3),u3=unis(a3).filter(u=>u.p===cur3&&!u.diag)[0];
  ses(['c5','c6'],'empr',u3,'Sesión 3: Tejemos vinchas para el cabello fortaleciendo nuestra creatividad y perseverancia','empr.1',['Manipula correctamente las agujas y la lana.','Aplica las puntadas básicas del tejido.','Demuestra perseverancia y responsabilidad.','Presenta un tejido ordenado y con buen acabado.'],[...a3.al,...a4.al.slice(0,4)],i=>k=>yn(i,k));
  const d=n=>{const x=new Date();x.setDate(x.getDate()-n);return ymd(x)};
  const ob=(cl,a,i,cid,n,h,nota)=>{const c=S.cat.find(x=>x.id===cid);S.inc.push({id:uid(),clase:cl,area:S.clases.find(x=>x.id===cl).area,al:a.al[i].id,inc:cid,txt:c.t,via:'toque',nota:nota||'',fecha:d(n),hora:h,ts:Date.now()-n*86400000,ms:0,per:perDef(a)})};
  ob('c1',a1,2,'tarea',2,'08:14');ob('c1',a1,2,'distrae',6,'08:40','Conversaba durante la explicación');ob('c2',a1,2,'material',8,'10:05');
  ob('c1',a1,7,'bien',3,'09:02','Explicó su solución en la pizarra');ob('c1',a1,10,'celular',4,'08:22');
  ob('c4',a2,3,'ayuda',2,'16:10');ob('c3',a2,1,'tarea',5,'14:05');
  S.asis['c1|'+d(6)]={[a1.al[2].id]:'T'};S.asis['c2|'+d(8)]={[a1.al[2].id]:'F'};
  {let k=0;for(let n=1;n<=40&&k<22;n++){const x=new Date();x.setDate(x.getDate()-n);const w=x.getDay();if(w===0||w===6)continue;k++;
    if([1,3].includes(w)){const r={};a1.al.forEach((st,i)=>{const h=(i*7+n*3)%23;if(h===0||(i===2&&n%4===0))r[st.id]='F';else if(h===5||h===11)r[st.id]='T'});S.asis['c1|'+d(n)]=r}
    const r2={};a2.al.forEach((st,i)=>{const h=(i*5+n*7)%19;if(h===0||(i===4&&n%5===0))r2[st.id]='F';else if(h===3)r2[st.id]='T'});S.asis['a2|'+d(n)]=r2;
    const T=['tarea','distrae','atencion','material','celular','bien','ayuda','banio','tarde'];
    if(n%2===0)ob('c1',a1,(n*5)%a1.al.length,T[n%T.length],n,'08:'+String(10+n%40).padStart(2,'0'));
    ob('c7',a2,(n*3)%a2.al.length,T[(n+2)%T.length],n,'15:'+String(10+n%40).padStart(2,'0'));}}
  {const ad=(h,m)=>{const[x,y]=h.split(':').map(Number),t=x*60+y+m;return String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0')};
   Object.entries(S.asis).forEach(([k,r])=>{const id=k.split('|')[0],c=S.clases.find(x=>x.id===id)||S.clases.find(x=>x.aula===id);Object.entries(r).forEach(([sid,v],i)=>{if(v==='T'){(S.asisD[k]=S.asisD[k]||{})[sid]={h:ad(c.ini,4+(i*7+k.length)%22),ini:c.ini}}})});
   const J=a1.al[2].id;S.asisD['c1|'+d(6)]={...S.asisD['c1|'+d(6)],[J]:{h:'08:17',ini:'08:00'}};
   S.asisD['c2|'+d(8)]={[J]:{h:'11:00',ini:'10:00',mot:'Llegó a las 11:00, faltando 30 min para terminar la clase: se consideró falta'}};
   const fj=Object.keys(S.asis).filter(k=>k.startsWith('c1|')&&S.asis[k][J]==='F').sort()[0];if(fj)(S.asisD[fj]=S.asisD[fj]||{})[J]={j:'sal',mot:'Cita médica, presentó constancia'};}
  return S;
}

let D;
try{D=JSON.parse(localStorage.getItem(KEY))}catch{}
if(!D||!D.aulas||!(D.ver>=12))D=SEED(); /* esta versión cambia el modelo de evaluación: se parte de los datos de ejemplo */
['xar','xco','xac','xcap','ev','cd','perSel','comp','asisD'].forEach(k=>{D[k]=D[k]||{}});D.evd=D.evd||[];D.pd=D.pd||[];D.cfg=D.cfg||{calc:'prom'};D.cfg.cot=D.cfg.cot||[1,0.75,0.5];D.cfg.tmax=D.cfg.tmax||0;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(D))}catch{}};

let mode='asis',view='inicio',sug=false,t0=0,undo=null,tT=null,regCl=null,evdId=null,pdId=null,regV='niv';
const today=()=>ymd(new Date());
const aula=id=>D.aulas.find(a=>a.id===id);
const clase=()=>D.clases.find(c=>c.id===D.clase)||D.clases[0];
const alumnos=()=>{const a=aula(clase().aula);return a?a.al:[]};
const perI=a=>D.perSel[a.id]??perDef(a);
/* en primaria la asistencia es del aula (un solo docente); en secundaria, de cada clase */
const minsD=(a,b)=>{if(!a||!b)return null;const[x,y]=a.split(':').map(Number),[u,v]=b.split(':').map(Number);return Math.max(0,u*60+v-(x*60+y))};
const JUS={jus:'Justificada',per:'Con permiso',sal:'Por salud'};
const asD=k=>D.asisD[k]||(D.asisD[k]={});
const motFalta=(h,mn,c)=>`Llegó a las ${h}, ${mn} min después del inicio${c&&c.fin?' ('+minsD(h,c.fin)+' min antes del final)':''}: se consideró falta`;
const asisId=c=>aula(c.aula).niv==='prim'?c.aula:c.id;
const asisKey=()=>asisId(clase())+'|'+today();
const esPrim=c=>aula(c.aula).niv==='prim';
const areaSw=c=>{if(!esPrim(c))return'';const L=D.clases.filter(x=>x.aula===c.aula);return L.length>1?`<div class="sel"><select id="areaSw" aria-label="Área">${L.map(x=>`<option value="${x.id}" ${x.id===c.id?'selected':''}>Área: ${esc(areaN(x))}</option>`).join('')}</select></div>`:''};
const asis=()=>D.asis[asisKey()]||(D.asis[asisKey()]={});
const incHoy=()=>D.inc.filter(x=>x.clase===clase().id&&x.fecha===today());
const catOrd=()=>[...D.cat].sort((a,b)=>(D.uso[b.id]||0)-(D.uso[a.id]||0));
const compsOf=c=>{const a=aula(c.aula);return nivAreas(a.niv).includes(c.area)?areaComps(c.area):[]};
/* competencias que el docente evalúa en esta clase: por defecto las del área, sin transversales */
const evalComps=c=>{const base=compsOf(c);if(!base.length)return[];const all=[...base,...CUR.tr];return c.cs?all.filter(x=>c.cs.includes(x)):base};
const compSel=c=>{const cs=evalComps(c);return cs.includes(D.comp[c.id])?D.comp[c.id]:cs[0]};
const capsOf=(c,co)=>{const L=capsAll(co),s=(c.cap||{})[co];return s?L.filter(x=>s.includes(x.id)):L};
const capIdx=(co,id)=>capsAll(co).findIndex(x=>x.id===id)+1;
const ctxLine=c=>{const a=aula(c.aula);return CUR.niv[a.niv].n+' · '+a.col};

/* ---- Cálculo: evidencias → capacidades → logro de la competencia → logro del área ---- */
const evdsOf=(c,p,co)=>D.evd.filter(e=>e.clases.includes(c.id)&&e.comp===co&&e.p===p&&!e.diag);
/* nota de una sesión (lista de cotejo con sus propios criterios) para la capacidad que evalúa */
const EVT=[['ses','Sesión de clase'],['exa','Examen'],['pra','Práctica calificada'],['pro','Proyecto'],['exp','Exposición'],['tar','Tarea'],['tgr','Trabajo grupal'],['otr','Otra evidencia']];
const evTipo=e=>e.ev||(/examen|prueba|evaluaci[oó]n/i.test(e.tit)?'exa':/pr[aá]ctica/i.test(e.tit)?'pra':/proyecto|producto/i.test(e.tit)?'pro':/exposici/i.test(e.tit)?'exp':/tarea/i.test(e.tit)?'tar':/grupal|equipo/i.test(e.tit)?'tgr':/sesi[oó]n/i.test(e.tit)?'ses':'otr');
const evTN=e=>(EVT.find(x=>x[0]===evTipo(e))||EVT[7])[1];
const npTxt=e=>({exa:'No rindió el examen',pra:'No rindió la práctica',pro:'No presentó el proyecto',exp:'No realizó la exposición',tar:'No presentó la tarea',tgr:'No presentó el trabajo grupal',ses:'No presentó el trabajo de la sesión',otr:'No presentó la evidencia'})[evTipo(e)];
const npOf=(e,sid)=>(e.np&&e.np[sid])||'';
const evHecho=(e,sid)=>!!npOf(e,sid)||evCols(e).every(k=>(e.m[sid]||{})[k.id]);
const npEtq=(e,sid)=>{const st=npOf(e,sid);return st==='np'?npTxt(e)+' (C)':st==='ju'?'Ausente justificado (no cuenta)':''};
function sesNota(e,sid){const st=npOf(e,sid);if(st==='np')return{l:'C',y:0,n:e.crit.length,np:1};if(st==='ju')return null;const m=e.m[sid]||{},mk=e.crit.filter(k=>m[k.id]);if(!mk.length)return null;const y=mk.filter(k=>m[k.id]==='s').length,r=y/mk.length,t=D.cfg.cot;return{l:r>=t[0]?'AD':r>=t[1]?'A':r>=t[2]?'B':'C',y,n:mk.length}}
function capLevel(c,p,co,kid,sid){let s=0,n=0;evdsOf(c,p,co).forEach(e=>{if(e.crit){if(e.caps[0]!==kid)return;const g=sesNota(e,sid);if(g){s+=VAL[g.l];n++}return}const st=npOf(e,sid);if(st==='ju')return;const v=st==='np'?'C':(e.m[sid]||{})[kid];if(v){s+=VAL[v];n++}});return n?{l:toL(s/n),v:s/n,n}:null}
const evCols=e=>e.crit||e.caps.map(id=>({id}));
function agg(vals){if(!vals.length)return null;
  if(D.cfg.calc==='moda'){const f={};vals.forEach(v=>{const l=toL(v);f[l]=(f[l]||0)+1});const mx=Math.max(...Object.values(f)),top=LV.filter(l=>f[l]===mx);return top.length===1?top[0]:toL(vals.reduce((a,b)=>a+b,0)/vals.length)}
  return toL(vals.reduce((a,b)=>a+b,0)/vals.length)}
/* como la plantilla: cada capacidad ya es una letra; el logro es el promedio redondeado (AD 4, A 3, B 2, C 1) */
const logroCalc=(c,p,co,sid)=>agg(capsOf(c,co).map(k=>capLevel(c,p,co,k.id,sid)).filter(Boolean).map(x=>VAL[x.l]));
function logro(c,p,co,sid){const o=D.ev[evK(c.id,p,co,sid)];if(o)return{l:o.l,man:1,calc:logroCalc(c,p,co,sid)};const l=logroCalc(c,p,co,sid);return l?{l,man:0,calc:l}:null}
const logroArea=(c,p,sid)=>agg(evalComps(c).filter(co=>!CUR.tr.includes(co)).map(co=>logro(c,p,co,sid)).filter(Boolean).map(x=>VAL[x.l]));
const faltaCD=(c,p,co,sid)=>{const a=aula(c.aula),g=logro(c,p,co,sid);return g&&needCD(a.niv,g.l)&&!D.cd[evK(c.id,p,co,sid)]};
if(D.seedCD){D.clases.forEach(c=>{const a=aula(c.aula);for(let p=0;p<perDef(a);p++)evalComps(c).forEach(co=>a.al.forEach((s,i)=>{const g=logro(c,p,co,s.id);if(g&&needCD(a.niv,g.l)&&i%4)D.cd[evK(c.id,p,co,s.id)]=g.l==='C'?'Necesita apoyo para elegir una estrategia y explicar su procedimiento. Se acordó práctica guiada en casa.':'Avanza en los procedimientos; aún requiere apoyo para justificar sus respuestas.'}))});delete D.seedCD}

function sugerir(){
  const d=new Date(),w=d.getDay(),h=hm(d);
  const hoy=D.clases.filter(c=>c.dias.includes(w)).sort((a,b)=>a.ini.localeCompare(b.ini));
  const ahora=hoy.find(c=>h>=c.ini&&h<c.fin)||hoy.find(c=>c.ini>h);
  if(ahora){D.clase=ahora.id;sug=true}else{sug=false;if(!D.clase)D.clase=D.clases[0].id}
}
function hdr(){
  const c=clase(),a=aula(c.aula);
  $('#cAula').textContent=aulaNom(a)+' · '+areaS(c);
  $('#cCol').textContent=ctxLine(c)+' · '+c.ini+'–'+c.fin;
  $('#cSug').hidden=!sug;
  document.querySelectorAll('#seg button').forEach(b=>b.classList.toggle('on',b.dataset.m===mode));
  document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('on',b.dataset.v===view));
  $('header').hidden=view!=='clase';$('#bar').hidden=!(view==='clase'&&mode==='inc');
}
const perSelect=(a,id)=>`<select id="${id}" data-aula="${a.id}" aria-label="Periodo">${perL(a).map((p,i)=>`<option value="${i}" ${i===perI(a)?'selected':''}>${p}</option>`).join('')}</select>`;
const lvB=(l,x)=>l?`<span class="lv ${l}${x||''}">${l}</span>`:'<span class="mini">–</span>';

function render(){
  hdr();if(typeof topBar==='function')topBar();
  const m=$('#main');
  if(view==='inicio'){renderInicio(m);return}
  if(view==='clase'){
    if(mode==='ev'){renderEval(m);return}
    const A=asis(),n={};incHoy().forEach(x=>n[x.al]=(n[x.al]||0)+1);
    const al=alumnos();
    const f=Object.values(A).filter(v=>v==='F').length,t=Object.values(A).filter(v=>v==='T').length;
    m.innerHTML=`${mode==='inc'?areaSw(clase()):''}<div class="hint">${mode==='inc'?'Toque al alumno y luego la observación. Se guarda sola en '+esc(areaN(clase()))+'.':`Todos presentes. Toque una vez: falta. Otra vez: tardanza, y se guarda la hora de llegada. Otra vez: detalle (hora, motivo, justificación). Presentes ${al.length-f} · Faltas ${f} · Tardanzas ${t}`}</div>
    <div class="grid">${al.map(s=>{const st=A[s.id]||'',dd=(D.asisD[asisKey()]||{})[s.id]||{},mn=minsD(dd.ini,dd.h);return`<button class="st ${st}" data-s="${s.id}">${st?`<span class="as">${st==='F'?'Falta'+(dd.j?' J':dd.h?' '+dd.h:''):'Tarde'+(mn!=null?' '+mn+' min':'')}</span>`:''}${n[s.id]?`<span class="n">${n[s.id]}</span>`:''}<b>${esc(s.ap.split(' ')[0])}</b><span>${esc(s.nom.split(' ')[0])}</span></button>`}).join('')}</div>
    ${al.length?'':'<div class="empty">Esta aula no tiene alumnos. Agréguelos en Ajustes.</div>'}
    <p class="sample">Nombres y horario de ejemplo.</p>`;
  }else if(view==='resumen')renderRes(m);
  else if(view==='registro')renderReg(m);
  else if(view==='reportes')renderReps(m);
  else if(view==='perfil')renderPerfil(m);
  else if(view==='alumno')renderAlu(m);
  else renderAj(m);
}

/* ---- Inicio ---- */
function renderInicio(m){
  const w=new Date().getDay(),hoy=D.clases.filter(c=>c.dias.includes(w)).sort((a,b)=>a.ini.localeCompare(b.ini)),otras=D.clases.filter(c=>!c.dias.includes(w));
  const visto=new Set(),uno=L=>L.filter(c=>{if(!esPrim(c))return true;if(visto.has(c.aula))return false;visto.add(c.aula);return true});
  const btn=c=>{const a=aula(c.aula),p=esPrim(c),n=D.clases.filter(x=>x.aula===c.aula).length,on=sug&&(p?aula(clase().aula)===a:c.id===D.clase);return`<button class="opt ${on?'on':''}" data-go="${p&&aula(clase().aula)===a?clase().id:c.id}"><b>${esc(aulaNom(a))} · ${p?'docente de aula, '+n+' áreas':esc(areaN(c))}</b><small>${esc(ctxLine(c))} · ${c.ini}–${c.fin}${on?' · sugerida ahora':''}</small></button>`};
  m.innerHTML=`<div class="alr"><input class="f" id="aluQ" type="search" placeholder="Buscar alumno por apellido o nombre" value="${esc(aluQ)}" aria-label="Buscar alumno" autocomplete="off"><div id="aluRes">${aluResults()}</div></div><div class="hero"><span>Cuaderno del docente</span><h1>Registro Auxiliar de Evaluación por Competencias</h1><p>Registre las evidencias del progreso de cada estudiante en todas las áreas que enseña. El logro de cada competencia se calcula solo, desde sus capacidades.</p></div>
  <h2>Hoy</h2>${uno(hoy).map(btn).join('')||'<div class="empty">No tiene clases hoy en su horario.</div>'}
  ${otras.length?`<h2 style="margin-top:18px">Otras clases</h2>${uno(otras).map(btn).join('')}`:''}
  <p class="sample">Colegios, horarios y alumnos de ejemplo.</p>`;
}

/* ---- Evaluar: competencias, capacidades, evidencias y logro ---- */
function renderEval(m){
  if(pdId){renderPd(m);return}
  if(evdId){renderEvd(m);return}
  const c=clase(),a=aula(c.aula),p=perI(a),al=alumnos();
  if(!compsOf(c).length){m.innerHTML='<div class="empty">Esta clase no tiene competencias. Agréguelas en Ajustes.</div>';return}
  const co=compSel(c);
  const chips=`<div class="chips" role="tablist">${evalComps(c).map(x=>`<button class="chip ${CUR.tr.includes(x)?'tr':''} ${x===co?'on':''}" data-co="${x}">${esc(cS(x))}</button>`).join('')}<button class="chip" id="edComps">Elegir competencias</button></div>`;
  if(!co){m.innerHTML=`<div class="sel">${perSelect(a,'perS')}</div>${chips}<div class="empty">No eligió competencias para esta clase.</div>`;return}
  const cp=capsOf(c,co),U=unis(a).filter(u=>u.p===p&&(!u.diag||p===0));
  const E=D.evd.filter(e=>e.clases.includes(c.id)&&e.comp===co&&e.p===p);
  const hechos=al.filter(s=>logro(c,p,co,s.id)).length,pend=al.filter(s=>faltaCD(c,p,co,s.id)).length;
  m.innerHTML=`${areaSw(c)}<div class="sel">${perSelect(a,'perS')}</div>${chips}
  <div class="comp"><b>${esc(cN(co,a.niv))}</b>${CUR.tr.includes(co)?' <span class="tag">transversal</span>':''}
  <div class="mini" style="margin-top:6px">Capacidades que evalúa</div>
  <ol class="crl">${cp.map(k=>`<li><b>C${capIdx(co,k.id)}.</b> ${esc(k.t)}${k.propia?' <span class="tag">propia</span>':''}</li>`).join('')}</ol>
  <div class="row"><button class="btn sec" id="edCaps">Capacidades</button><button class="btn" id="newEvd">Registrar sesión</button></div></div>
  <h4>Sesiones y evidencias de ${esc(perL(a)[p])}</h4>
  ${U.map(u=>{const L=E.filter(e=>e.un===u.n);return`<div class="uh">${uName(u)}</div>${u.diag?pdList(c):''}${L.map(e=>{const n=al.filter(s=>evHecho(e,s.id)).length;return`<button class="opt" data-evd="${e.id}"><b>${esc(e.tit)}</b><small>${evTN(e)} · ${e.crit?'Lista de cotejo · '+e.crit.length+' criterios':'Escala AD, A, B, C'} · ${e.caps.map(k=>'C'+capIdx(co,k)).join(', ')} · ${n} de ${al.length} completos${e.clases.length>1?' · '+e.clases.length+' secciones':''}${u.diag?' · no suma al logro':''}</small></button>`}).join('')||'<div class="mini" style="margin:0 4px 8px">Sin sesiones.</div>'}`}).join('')}
  <h4>Logro de la competencia</h4>
  <div class="mini" style="margin-bottom:8px">${hechos} de ${al.length} con logro en ${esc(perL(a)[p])}${pend?` · <span style="color:var(--C);font-weight:700">${pend} sin conclusión descriptiva</span>`:''}. Se calcula de las capacidades (${D.cfg.calc==='moda'?'nivel más frecuente':'promedio redondeado: AD 4, A 3, B 2, C 1'}); usted puede ajustarlo.</div>
  <div class="grid ev">${al.map(s=>{const g=logro(c,p,co,s.id);return`<button class="st" data-s="${s.id}">${g?`<span class="lv ${g.l}">${g.l}</span>`:'<span class="lv no">–</span>'}${faltaCD(c,p,co,s.id)?'<span class="cdx" title="Falta conclusión descriptiva"></span>':''}${g&&g.man?'<span class="sg">ajustado</span>':''}<b>${esc(s.ap.split(' ')[0])}</b><span>${esc(s.nom.split(' ')[0])}</span></button>`}).join('')}</div>`;
}
function hojaLogro(sid){
  const c=clase(),a=aula(c.aula),co=compSel(c),p=perI(a),al=alumnos(),s=al.find(x=>x.id===sid);if(!s)return;
  const k=evK(c.id,p,co,sid),g=logro(c,p,co,sid),l=g&&g.l,req=l&&needCD(a.niv,l),i=al.indexOf(s);
  const obs=D.inc.filter(x=>x.al===sid&&x.clase===c.id&&x.per===p).length;
  sheet(`<h3>${esc(s.ap)}, ${esc(s.nom.split(' ')[0])}</h3><div class="sub">${esc(cS(co))} · ${esc(perL(a)[p])} · alumno ${i+1} de ${al.length}${obs?` · ${obs} ${obs>1?'observaciones':'observación'}`:''}</div>
  <table class="cap"><tbody>${capsOf(c,co).map(x=>{const r=capLevel(c,p,co,x.id,sid);return`<tr><td>C${capIdx(co,x.id)}. ${esc(x.t)}</td><td>${r?lvB(r.l):'<span class="mini">–</span>'}</td><td class="mini">${r?r.n+(r.n>1?' notas':' nota'):''}</td></tr>`}).join('')}</tbody></table>
  <div class="mini" style="margin:8px 0 4px">Logro calculado: <b>${g&&g.calc||'sin evidencias'}</b>${g&&g.man?` · ajustado por usted a <b>${g.l}</b>`:''}. Toque otra letra para ajustarlo.</div>
  <div class="lvb">${LV.map(x=>`<button class="${x} ${x===l?'on':''} ${g&&g.calc===x?'sug':''}" data-lv="${x}" data-for="${sid}"><b>${x}</b><span>${ESC[x][0]}</span></button>`).join('')}</div>
  ${req?`<div class="warn">Con ${l} en ${a.niv==='prim'?'primaria':'secundaria'} la conclusión descriptiva es obligatoria: avances, dificultades y recomendaciones.</div>`:''}
  <label for="cdT">Conclusión descriptiva ${req?'(obligatoria)':'(opcional)'}</label><textarea id="cdT" data-k="${esc(k)}" placeholder="Ej.: Traduce situaciones a porcentajes; aún confunde descuento e incremento. Practicar con problemas de compras.">${esc(D.cd[k]||'')}</textarea>
  <div class="row"><button class="btn" data-next="${sid}">${i<al.length-1?'Siguiente alumno':'Terminar'}</button>${g&&g.man?`<button class="btn sec" data-quitar="${sid}">Usar el calculado</button>`:''}<button class="btn sec" data-close>Cerrar</button></div>`);
}
function siguiente(sid){
  const al=alumnos(),i=al.findIndex(x=>x.id===sid);
  render();
  if(i>=0&&i<al.length-1)hojaLogro(al[i+1].id);else{closeSheet();toast('Competencia revisada para esta aula<small>Elija otra competencia arriba</small>')}
}
function ponerNivel(sid,l){
  const c=clase(),a=aula(c.aula),co=compSel(c),p=perI(a),k=evK(c.id,p,co,sid);
  if(logroCalc(c,p,co,sid)===l)delete D.ev[k];else D.ev[k]={l,ts:Date.now()};save();
  if(needCD(a.niv,l)&&!D.cd[k]){render();hojaLogro(sid);setTimeout(()=>{const t=$('#cdT');if(t)t.focus()},50);return}
  siguiente(sid);
}
function renderEvd(m){
  const e=D.evd.find(x=>x.id===evdId),c=clase();if(!e||!e.clases.includes(c.id)){evdId=null;renderEval(m);return}
  const a=aula(c.aula),al=alumnos(),U=unis(a).find(u=>u.n===e.un)||{n:e.un},ses=!!e.crit;
  const cp=e.caps.map(id=>capsAll(e.comp).find(k=>k.id===id)).filter(Boolean),cols=ses?e.crit:cp;
  const comp=al.filter(s=>evHecho(e,s.id)).length,cot=e.tipo==='cot';
  m.innerHTML=`<button class="back" id="evBack">← Evaluar ${esc(cS(e.comp))}</button>
  <h2 style="font-size:19px">${esc(e.tit)}</h2><div class="hint"><b>${evTN(e)}</b> · ${esc(areaS(c))} · ${esc(aulaNom(a))} · ${uName(U)} · ${ses?'lista de cotejo':'escala AD, A, B, C'} · ${comp} de ${al.length} completos</div>
  ${ses?`<div class="comp"><div class="mini">Capacidad que evalúa</div><b>C${capIdx(e.comp,e.caps[0])}. ${esc((cp[0]||{}).t||'')}</b><div class="mini" style="margin-top:8px">Criterios de la sesión</div><ol class="crl">${e.crit.map((k,i)=>`<li><b>${i+1}.</b> ${esc(k.t)}</li>`).join('')}</ol><div class="mini">Nota de la sesión: ${Math.round(D.cfg.cot[0]*100)} % de Sí o más = AD; ${Math.round(D.cfg.cot[1]*100)} % = A; ${Math.round(D.cfg.cot[2]*100)} % = B; menos = C. Esta nota llena la capacidad.</div><div class="row"><button class="btn sec" id="edSes">Editar sesión y criterios</button></div></div>`:`<ol class="crl">${cp.map(k=>`<li><b>C${capIdx(e.comp,k.id)}.</b> ${esc(k.t)}</li>`).join('')}</ol><div class="row"><button class="btn sec" id="edSes">Editar título</button></div>`}
  <div class="hint">${cot?'Toque cada casilla: Sí, No o vacía. «Sí ↓» completa con Sí las vacías de ese criterio.':'Toque cada casilla para pasar por A, B, C, AD y vacía. «A ↓» completa con A las vacías.'} Toque un nombre para marcar «No presentó», «Ausente justificado» o escribir una nota que verá el apoderado en la ficha.</div>
  <div class="scroll"><table class="lc"><thead><tr><th>Alumno</th>${cols.map((k,i)=>`<th><button class="fill" data-fill="${k.id}">${ses?i+1:'C'+capIdx(e.comp,k.id)}<br>${cot?'Sí':'A'} ↓</button></th>`).join('')}${ses?'<th>Nota</th>':''}</tr></thead>
  <tbody>${al.map(s=>{const g=ses&&sesNota(e,s.id),st=npOf(e,s.id);return`<tr><td><button class="nm" data-aob="${s.id}">${esc(s.ap.split(' ')[0])} ${esc(s.nom.split(' ')[0])}</button>${e.ob[s.id]?`<div class="mini">${esc(e.ob[s.id])}</div>`:''}</td>${st?`<td colspan="${cols.length}"><button class="npb ${st}" data-aob="${s.id}">${esc(npEtq(e,s.id))}</button></td>`:cols.map(k=>{const v=(e.m[s.id]||{})[k.id]||'';return`<td><button class="ck ${v}" data-mk="${s.id}|${k.id}">${v==='s'?'Sí':v==='n'?'No':v}</button></td>`}).join('')}${ses?`<td>${g?lvB(g.l):'<span class="mini">–</span>'}</td>`:''}</tr>`}).join('')}</tbody></table></div>
  <div class="row"><button class="btn" id="evBack2">Listo</button><button class="btn sec" id="evDel">Eliminar sesión</button></div>`;
}
function hojaSes(){
  const e=D.evd.find(x=>x.id===evdId);if(!e)return;
  sheet(`<h3>Editar sesión</h3><div class="sub">Use el título y los criterios de su propio método. Los cambios valen para todas las secciones de esta sesión.</div>
  <label for="sEv">Tipo de evidencia</label><select class="f" id="sEv">${EVT.map(x=>`<option value="${x[0]}" ${x[0]===evTipo(e)?'selected':''}>${x[1]}</option>`).join('')}</select>
  <label for="sTit">Título de la sesión o evidencia</label><input class="f" id="sTit" value="${esc(e.tit)}">
  ${e.crit?`<label for="sCr">Criterios (uno por línea)</label><textarea id="sCr" style="min-height:140px">${esc(e.crit.map(k=>k.t).join('\n'))}</textarea><div class="mini">Si borra un criterio, se borran sus marcas.</div>`:''}
  <div class="row"><button class="btn" id="sOk">Guardar</button><button class="btn sec" data-close>Cancelar</button></div>`);
}
const CYC={cot:['','s','n'],esc:['','A','B','C','AD']};
function hojaComps(){
  const c=clase(),a=aula(c.aula),sel=evalComps(c);
  sheet(`<h3>Competencias que evalúa</h3><div class="sub">${esc(areaN(c))} · ${esc(aulaNom(a))}. Marque las que usted califica en esta clase, como en su registro.</div>
  <div class="ac col" id="cmpL">${compsOf(c).map(x=>`<label><input type="checkbox" value="${x}" ${sel.includes(x)?'checked':''}> ${esc(cN(x,a.niv))}${CUR.co[x]?'':' <span class="tag">propia</span>'}</label>`).join('')}</div>
  <h4>Transversales <span class="tag">opcionales</span></h4><div class="mini" style="margin-bottom:6px">El CNEB las desarrolla en todas las áreas, pero muchos colegios no las registran por área. Márquelas solo si usted las califica.</div>
  <div class="ac col" id="cmpT">${CUR.tr.map(x=>`<label><input type="checkbox" value="${x}" ${sel.includes(x)?'checked':''}> ${esc(cN(x,a.niv))}</label>`).join('')}</div>
  <label for="nCo">Agregar una competencia propia a ${esc(areaS(c))}</label><input class="f" id="nCo" placeholder="Nombre completo de la competencia">
  <div class="row"><button class="btn" id="cmpOk">Guardar</button><button class="btn sec" data-close>Cancelar</button></div>`);
}
function hojaCaps(){
  const c=clase(),a=aula(c.aula),co=compSel(c),sel=capsOf(c,co).map(x=>x.id);
  sheet(`<h3>Capacidades</h3><div class="sub">${esc(cN(co,a.niv))} · ${esc(aulaNom(a))} · ${esc(areaS(c))}</div>
  <div class="ac col" id="capL">${capsAll(co).map(k=>`<label><input type="checkbox" value="${k.id}" ${sel.includes(k.id)?'checked':''}> C${capIdx(co,k.id)}. ${esc(k.t)}${k.propia?` <span class="tag">propia</span> <button class="x" data-capd="${k.id}" style="min-height:32px">Quitar</button>`:''}</label>`).join('')}</div>
  <label for="nCap">Agregar una capacidad propia</label><input class="f" id="nCap" placeholder="Ej.: Usa la calculadora de forma pertinente" enterkeyhint="done">
  <div class="row"><button class="btn sec" id="addCap">Agregar</button><button class="btn" id="capOk">Guardar</button><button class="btn sec" data-close>Cancelar</button></div>
  <details style="margin-top:12px"><summary>Qué pide el MINEDU</summary><ul><li>La competencia se desarrolla combinando todas sus capacidades; no hay un número mínimo por sesión, pero en el periodo sus evidencias deben cubrir todas las capacidades de cada competencia que califica.</li><li>Use los desempeños de ${a.gr}.° grado del programa curricular para decidir qué observar.</li><li>Las capacidades propias valen para todas sus clases con esta competencia.</li></ul></details>`);
}
function hojaNewEvd(){
  const c=clase(),a=aula(c.aula),p=perI(a),co=compSel(c),cp=capsOf(c,co),U=unis(a).filter(u=>u.p===p&&(!u.diag||p===0));
  const uDef=(U.filter(u=>!u.diag).find(u=>D.evd.some(e=>e.un===u.n&&e.clases.includes(c.id)))||U.find(u=>!u.diag)||U[0]);
  const hecho=k=>D.evd.some(e=>e.clases.includes(c.id)&&e.p===p&&e.caps.includes(k.id)),cap0=cp.find(k=>!hecho(k))||cp[0];
  const hs=D.clases.filter(x=>{const y=aula(x.aula);return x.area===c.area&&y.col===a.col&&y.niv===a.niv&&y.gr===a.gr&&y.per===a.per}).sort((x,y)=>aula(x.aula).sec.localeCompare(aula(y.aula).sec));
  sheet(`<h3>Registrar sesión</h3><div class="sub">${esc(cS(co))} · ${esc(perL(a)[p])} · ${esc(areaS(c))}</div>
  <label for="eEv">Tipo de evidencia</label><select class="f" id="eEv">${EVT.map(x=>`<option value="${x[0]}">${x[1]}</option>`).join('')}</select>
  <label for="eTit">Título (a su manera)</label><input class="f" id="eTit" placeholder="Ej.: Sesión 3: Tejemos vinchas para el cabello">
  <div class="sel" style="margin:12px 0 0"><select id="eUn" aria-label="Unidad">${U.map(u=>`<option value="${u.n}" ${u===uDef?'selected':''}>${uName(u)}</option>`).join('')}</select><select id="eTipo" aria-label="Instrumento"><option value="cot">Lista de cotejo con criterios (Sí/No)</option><option value="esc">Nota directa AD, A, B, C</option></select></div>
  <div id="bCot"><label>Capacidad que evalúa</label><div class="ac col" id="eCap1">${cp.map(k=>`<label><input type="radio" name="cap1" value="${k.id}" ${k===cap0?'checked':''}> C${capIdx(co,k.id)}. ${esc(k.t)}${hecho(k)?' <span class="tag">ya tiene sesión</span>':''}</label>`).join('')}</div>
  <label for="eCr">Criterios de la sesión (uno por línea)</label><textarea id="eCr" style="min-height:120px" placeholder="Manipula correctamente las agujas y la lana.&#10;Aplica las puntadas básicas del tejido."></textarea></div>
  <div id="bEsc" hidden><label>Capacidades que califica</label><div class="ac col" id="eCap">${cp.map(k=>`<label><input type="checkbox" value="${k.id}" checked> C${capIdx(co,k.id)}. ${esc(k.t)}</label>`).join('')}</div></div>
  <label>Secciones donde la aplica</label><div class="ac" id="eSe">${hs.map(x=>`<label><input type="checkbox" value="${x.id}" ${x.id===c.id?'checked':''}> ${esc(aulaNom(aula(x.aula)))}</label>`).join('')}</div>
  <div class="row"><button class="btn" id="eOk2">Crear y marcar</button><button class="btn sec" data-close>Cancelar</button></div>`);
}

/* ---- Resumen del día ---- */
function renderRes(m){
  const l=incHoy().sort((a,b)=>b.ts-a.ts),A=asis(),al=alumnos(),nm=id=>{const s=al.find(x=>x.id===id);return s?s.ap+', '+s.nom:'(retirado)'};
  const ex=Object.entries(A).filter(([,v])=>v);
  const c=clase(),a=aula(c.aula),t=today();
  const evHoy=D.evd.filter(e=>e.clases.includes(c.id)&&ymd(new Date(e.ts))===t).length;
  m.innerHTML=`<h2>Resumen de hoy</h2><div class="hint">${esc(aulaNom(a))} · ${esc(areaN(c))} · ${esc(a.col)}. Revise y corrija antes de cerrar.</div>
  <div class="kpis"><div class="kpi a"><b>${l.length}</b><span>observaciones</span></div><div class="kpi"><b>${ex.length}</b><span>faltas y tardanzas</span></div><div class="kpi"><b>${evHoy}</b><span>evidencias</span></div></div>
  <h2 style="font-size:18px">Observaciones</h2>
  ${l.map(x=>`<div class="it"><span class="t">${esc(x.hora)}</span><div class="c"><b>${esc(nm(x.al))}</b>${esc(x.txt)}<span class="tag">${esc(x.via)}</span>${x.ms?`<span class="tag">${(x.ms/1000).toFixed(1).replace('.',',')} s</span>`:''}${x.nota?`<small style="display:block">${esc(x.nota)}</small>`:''}</div><button class="x" data-ed="${x.id}">Corregir</button></div>`).join('')||'<div class="empty">Sin observaciones en esta clase.</div>'}
  <h2 style="font-size:18px;margin-top:18px">Asistencia</h2>
  ${ex.map(([id,v])=>`<div class="it"><span class="t">${v==='F'?'Falta':'Tarde'}</span><div class="c"><b>${esc(nm(id))}</b></div></div>`).join('')||'<div class="empty">Todos presentes.</div>'}
  <div class="row"><button class="btn acc" id="cerrar">Cerrar clase</button></div>`;
}

/* ---- Registro auxiliar ---- */
const regSel=(c,a)=>`<div class="sel"><select id="regV" aria-label="Vista"><option value="niv" ${regV==='niv'?'selected':''}>Logro por competencia</option><option value="rae" ${regV==='rae'?'selected':''}>Capacidades y logro (R.A.E.)</option><option value="est" ${regV==='est'?'selected':''}>Estadística: cuadro de nivel de logro</option><option value="rep" ${regV==='rep'?'selected':''}>Reporte final (formato R.A.E.)</option><option value="diag" ${regV==='diag'?'selected':''}>Diagnóstico (línea base, Unidad 0)</option></select></div>
  <div class="sel"><select id="regC" aria-label="Clase">${D.clases.map(x=>{const y=aula(x.aula);return`<option value="${x.id}" ${x.id===c.id?'selected':''}>${esc(aulaNom(y))} · ${esc(areaS(x))} · ${esc(y.col)}</option>`}).join('')}</select>${perSelect(a,'perR')}</div>`;
function renderReg(m){
  const c=D.clases.find(x=>x.id===regCl)||clase(),a=aula(c.aula),p=perI(a),al=a.al,cols=evalComps(c);
  if(regV==='rae'){renderRAE(m,c);return}
  if(regV==='est'){renderEst(m,c);return}
  if(regV==='diag'){renderDiag(m,c);return}
  if(regV==='rep'){renderRep(m,c);return}
  const obsN=id=>D.inc.filter(x=>x.al===id&&x.clase===c.id&&x.per===p).length;
  const falt=id=>Object.entries(D.asis).filter(([k,v])=>k.startsWith(asisId(c)+'|')&&v[id]==='F').length;
  let pend=0;
  const cell=(co,s)=>{const g=logro(c,p,co,s.id);if(!g)return'<td><span class="mini">–</span></td>';const f=faltaCD(c,p,co,s.id);if(f)pend++;return`<td>${lvB(g.l)}${f?'<span class="cdm" title="Falta conclusión">!</span>':''}</td>`};
  const rows=al.map(s=>`<tr><td><button class="nm" data-ficha="${s.id}" data-aula="${a.id}">${esc(s.ap.split(' ')[0])} ${esc(s.nom.split(' ')[0])}</button></td>${cols.map(co=>cell(co,s)).join('')}<td class="ar">${lvB(logroArea(c,p,s.id))}</td><td>${obsN(s.id)||''}</td><td>${falt(s.id)||''}</td></tr>`).join('');
  m.innerHTML=`<h2>Registro auxiliar</h2>${regSel(c,a)}
  <div class="hint">${esc(ctxLine(c))}. Logro de cada competencia, calculado de sus capacidades, y logro del área. Toque un nombre para ver su ficha.</div>
  <div class="scroll"><table><thead><tr><th>Alumno</th>${cols.map(co=>`<th title="${esc(cN(co,a.niv))}">${esc(cS(co))}</th>`).join('')}<th class="ar">Área</th><th>Obs.</th><th>Faltas</th></tr></thead><tbody>${rows}</tbody></table></div>
  ${pend?`<div class="warn">${pend} logros sin la conclusión descriptiva obligatoria (marcados con !).</div>`:''}
  <h4>Escala de calificación</h4>
  ${LV.map(x=>`<div class="it"><span class="lv ${x}">${x}</span><div class="c"><b>${ESC[x][0]}</b><small>${ESC[x][1]}</small></div></div>`).join('')}
  <p class="sample">Evidencias y observaciones de ejemplo.</p>`;
}
function renderRAE(m,c){
  const a=aula(c.aula),p=perI(a),cols=evalComps(c).map(co=>({co,cp:capsOf(c,co)}));
  const rows=a.al.map((s,i)=>`<tr><td><button class="nm" data-ficha="${s.id}" data-aula="${a.id}">${i+1}. ${esc(s.ap.split(' ')[0])} ${esc(s.nom.split(' ')[0])}</button></td>${cols.map(({co,cp})=>cp.map(k=>{const r=capLevel(c,p,co,k.id,s.id);return`<td>${r?lvB(r.l,' sm'):'<span class="mini">–</span>'}</td>`}).join('')+(()=>{const g=logro(c,p,co,s.id);return`<td class="lg">${g?lvB(g.l):'<span class="mini">–</span>'}</td>`})()).join('')}<td class="ar">${lvB(logroArea(c,p,s.id))}</td></tr>`).join('');
  m.innerHTML=`<h2>Registro auxiliar</h2>${regSel(c,a)}
  <div class="hint">Como su R.A.E.: cada competencia con sus capacidades (C1, C2…) y el logro de la competencia; al final, el logro de las competencias del área. Todo se calcula de las evidencias.</div>
  <div class="scroll"><table class="rae"><thead><tr><th rowspan="2">Alumno</th>${cols.map(({co,cp})=>`<th colspan="${cp.length+1}" class="cg" title="${esc(cN(co,a.niv))}">${esc(cS(co))}</th>`).join('')}<th rowspan="2" class="ar">Logro del área</th></tr><tr>${cols.map(({co,cp})=>cp.map(k=>`<th title="${esc(k.t)}">C${capIdx(co,k.id)}</th>`).join('')+'<th class="lg">Logro</th>').join('')}</tr></thead><tbody>${rows}</tbody></table></div>
  <div class="row"><button class="btn" id="cpRAE">Copiar para Excel</button></div>
  <p class="mini">Copia la tabla con nombres completos, capacidades, logro de cada competencia, logro del área y conclusiones descriptivas.</p>`;
}
/* ---- Diagnóstico: Unidad 0. Es línea base, no suma al logro ni va al SIAGIE ---- */
const diagEvds=(c,co)=>D.evd.filter(e=>e.clases.includes(c.id)&&e.comp===co&&e.diag);
function diagCap(c,co,kid,sid){let s=0,n=0;diagEvds(c,co).forEach(e=>{if(e.crit){if(e.caps[0]!==kid)return;const g=sesNota(e,sid);if(g){s+=VAL[g.l];n++}return}const st=npOf(e,sid);if(st==='ju')return;const v=st==='np'?'C':(e.m[sid]||{})[kid];if(v){s+=VAL[v];n++}});pdOf(c).forEach(x=>{const l=pdCap(x,kid,sid);if(l){s+=VAL[l];n++}});return n?toL(s/n):null}
const diagComp=(c,co,sid)=>agg(capsOf(c,co).map(k=>diagCap(c,co,k.id,sid)).filter(Boolean).map(l=>VAL[l]));
const esRef=c=>['mat','com'].includes(c.area);
function diagData(c){const a=aula(c.aula),cols=evalComps(c);
  const R=a.al.map(s=>{const L=cols.map(co=>diagComp(c,co,s.id));const g=agg(L.filter(Boolean).map(l=>VAL[l])),pc=pdPctC(c,s.id),ref=esRef(c)&&(pdOf(c).length?pc!=null&&pc<PREV:(g==="B"||g==="C"));return{s,L,g,pc,ref}});
  const cons=cols.map((co,j)=>{const f={AD:0,A:0,B:0,C:0};let n=0;R.forEach(r=>{if(r.L[j]){f[r.L[j]]++;n++}});return{co,f,n}});
  return{a,cols,R,cons,nEv:D.evd.filter(e=>e.clases.includes(c.id)&&e.diag).length+pdOf(c).length}}
function renderDiag(m,c){
  const d=diagData(c),{a,cols,R,cons}=d,n=d.nEv,nRef=R.filter(r=>r.ref).length,pc=(x,y)=>y?Math.round(x*100/y):0;
  m.innerHTML=`<h2>Registro auxiliar</h2>${regSel(c,a)}
  <div class="hint">Evaluación diagnóstica de inicio de año (Unidad 0). Es obligatoria como recojo de información, pero <b>no lleva nota en el SIAGIE</b>: no se promedia ni va a la libreta. Sirve de línea base para su planificación anual y sus unidades.</div>
  ${n?'':`<div class="warn">Aún no hay evidencias en la Unidad 0 de ${esc(areaN(c))}. Regístrelas en Evaluar, eligiendo el primer periodo y la Unidad 0.</div>`}
  <div class="scroll"><table><thead><tr><th>Alumno</th>${cols.map(co=>`<th title="${esc(cN(co,a.niv))}">${esc(cS(co))}</th>`).join('')}<th class="ar">Área</th>${pdOf(c).length?'<th>% prueba</th>':''}${esRef(c)?'<th>Refuerzo</th>':''}</tr></thead><tbody>${R.map(r=>`<tr><td><button class="nm" data-ficha="${r.s.id}" data-aula="${a.id}">${esc(r.s.ap.split(' ')[0])} ${esc(r.s.nom.split(' ')[0])}</button></td>${r.L.map(l=>`<td>${l?lvB(l):'<span class="mini">–</span>'}</td>`).join('')}<td class="ar">${lvB(r.g)}</td>${pdOf(c).length?`<td>${r.pc!=null?Math.round(r.pc*100)+' %':'<span class="mini">–</span>'}</td>`:''}${esRef(c)?`<td>${r.ref?'<b class="refz">Sí</b>':''}</td>`:''}</tr>`).join('')}</tbody></table></div>
  ${esRef(c)?`<div class="it"><span class="t">Refuerzo escolar</span><div class="c"><b>${nRef} de ${a.al.length} estudiantes sugeridos</b><small>${pdOf(c).length?'Criterio del MINEDU: «previo al grado» es quien responde correcta o adecuadamente menos del 60 % del total de preguntas de la prueba (Parcial y Sin respuesta no cuentan como acierto).':'Sin prueba registrada, se sugiere a quien obtiene B o C como resultado diagnóstico del área.'} Usted confirma la lista antes de reportarla a la dirección o UGEL.</small></div></div>`:''}
  ${pdReport(c)}
  ${gestHTML(c)}
  <h4>Consolidado por competencia</h4>
  <div class="scroll"><table class="est2"><thead><tr><th>Competencia</th><th>Evaluados</th>${LV.map(l=>`<th>${l}</th>`).join('')}</tr></thead><tbody>${cons.map(x=>`<tr><td title="${esc(cN(x.co,a.niv))}">${esc(cS(x.co))}</td><td>${x.n}</td>${LV.map(l=>`<td>${x.f[l]} (${pc(x.f[l],x.n)} %)</td>`).join('')}</tr>`).join('')}</tbody></table></div>
  <div class="row"><button class="btn" id="cpDiag">Copiar para Excel</button></div>
  <details style="margin-top:12px"><summary>Qué puede usar como diagnóstico</summary><ul><li>No tiene que ser un examen escrito.</li><li>Logros del año anterior (actas del SIAGIE o carpeta de recuperación): regístrelos como escala AD–C.</li><li>Situaciones significativas, producciones o listas de cotejo con sus propios criterios.</li><li>Entrevistas con las familias (clave en 1.° de primaria): anótelas como Observaciones.</li><li>Kits de evaluación diagnóstica del MINEDU: son opcionales y puede adaptarlos.</li></ul></details>`;
  const pr=$('#perR');if(pr)pr.hidden=true;
}
function diagTSV(c){const d=diagData(c),{a,cols,R,cons}=d;const rows=[['Evaluación diagnóstica (línea base, no va al SIAGIE)'],['I.E.',a.col],['Grado y sección',aulaNom(a)],['Área',areaN(c)],[],['N.°','Apellidos y nombres',...cols.map(co=>cN(co,a.niv)),'Resultado del área',...(esRef(c)?['Refuerzo escolar']:[])]];
  R.forEach((r,i)=>rows.push([i+1,r.s.ap+', '+r.s.nom,...r.L.map(l=>l||''),r.g||'',...(esRef(c)?[r.ref?'Sí':'']:[])]));
  rows.push([],['Consolidado','Evaluados',...LV]);cons.forEach(x=>rows.push([cN(x.co,a.niv),x.n,...LV.map(l=>x.f[l])]));
  if(esRef(c)){const g=gestRow(c);rows.push([],['Código modular I.E.','Grado','Sección','N.° evaluados en '+areaN(c),'N.° previo al grado'],[a.cm||'',a.gr+'.°',a.sec,g.ev,g.prev])}
  return rows.map(r=>r.join('\t')).join('\n')}
/* ---- Estadística (como la hoja NLOGRO de la plantilla) ---- */
let estAmb='area';
function estData(c){
  const a=aula(c.aula),p=perI(a),amb=estAmb==='area'||!evalComps(c).includes(estAmb)?'area':estAmb;
  const L=a.al.map(s=>amb==='area'?logroArea(c,p,s.id):(logro(c,p,amb,s.id)||{}).l).filter(Boolean);
  const f={AD:0,A:0,B:0,C:0};L.forEach(l=>f[l]++);const ev=L.length,mat=a.al.length,pc=(n,d)=>d?Math.round(n*100/d):0;
  const nums=L.map(l=>VAL[l]);
  return{a,p,amb,mat,ev,nev:mat-ev,apr:ev-f.C,des:f.C,f,pc,prom:ev?nums.reduce((x,y)=>x+y,0)/ev:null,may:ev?Math.max(...nums):null,men:ev?Math.min(...nums):null};
}
function renderEst(m,c){
  const d=estData(c),{a,p,f,pc,ev}=d,ORD=['C','B','A','AD'],n2=v=>String(v).padStart(2,'0'),fx=v=>v==null?'–':v.toFixed(2).replace('.',',')+' ('+toL(v)+')';
  m.innerHTML=`<h2>Registro auxiliar</h2>${regSel(c,a)}
  <div class="sel"><select id="estAmb" aria-label="Qué medir"><option value="area" ${d.amb==='area'?'selected':''}>Logro del área</option>${evalComps(c).map(co=>`<option value="${co}" ${d.amb===co?'selected':''}>Competencia: ${esc(cS(co))}</option>`).join('')}</select></div>
  <div class="est"><div class="esth"><b>Cuadro de nivel de logro · Educación Básica Regular ${new Date().getFullYear()}</b><span>${esc(perL(a)[p])} · ${esc(a.col)} · ${esc(CUR.niv[a.niv].n)} · ${a.gr}.° ${esc(a.sec)} · ${esc(areaN(c))}${d.amb!=='area'?' · '+esc(cN(d.amb,a.niv)):''}</span></div>
  <div class="bars" role="img" aria-label="Porcentaje de estudiantes por nivel de logro">${ORD.map(l=>`<div class="bc"><span class="bv">${pc(f[l],ev)} %</span><div class="bt"><i class="${l}" style="height:${pc(f[l],ev)}%"></i></div><b>${l}</b><small>${ESC[l][0]}</small></div>`).join('')}</div></div>
  <div class="tw">
  <table class="est2"><tbody><tr><td>Matriculados</td><td>${n2(d.mat)}</td><td>100 %</td></tr><tr><td>Evaluados</td><td>${n2(ev)}</td><td>${pc(ev,d.mat)} %</td></tr><tr><td>No evaluados</td><td>${n2(d.nev)}</td><td>${pc(d.nev,d.mat)} %</td></tr><tr><td>Aprobados (AD, A, B)</td><td>${n2(d.apr)}</td><td>${pc(d.apr,ev)} %</td></tr><tr><td>Desaprobados (C)</td><td>${n2(d.des)}</td><td>${pc(d.des,ev)} %</td></tr></tbody></table>
  <table class="est2"><thead><tr><th>Nivel de logro</th><th>f</th><th>%</th></tr></thead><tbody>${['AD','A','B','C'].map(l=>`<tr><td>${lvB(l)}</td><td>${f[l]}</td><td>${pc(f[l],ev)} %</td></tr>`).join('')}</tbody></table>
  <table class="est2"><tbody><tr><td>Promedio mayor</td><td>${fx(d.may)}</td></tr><tr><td>Promedio de la sección</td><td>${fx(d.prom)}</td></tr><tr><td>Promedio menor</td><td>${fx(d.men)}</td></tr></tbody></table></div>
  <p class="mini">Los porcentajes de aprobados, desaprobados y nivel de logro se calculan sobre los estudiantes evaluados. Promedios en la escala AD 4, A 3, B 2, C 1.</p>
  <div class="row"><button class="btn" id="cpEst">Copiar para Excel</button></div>`;
}
function estTSV(c){const d=estData(c),{a,p,f,pc,ev}=d;return[['Cuadro de nivel de logro'],['Periodo',perL(a)[p]],['I.E.',a.col],['Grado y sección',aulaNom(a)],['Área',areaN(c)],['Medida',d.amb==='area'?'Logro del área':cN(d.amb,a.niv)],[],['Matriculados',d.mat,'100%'],['Evaluados',ev,pc(ev,d.mat)+'%'],['No evaluados',d.nev,pc(d.nev,d.mat)+'%'],['Aprobados',d.apr,pc(d.apr,ev)+'%'],['Desaprobados',d.des,pc(d.des,ev)+'%'],[],['Nivel de logro','f','%'],...['AD','A','B','C'].map(l=>[l,f[l],pc(f[l],ev)+'%'])].map(r=>r.join('\t')).join('\n')}
function raeTSV(c){
  const a=aula(c.aula),p=perI(a),cols=evalComps(c).map(co=>({co,cp:capsOf(c,co)})),cl=v=>String(v??'').replace(/[\t\n]/g,' ');
  const L=[['Registro Auxiliar de Evaluación por Competencias'],['I.E.',a.col],['Nivel',CUR.niv[a.niv].n],['Grado y sección',aulaNom(a)],['Área',areaN(c)],['Periodo',perL(a)[p]],[]];
  L.push(['N.°','Apellidos y nombres',...cols.flatMap(({co,cp})=>[...cp.map(k=>cN(co,a.niv)+' · C'+capIdx(co,k.id)+'. '+k.t),cN(co,a.niv)+' · Logro de la competencia',cN(co,a.niv)+' · Conclusión descriptiva']),'Logro de las competencias del área']);
  a.al.forEach((s,i)=>L.push([i+1,s.ap+', '+s.nom,...cols.flatMap(({co,cp})=>{const g=logro(c,p,co,s.id);return[...cp.map(k=>{const r=capLevel(c,p,co,k.id,s.id);return r?r.l:''}),g?g.l:'',D.cd[evK(c.id,p,co,s.id)]||'']}),logroArea(c,p,s.id)||'']));
  return L.map(r=>r.map(cl).join('\t')).join('\n');
}
function ficha(sid,aid){
  const a=aula(aid),s=a.al.find(x=>x.id===sid);if(!s)return;
  const cls=D.clases.filter(c=>c.aula===aid),R=perR(a);
  const obs=D.inc.filter(x=>x.al===sid&&cls.some(c=>c.id===x.clase)).sort((x,y)=>y.ts-x.ts);
  let F=0,T=0;Object.entries(D.asis).forEach(([k,v])=>{if(cls.some(c=>k.startsWith(c.id+'|'))||k.startsWith(aid+'|')){if(v[sid]==='F')F++;if(v[sid]==='T')T++}});
  const bloque=c=>{const cs=evalComps(c);if(!cs.length)return'';
    return`<h4>${esc(areaN(c))}</h4><div class="scroll"><table><thead><tr><th>Competencia</th>${R.map(r=>`<th>${r}</th>`).join('')}</tr></thead><tbody>${cs.map(co=>`<tr><td>${esc(cS(co))}</td>${R.map((r,p)=>{const g=logro(c,p,co,sid);return`<td>${g?lvB(g.l):'<span class="mini">–</span>'}</td>`}).join('')}</tr>`).join('')}<tr class="ar"><td><b>Logro del área</b></td>${R.map((r,p)=>`<td>${lvB(logroArea(c,p,sid))}</td>`).join('')}</tr></tbody></table></div>
    ${cs.map(co=>R.map((r,p)=>{const t=D.cd[evK(c.id,p,co,sid)];return t?`<div class="mini" style="margin-top:4px"><b>${esc(cS(co))}, ${r}:</b> ${esc(t)}</div>`:''}).join('')).join('')}`};
  sheet(`<h3>${esc(s.ap)}, ${esc(s.nom)}</h3><div class="sub">${esc(aulaNom(a))} · ${esc(CUR.niv[a.niv].n)} · ${esc(a.col)}</div>
  <div class="kpis"><div class="kpi a"><b>${obs.length}</b><span>observaciones</span></div><div class="kpi"><b>${F}</b><span>faltas</span></div><div class="kpi"><b>${T}</b><span>tardanzas</span></div></div>
  ${cls.map(bloque).join('')}
  <h4>Observaciones</h4>
  ${obs.map(x=>{const c=D.clases.find(y=>y.id===x.clase);return`<div class="it"><span class="t">${fdate(x.fecha).slice(0,5)}</span><div class="c"><b>${esc(x.txt)}</b><small>${esc(c?areaS(c):'')} · ${esc(x.hora)}${x.nota?' · '+esc(x.nota):''}</small></div></div>`}).join('')||'<div class="empty">Sin observaciones.</div>'}
  <p class="mini">En la app final esta ficha se imprime o se exporta a PDF para la reunión con los padres.</p>
  <div class="row"><button class="btn sec" data-close>Cerrar</button></div>`);
}

/* ---- Ajustes ---- */
function renderAj(m){
  const xa=Object.entries(D.xar);
  m.innerHTML=`<h2>Mis aulas</h2><div class="hint">Cada aula es su propia nómina, en el nivel y grado reales. Cada área que usted dicta en ella es una clase. Toque un aula para cambiar sus unidades.</div>
  <div class="impc"><b>Subir alumnos</b><span>Desde la nómina en Excel o una foto de la lista. Se ubican solos en su grado y sección.</span><button class="btn" id="impBtn">Subir desde Excel o foto</button></div>
  ${D.aulas.map(a=>`<button class="opt" data-aul="${a.id}"><b>${esc(aulaNom(a))}</b> · ${esc(CUR.niv[a.niv].n)}<small>${esc(a.col)} · ${a.al.length} alumnos · ${a.per==='tri'?'trimestres':'bimestres'} · ${unis(a).length-1} unidades + Unidad 0</small><small>${D.clases.filter(c=>c.aula===a.id).map(c=>esc(areaN(c))).join(', ')}</small></button>`).join('')}
  <details class="comp"><summary><b>Crear un aula a mano</b></summary>
  <label for="nCol">Colegio</label><input class="f" id="nCol" list="cols" placeholder="I.E. San Martín"><datalist id="cols">${[...new Set(D.aulas.map(a=>a.col))].map(c=>`<option value="${esc(c)}">`).join('')}</datalist>
  <div class="sel" style="margin:12px 0 0"><select id="nNiv" aria-label="Nivel"><option value="sec">Secundaria</option><option value="prim">Primaria</option></select><select id="nGr" aria-label="Grado"></select></div>
  <div class="sel" style="margin:8px 0 0"><input class="f" id="nSec" placeholder="Sección: A" style="flex:1 1 100px" aria-label="Sección"><select id="nPer" aria-label="Periodos del colegio"><option value="bim">Bimestres</option><option value="tri">Trimestres</option></select><select id="nUni" aria-label="Unidades por periodo"><option value="1">1 unidad por periodo</option><option value="2" selected>2 unidades por periodo</option><option value="3">3 unidades por periodo</option></select></div>
  <label>Áreas que usted dicta en esta aula</label><div class="mini" id="nArH" style="margin-bottom:6px"></div><div class="ac" id="nAr"></div>
  <label for="nLst">Alumnos</label><textarea id="nLst" style="min-height:120px" placeholder="Apaza Ccori, Luis&#10;Cáceres Huamán, Valeria"></textarea>
  <div class="mini">Pegue desde Excel o escriba un alumno por línea: «Apellidos, Nombres».</div>
  <div class="row"><button class="btn" id="addAula">Crear aula</button></div>
  </details>

  <h2 style="margin-top:24px">Cursos propios del colegio</h2><div class="hint">Si su colegio tiene un curso que no está en el CNEB, agréguelo aquí con sus competencias. Las capacidades se agregan desde Evaluar.</div>
  ${xa.map(([k,x])=>`<div class="cr"><b>${esc(x.n)}</b> <span class="tag">${x.niv.map(n=>CUR.niv[n].n).join(' y ')}</span><div class="mini">${x.c.map(co=>esc(CO(co)[1])).join(' · ')||'Sin competencias'}</div><div class="ft"><span></span><button data-xard="${k}">Quitar</button></div></div>`).join('')}
  <label for="xN">Nombre del curso</label><input class="f" id="xN" placeholder="Ej.: Taller de oratoria">
  <div class="sel" style="margin:8px 0 0"><select id="xNiv" aria-label="Nivel del curso"><option value="sec">Secundaria</option><option value="prim">Primaria</option><option value="ambos">Primaria y secundaria</option></select></div>
  <label for="xC">Competencias (una por línea)</label><textarea id="xC" placeholder="Ej.: Se expresa en público con seguridad"></textarea>
  <div class="row"><button class="btn" id="addX">Agregar curso</button></div>

  <h2 style="margin-top:24px">Cálculo del logro</h2><div class="hint">Las capacidades salen de sus evidencias; el logro de la competencia, de sus capacidades; el del área, de sus competencias. Usted siempre puede ajustar el resultado.</div>
  <div class="sel"><select id="cfgCalc" aria-label="Método de cálculo"><option value="prom" ${D.cfg.calc!=='moda'?'selected':''}>Promedio redondeado, como la plantilla R.A.E.: AD 4, A 3, B 2, C 1</option><option value="moda" ${D.cfg.calc==='moda'?'selected':''}>Nivel más frecuente (moda)</option></select></div>
  <label for="cfgTmax">Tardanza que se considera falta</label><select class="f" id="cfgTmax">${[[0,'No aplicar: siempre queda como tardanza'],[15,'Más de 15 min = falta'],[20,'Más de 20 min = falta'],[30,'Más de 30 min = falta'],[45,'Más de 45 min = falta'],[60,'Más de 60 min = falta']].map(([v,t])=>`<option value="${v}" ${+D.cfg.tmax===v?'selected':''}>${t}</option>`).join('')}</select><div class="mini">Al marcar tardanza se toma la hora de llegada; si pasa este límite, queda como falta con el motivo escrito.</div>
  <label for="cfgCot">Nota de una sesión con lista de cotejo</label><select class="f" id="cfgCot"><option value="1,0.75,0.5" ${D.cfg.cot.join()==='1,0.75,0.5'?'selected':''}>Todos Sí = AD; 75 % = A; 50 % = B; menos = C</option><option value="1,0.6,0.4" ${D.cfg.cot.join()==='1,0.6,0.4'?'selected':''}>Todos Sí = AD; 60 % = A; 40 % = B; menos = C</option><option value="1.01,0.75,0.5" ${D.cfg.cot.join()==='1.01,0.75,0.5'?'selected':''}>Sin AD automático; 75 % = A; 50 % = B; menos = C</option></select>

  <h2 style="margin-top:24px">Catálogo de observaciones</h2><div class="hint">Sus observaciones de conducta y participación, válidas en todas sus áreas. Las palabras clave sirven para la voz y el texto.</div>
  <div class="cat">${catOrd().map(c=>`<div class="cr"><input data-ct="${c.id}" value="${esc(c.t)}" aria-label="Nombre"><input class="k" data-ck="${c.id}" value="${esc(c.k)}" aria-label="Palabras clave"><div class="ft"><span>${c.pos?'Positiva · ':''}Usada ${D.uso[c.id]||0} veces</span><button data-cd="${c.id}">Quitar</button></div></div>`).join('')}</div>
  <label for="nInc">Nueva observación</label><input class="f" id="nInc" placeholder="Ej.: Come en clase">
  <label for="nKey">Palabras clave</label><input class="f" id="nKey" placeholder="come, comiendo, comida">
  <div class="ac" style="margin-top:8px"><label><input type="checkbox" id="nPos"> Es positiva</label></div>
  <div class="row"><button class="btn" id="addInc">Agregar</button></div>

  <h2 style="margin-top:24px">Currículo Nacional</h2><div class="hint">Áreas, competencias y capacidades del CNEB. Primaria tiene 28 competencias de área; secundaria, 29; más 2 transversales.</div>
  ${Object.entries(CUR.niv).map(([k,n])=>`<details><summary>${n.n}: ${n.ci.flatMap(c=>c[1]).map(g=>g+'.°').join(', ')}</summary>${n.ar.map(x=>{const r=CUR.ar[x];return`<h4>${esc(r.n)}${r.nota?` <span class="tag">${esc(r.nota)}</span>`:''}</h4><ul>${r.c.map(co=>`<li><b>${esc(cN(co,k))}</b><br><span class="mini">${(CAP[co]||[]).map(esc).join(' · ')}</span></li>`).join('')}</ul>`}).join('')}<h4>Transversales <span class="tag">opcionales en la app</span></h4><ul>${CUR.tr.map(co=>`<li><b>${esc(cN(co,k))}</b><br><span class="mini">${CAP[co].map(esc).join(' · ')}</span></li>`).join('')}</ul></details>`).join('')}
  <div class="row"><button class="btn sec" id="reset">Volver a los datos de ejemplo</button></div>`;
  fillNiv();
}
function fillNiv(){
  const n=($('#nNiv')||{}).value;if(!n)return;const N=CUR.niv[n];
  $('#nGr').innerHTML=N.ci.flatMap(c=>c[1].map(g=>`<option value="${g}">${g}.° grado</option>`)).join('');
  $('#nAr').innerHTML=nivAreas(n).map(x=>`<label><input type="checkbox" value="${x}" ${(n==='prim'?!['c2l','ef','ing'].includes(x):x==='mat')?'checked':''}> ${esc(AR(x).s||AR(x).n)}</label>`).join('');
  $('#nArH').textContent=n==='prim'?'En primaria el docente de aula dicta casi todas las áreas: ya están marcadas. Educación Física e Inglés quedan sin marcar porque suelen tener especialista; márquelas si usted las dicta.':'En secundaria lo normal es dictar su área en varias secciones. Si completa horas con otras áreas (por ejemplo CCSS y DPCC), márquelas también. Para subcursos de colegio privado (Química, Física…), agréguelos como cursos propios.';
}
function hojaAula(aid){
  const a=aula(aid),u=a.uni||uniDef(a);
  sheet(`<h3>${esc(aulaNom(a))} · unidades</h3><div class="sub">${esc(a.col)}. Lo habitual son 2 unidades por periodo (8 al año) más la Unidad 0 de diagnóstico; cada colegio puede planificar distinto.</div>
  ${perL(a).map((p,i)=>`<label for="un${i}">${p}</label><select class="f" id="un${i}">${[1,2,3,4].map(n=>`<option ${n===u[i]?'selected':''}>${n}</option>`).join('')}</select>`).join('')}
  <div class="row"><button class="btn" id="unOk" data-aid="${a.id}">Guardar</button><button class="btn sec" data-close>Cancelar</button></div>`);
}
