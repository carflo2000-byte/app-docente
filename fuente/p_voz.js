/* ---- Voz ---- */
let dic=null,oyendo=false,buf='';
const mic=$('#mic');
mic.onclick=()=>{
  if(!dic)return;
  if(oyendo){dic.stop().catch(()=>{});return}
  t0=Date.now();buf='';
  dic.start().catch(err=>{const r=String(err&&(err.reason||err.code||err.message)||err);if(r.includes('not_granted')){mic.hidden=true;toast('Sin permiso de micrófono<small>Puede seguir escribiendo</small>')}});
};
if(window.claude&&window.claude.use){
  window.claude.use('dictation').then(d=>{
    if(!d)return;dic=d;mic.hidden=false;
    d.onPartial(({text})=>{$('#txt').value=(buf+' '+text).trim()});
    d.onFinal(({text})=>{buf=(buf+' '+text).trim();$('#txt').value=buf});
    d.onState(({state})=>{oyendo=state==='listening';mic.classList.toggle('on',oyendo);mic.setAttribute('aria-label',oyendo?'Detener y guardar':'Dictar por voz');if(!oyendo&&buf){const f=buf;buf='';procesar(f,'voz')}});
  }).catch(()=>{});
}

sugerir();save();render();
}
</script>
</body>
</html>
