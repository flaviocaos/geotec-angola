/* GeoTec Angola: sessão simples da suíte.
   Atenção: num site estático este login fica no próprio código e não protege os dados.
   Serve como porta de entrada visual. */
(function(){
  var KEY='geotec_sessao';
  var USERS=[{login:'flavio.silva',senha:'123',nome:'Flávio Silva'}];
  function get(){try{return JSON.parse(sessionStorage.getItem(KEY)||'null')}catch(e){return undefined}}
  window.GeoTecSessao={
    entrar:function(login,senha){
      var l=String(login||'').trim().toLowerCase();
      var u=USERS.find(function(x){return x.login===l&&x.senha===senha});
      if(!u) return false;
      try{sessionStorage.setItem(KEY,JSON.stringify({login:u.login,nome:u.nome,desde:Date.now()}))}catch(e){}
      return true;
    },
    sair:function(){try{sessionStorage.removeItem(KEY)}catch(e){}},
    atual:get,
    /* nas páginas internas: sem sessão, volta para a entrada.
       Se o navegador não guardar sessão (undefined), não bloqueia. */
    exigir:function(raiz){var s=get(); if(s===null){location.replace(raiz+'index.html');}return s;}
  };
})();
/* curvas de nível decorativas no fundo */
(function(){
  function rings(cx,cy,n,step,seed,color){
    var out='';
    for(var i=1;i<=n;i++){
      var r=i*step,pts=[];
      for(var a=0;a<=48;a++){
        var t=a/48*Math.PI*2;
        var k=1+0.10*Math.sin(3*t+seed+i*0.35)+0.06*Math.cos(5*t+seed*2-i*0.2);
        pts.push((cx+Math.cos(t)*r*k*1.25).toFixed(1)+','+(cy+Math.sin(t)*r*k).toFixed(1));
      }
      out+='<polyline fill="none" stroke="'+color+'" stroke-width="1" points="'+pts.join(' ')+'"/>';
    }
    return out;
  }
  window.GeoTecContornos=function(el){
    if(!el) return;
    el.innerHTML='<svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">'+
      rings(420,330,16,34,0.7,'rgba(62,147,163,.20)')+
      rings(1250,760,13,36,2.1,'rgba(190,148,100,.16)')+'</svg>';
  };
})();
