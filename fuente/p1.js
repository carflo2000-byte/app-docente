<script>
{
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
const pad=n=>String(n).padStart(2,'0');
const ymd=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const hm=d=>pad(d.getHours())+':'+pad(d.getMinutes());
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const fdate=s=>{const[y,m,d]=s.split('-');return d+'/'+m+'/'+y};
const KEY='cuaderno_docente_v1';

/* ---- Currículo Nacional (CNEB) ---- */
const CUR={
  niv:{
    prim:{n:'Primaria',ci:[['III',[1,2]],['IV',[3,4]],['V',[5,6]]],ar:['mat','com','ps','cyt','ef','ayc','rel','ing','c2l']},
    sec:{n:'Secundaria',ci:[['VI',[1,2]],['VII',[3,4,5]]],ar:['mat','com','dpcc','ccss','cyt','ept','ef','ayc','rel','ing','c2l']}
  },
  ar:{
    mat:{n:'Matemática',c:['cant','reg','datos','forma']},
    com:{n:'Comunicación',c:['oral','lee','esc']},
    ps:{n:'Personal Social',c:['iden','conv','amb','hist','eco']},
    dpcc:{n:'Desarrollo Personal, Ciudadanía y Cívica',s:'DPCC',c:['iden','conv']},
    ccss:{n:'Ciencias Sociales',c:['hist','amb','eco']},
    cyt:{n:'Ciencia y Tecnología',c:['ind','expl','dis']},
    ept:{n:'Educación para el Trabajo',s:'EPT',c:['empr']},
    ef:{n:'Educación Física',c:['mot','salud','socio']},
    ayc:{n:'Arte y Cultura',c:['aprec','crea']},
    rel:{n:'Educación Religiosa',c:['rel1','rel2']},
    ing:{n:'Inglés como lengua extranjera',s:'Inglés',c:['ioral','ilee','iesc']},
    c2l:{n:'Castellano como segunda lengua',s:'Castellano L2',c:['coral','clee','cesc'],nota:'Solo en instituciones EIB'}
  },
  /* [corto, nombre oficial, variante en el programa de Primaria] */
  co:{
    cant:['Cantidad','Resuelve problemas de cantidad'],
    reg:['Regularidad','Resuelve problemas de regularidad, equivalencia y cambio'],
    forma:['Forma','Resuelve problemas de forma, movimiento y localización','Resuelve problemas de movimiento, forma y localización'],
    datos:['Datos','Resuelve problemas de gestión de datos e incertidumbre'],
    oral:['Oral','Se comunica oralmente en su lengua materna'],
    lee:['Lee','Lee diversos tipos de textos escritos en su lengua materna'],
    esc:['Escribe','Escribe diversos tipos de textos en su lengua materna'],
    coral:['Oral','Se comunica oralmente en castellano como segunda lengua'],
    clee:['Lee','Lee diversos tipos de textos escritos en castellano como segunda lengua'],
    cesc:['Escribe','Escribe diversos tipos de textos en castellano como segunda lengua'],
    ioral:['Oral','Se comunica oralmente en inglés como lengua extranjera'],
    ilee:['Lee','Lee diversos tipos de textos escritos en inglés como lengua extranjera'],
    iesc:['Escribe','Escribe diversos tipos de textos en inglés como lengua extranjera'],
    iden:['Identidad','Construye su identidad'],
    conv:['Convivencia','Convive y participa democráticamente en la búsqueda del bien común'],
    hist:['Historia','Construye interpretaciones históricas'],
    amb:['Ambiente','Gestiona responsablemente el espacio y el ambiente'],
    eco:['Economía','Gestiona responsablemente los recursos económicos'],
    ind:['Indaga','Indaga mediante métodos científicos para construir sus conocimientos'],
    expl:['Explica','Explica el mundo físico basándose en conocimientos sobre los seres vivos, materia y energía, biodiversidad, Tierra y universo','Explica el mundo natural y artificial basándose en conocimientos sobre los seres vivos, materia y energía, biodiversidad, Tierra y universo'],
    dis:['Diseña','Diseña y construye soluciones tecnológicas para resolver problemas de su entorno'],
    empr:['Emprendimiento','Gestiona proyectos de emprendimiento económico o social'],
    mot:['Motricidad','Se desenvuelve de manera autónoma a través de su motricidad'],
    salud:['Vida saludable','Asume una vida saludable'],
    socio:['Sociomotriz','Interactúa a través de sus habilidades sociomotrices'],
    aprec:['Aprecia','Aprecia de manera crítica manifestaciones artístico-culturales'],
    crea:['Crea','Crea proyectos desde los lenguajes artísticos'],
    rel1:['Identidad religiosa','Construye su identidad como persona humana, amada por Dios, digna, libre y trascendente, comprendiendo la doctrina de su propia religión, abierto al diálogo con las que le son cercanas'],
    rel2:['Encuentro con Dios','Asume la experiencia del encuentro personal y comunitario con Dios en su proyecto de vida en coherencia con su creencia religiosa'],
    tic:['TIC','Se desenvuelve en entornos virtuales generados por las TIC'],
    auto:['Autónomo','Gestiona su aprendizaje de manera autónoma']
  },
  tr:['tic','auto']
};
const ESC={AD:['Logro destacado','Evidencia un nivel superior a lo esperado respecto a la competencia.'],A:['Logro esperado','Evidencia el nivel esperado respecto a la competencia.'],B:['En proceso','Está próximo o cerca al nivel esperado; requiere acompañamiento.'],C:['En inicio','Muestra un progreso mínimo y necesita mayor tiempo de acompañamiento.']};
const LV=['AD','A','B','C'];
const VAL={AD:4,A:3,B:2,C:1,s:3,n:1};
const toL=v=>v>=3.5?'AD':v>=2.5?'A':v>=1.5?'B':'C';
/* capacidades oficiales del CNEB por competencia */
const CAP={
  cant:['Traduce cantidades a expresiones numéricas','Comunica su comprensión sobre los números y las operaciones','Usa estrategias y procedimientos de estimación y cálculo','Argumenta afirmaciones sobre las relaciones numéricas y las operaciones'],
  reg:['Traduce datos y condiciones a expresiones algebraicas y gráficas','Comunica su comprensión sobre las relaciones algebraicas','Usa estrategias y procedimientos para encontrar equivalencias y reglas generales','Argumenta afirmaciones sobre relaciones de cambio y equivalencia'],
  datos:['Representa datos con gráficos y medidas estadísticas o probabilísticas','Comunica su comprensión de los conceptos estadísticos y probabilísticos','Usa estrategias y procedimientos para recopilar y procesar datos','Sustenta conclusiones o decisiones con base en la información obtenida'],
  forma:['Modela objetos con formas geométricas y sus transformaciones','Comunica su comprensión sobre las formas y relaciones geométricas','Usa estrategias y procedimientos para orientarse en el espacio','Argumenta afirmaciones sobre relaciones geométricas'],
  oral:['Obtiene información del texto oral','Infiere e interpreta información del texto oral','Adecúa, organiza y desarrolla las ideas de forma coherente y cohesionada','Utiliza recursos no verbales y paraverbales de forma estratégica','Interactúa estratégicamente con distintos interlocutores','Reflexiona y evalúa la forma, el contenido y contexto del texto oral'],
  lee:['Obtiene información del texto escrito','Infiere e interpreta información del texto','Reflexiona y evalúa la forma, el contenido y contexto del texto'],
  esc:['Adecúa el texto a la situación comunicativa','Organiza y desarrolla las ideas de forma coherente y cohesionada','Utiliza convenciones del lenguaje escrito de forma pertinente','Reflexiona y evalúa la forma, el contenido y contexto del texto escrito'],
  iden:['Se valora a sí mismo','Autorregula sus emociones','Reflexiona y argumenta éticamente','Vive su sexualidad de manera integral y responsable de acuerdo a su etapa de desarrollo y madurez'],
  conv:['Interactúa con todas las personas','Construye normas y asume acuerdos y leyes','Maneja conflictos de manera constructiva','Delibera sobre asuntos públicos','Participa en acciones que promueven el bienestar común'],
  hist:['Interpreta críticamente fuentes diversas','Comprende el tiempo histórico','Elabora explicaciones sobre procesos históricos'],
  amb:['Comprende las relaciones entre los elementos naturales y sociales','Maneja fuentes de información para comprender el espacio geográfico y el ambiente','Genera acciones para conservar el ambiente local y global'],
  eco:['Comprende las relaciones entre los elementos del sistema económico y financiero','Toma decisiones económicas y financieras'],
  ind:['Problematiza situaciones para hacer indagación','Diseña estrategias para hacer indagación','Genera y registra datos o información','Analiza datos e información','Evalúa y comunica el proceso y resultados de su indagación'],
  expl:['Comprende y usa conocimientos sobre los seres vivos, materia y energía, biodiversidad, Tierra y universo','Evalúa las implicancias del saber y del quehacer científico y tecnológico'],
  dis:['Determina una alternativa de solución tecnológica','Diseña la alternativa de solución tecnológica','Implementa y valida la alternativa de solución tecnológica','Evalúa y comunica el funcionamiento y los impactos de su alternativa de solución tecnológica'],
  empr:['Crea propuestas de valor','Aplica habilidades técnicas','Trabaja cooperativamente para lograr objetivos y metas','Evalúa los resultados del proyecto de emprendimiento'],
  mot:['Comprende su cuerpo','Se expresa corporalmente'],
  salud:['Comprende las relaciones entre la actividad física, alimentación, postura e higiene personal y del ambiente, y la salud','Incorpora prácticas que mejoran su calidad de vida'],
  socio:['Se relaciona utilizando sus habilidades sociomotrices','Crea y aplica estrategias y tácticas de juego'],
  aprec:['Percibe manifestaciones artístico-culturales','Contextualiza manifestaciones artístico-culturales','Reflexiona creativa y críticamente sobre manifestaciones artístico-culturales'],
  crea:['Explora y experimenta los lenguajes artísticos','Aplica procesos creativos','Evalúa y comunica sus procesos y proyectos'],
  rel1:['Conoce a Dios y asume su identidad religiosa y espiritual como persona digna, libre y trascendente','Cultiva y valora las manifestaciones religiosas de su entorno argumentando su fe de manera comprensible y respetuosa'],
  rel2:['Transforma su entorno desde el encuentro personal y comunitario con Dios y desde la fe que profesa','Actúa coherentemente en razón de su fe según los principios de su conciencia moral en situaciones concretas de la vida'],
  tic:['Personaliza entornos virtuales','Gestiona información del entorno virtual','Interactúa en entornos virtuales','Crea objetos virtuales en diversos formatos'],
  auto:['Define metas de aprendizaje','Organiza acciones estratégicas para alcanzar sus metas de aprendizaje','Monitorea y ajusta su desempeño durante el proceso de aprendizaje']
};
['oral','lee','esc'].forEach(k=>{CAP['c'+k]=CAP[k];CAP['i'+k]=CAP[k]});
const capsAll=co=>[...(CAP[co]||[]).map((t,i)=>({id:co+'.'+i,t})),...((D.xcap||{})[co]||[]).map(x=>({...x,propia:1}))];

const aulaNom=a=>a.gr+'.° '+a.sec;
const ciclo=a=>(CUR.niv[a.niv].ci.find(c=>c[1].includes(a.gr))||['?'])[0];
/* áreas y competencias oficiales + las que agrega el docente (D.xar, D.xco, D.xac) */
const AR=id=>CUR.ar[id]||(typeof D!=='undefined'&&D.xar&&D.xar[id])||null;
const CO=id=>CUR.co[id]||(D.xco&&D.xco[id])||['?','?'];
const areaComps=id=>{const a=AR(id);return a?[...a.c,...((D.xac||{})[id]||[])]:[]};
const nivAreas=n=>[...CUR.niv[n].ar,...Object.keys(D.xar||{}).filter(k=>D.xar[k].niv.includes(n))];
const areaN=c=>(AR(c.area)||{}).n||'';
const areaS=c=>(AR(c.area)||{}).s||areaN(c);
const cS=id=>CO(id)[0];
const cN=(id,niv)=>{const x=CO(id);return niv==='prim'&&x[2]?x[2]:x[1]};
const perL=a=>a.per==='tri'?['I trimestre','II trimestre','III trimestre']:['I bimestre','II bimestre','III bimestre','IV bimestre'];
const perR=a=>a.per==='tri'?['I','II','III']:['I','II','III','IV'];
const perDef=a=>{const m=new Date().getMonth()+1;return a.per==='tri'?(m<=5?0:m<=8?1:2):(m<=5?0:m<=7?1:m<=9?2:3)};
const needCD=(niv,l)=>niv==='prim'?(l==='B'||l==='C'):l==='C';
const evK=(cl,p,co,al)=>[cl,p,co,al].join('|');

const mk=l=>l.map(x=>{const[ap,nom]=x.split(', ');return{id:uid(),ap,nom}});
const CAT0=[
  {id:'tarea',t:'No hizo la tarea',k:'tarea, deberes, hicieron'},
  {id:'distrae',t:'Distrae a sus compañeros',k:'distrae, conversa, molesta, habla, juega'},
  {id:'atencion',t:'No presta atención',k:'atencion, atiende, distraido, dormido, duerme'},
  {id:'respeto',t:'Falta de respeto al docente',k:'respeto, irrespetuoso, contesta, grosero, insulta'},
  {id:'banio',t:'Pide ir al baño seguido',k:'baño, bano, servicio'},
  {id:'material',t:'No trajo materiales',k:'material, materiales, cuaderno, libro, trajo'},
  {id:'celular',t:'Usa el celular',k:'celular, telefono, audifonos'},
  {id:'noentro',t:'No entró a clase',k:'no entro, no entraron, se escapo, fuera de clase'},
  {id:'tarde',t:'Llegó tarde a clase',k:'tarde, llego tarde'},
  {id:'bien',t:'Participación destacada',k:'participo, participacion, felicitar, excelente',pos:true},
  {id:'ayuda',t:'Ayuda a sus compañeros',k:'ayuda, ayudo, apoya, apoyo',pos:true}
];
