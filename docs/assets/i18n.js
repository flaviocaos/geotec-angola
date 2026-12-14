/* GeoTec Angola: idioma da suíte (português, inglês, espanhol, mandarim).
   A escolha fica guardada no navegador (localStorage) e vale em todas as páginas. */
(function(){
  var KEY='geotec_lang', LANGS=['pt','en','es','zh'];
  var HTML_LANG={pt:'pt-AO',en:'en',es:'es',zh:'zh-CN'};
  var NOME={pt:'Português',en:'English',es:'Español',zh:'中文'};
  var CODIGO={pt:'PT',en:'EN',es:'ES',zh:'中文'};
  var FLAG={
    pt:'<svg viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="10" fill="#CC092F"/><rect y="10" width="30" height="10" fill="#000"/><path d="M12.2 13.6a4.3 4.3 0 1 0 1.1-7.1" fill="none" stroke="#FFCB00" stroke-width="1.3"/><path d="M11.6 13.9l5.6-5.4" stroke="#FFCB00" stroke-width="1.4"/><path d="M13.6 7.6l.45 1.1 1.2.05-.95.75.33 1.15-1-.66-1 .66.33-1.15-.95-.75 1.2-.05z" fill="#FFCB00"/></svg>',
    en:'<svg viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#012169"/><path d="M0 0l30 20M30 0L0 20" stroke="#fff" stroke-width="4"/><path d="M0 0l30 20M30 0L0 20" stroke="#C8102E" stroke-width="1.6"/><path d="M15 0v20M0 10h30" stroke="#fff" stroke-width="6"/><path d="M15 0v20M0 10h30" stroke="#C8102E" stroke-width="3.4"/></svg>',
    es:'<svg viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#AA151B"/><rect y="5" width="30" height="10" fill="#F1BF00"/></svg>',
    zh:'<svg viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#EE1C25"/><path d="M5 2l1.18 3.6H10L6.9 7.8l1.18 3.6L5 9.2l-3.08 2.2L3.1 7.8 0 5.6h3.82z" fill="#FFFF00"/><g fill="#FFFF00"><circle cx="10" cy="2" r=".75"/><circle cx="12" cy="4" r=".75"/><circle cx="12" cy="7" r=".75"/><circle cx="10" cy="9" r=".75"/></g></svg>'
  };
  var T={
    pt:{
      tituloP2:'Mapa Geotécnico Rodoviário — GeoTec Angola', tituloP3:'Mapa de Erodibilidade — GeoTec Angola',
      titulo:'GeoTec Angola — Plataforma de Inteligência Geotécnica',
      sub:'PLATAFORMA DE INTELIGÊNCIA GEOTÉCNICA',
      resumo:'Uma suíte de projetos e aplicações de mapas que reúne, num só lugar, os dados geotécnicos de Angola: ensaios, solos, geologia e relatórios técnicos. Entre com a sua conta e abra o projeto que lhe interessa.',
      idioma:'Idioma', utilizador:'Utilizador', senha:'Senha', entrar:'Entrar',
      erro:'Utilizador ou senha incorretos.',
      tituloProjetos:'Projetos — GeoTec Angola', osSeus:'Os seus projetos',
      escolha:'Escolha um projeto para abrir a aplicação. Cada projeto funciona dentro da plataforma e usa a mesma base geotécnica de Angola.',
      sair:'Sair', projeto:'Projeto', disponivel:'Disponível', construcao:'Em construção',
      abrir:'Abrir projeto →', estado:'Ver estado →', voltarCurto:'← Projetos', voltar:'Voltar aos projetos',
      p1:'Solos Vermelhos', p1t:'Mancha de solos vermelhos e de areia vermelha de Angola, com os 9.553 pontos de ensaio, a geologia, as camadas do relatório e a nota técnica.',
      p2:'Mapa Geotécnico Rodoviário', p2t:'Caracterização geotécnica ao longo da rede de estradas, para apoiar projeto, traçado e manutenção rodoviária.',
      p2l:'Caracterização geotécnica ao longo da rede de estradas de Angola, para apoiar projeto, traçado e manutenção rodoviária. Este projeto ainda está em construção e ficará disponível aqui na plataforma.',
      p3:'Mapa de Erodibilidade', p3t:'Suscetibilidade dos solos à erosão, para identificar áreas críticas e priorizar medidas de proteção e drenagem.',
      p3l:'Suscetibilidade dos solos à erosão em Angola, para identificar áreas críticas e priorizar medidas de proteção e drenagem. Este projeto ainda está em construção e ficará disponível aqui na plataforma.'
    },
    en:{
      tituloP2:'Road Geotechnical Map — GeoTec Angola', tituloP3:'Erodibility Map — GeoTec Angola',
      titulo:'GeoTec Angola — Geotechnical Intelligence Platform',
      sub:'GEOTECHNICAL INTELLIGENCE PLATFORM',
      resumo:'A suite of projects and map applications that brings together Angola’s geotechnical data in one place: tests, soils, geology and technical reports. Sign in with your account and open the project you need.',
      idioma:'Language', utilizador:'Username', senha:'Password', entrar:'Sign in',
      erro:'Incorrect username or password.',
      tituloProjetos:'Projects — GeoTec Angola', osSeus:'Your projects',
      escolha:'Choose a project to open the application. Each project runs inside the platform and uses the same Angola geotechnical database.',
      sair:'Sign out', projeto:'Project', disponivel:'Available', construcao:'Under construction',
      abrir:'Open project →', estado:'See status →', voltarCurto:'← Projects', voltar:'Back to projects',
      p1:'Red Soils', p1t:'Red soil and red sand areas of Angola, with the 9,553 test points, the geology, the report layers and the technical note.',
      p2:'Road Geotechnical Map', p2t:'Geotechnical characterisation along the road network, to support road design, alignment and maintenance.',
      p2l:'Geotechnical characterisation along Angola’s road network, to support road design, alignment and maintenance. This project is still under construction and will be available here on the platform.',
      p3:'Erodibility Map', p3t:'Soil susceptibility to erosion, to identify critical areas and prioritise protection and drainage measures.',
      p3l:'Soil susceptibility to erosion in Angola, to identify critical areas and prioritise protection and drainage measures. This project is still under construction and will be available here on the platform.'
    },
    es:{
      tituloP2:'Mapa Geotécnico Vial — GeoTec Angola', tituloP3:'Mapa de Erodabilidad — GeoTec Angola',
      titulo:'GeoTec Angola — Plataforma de Inteligencia Geotécnica',
      sub:'PLATAFORMA DE INTELIGENCIA GEOTÉCNICA',
      resumo:'Una suite de proyectos y aplicaciones de mapas que reúne en un solo lugar los datos geotécnicos de Angola: ensayos, suelos, geología e informes técnicos. Entre con su cuenta y abra el proyecto que le interesa.',
      idioma:'Idioma', utilizador:'Usuario', senha:'Contraseña', entrar:'Entrar',
      erro:'Usuario o contraseña incorrectos.',
      tituloProjetos:'Proyectos — GeoTec Angola', osSeus:'Sus proyectos',
      escolha:'Elija un proyecto para abrir la aplicación. Cada proyecto funciona dentro de la plataforma y usa la misma base geotécnica de Angola.',
      sair:'Salir', projeto:'Proyecto', disponivel:'Disponible', construcao:'En construcción',
      abrir:'Abrir proyecto →', estado:'Ver estado →', voltarCurto:'← Proyectos', voltar:'Volver a los proyectos',
      p1:'Suelos Rojos', p1t:'Mancha de suelos rojos y de arena roja de Angola, con los 9.553 puntos de ensayo, la geología, las capas del informe y la nota técnica.',
      p2:'Mapa Geotécnico Vial', p2t:'Caracterización geotécnica a lo largo de la red de carreteras, para apoyar el proyecto, el trazado y el mantenimiento vial.',
      p2l:'Caracterización geotécnica a lo largo de la red de carreteras de Angola, para apoyar el proyecto, el trazado y el mantenimiento vial. Este proyecto aún está en construcción y estará disponible aquí en la plataforma.',
      p3:'Mapa de Erodabilidad', p3t:'Susceptibilidad de los suelos a la erosión, para identificar áreas críticas y priorizar medidas de protección y drenaje.',
      p3l:'Susceptibilidad de los suelos a la erosión en Angola, para identificar áreas críticas y priorizar medidas de protección y drenaje. Este proyecto aún está en construcción y estará disponible aquí en la plataforma.'
    },
    zh:{
      tituloP2:'道路岩土图 — GeoTec Angola', tituloP3:'土壤可蚀性图 — GeoTec Angola',
      titulo:'GeoTec Angola — 岩土智能平台',
      sub:'岩土智能平台',
      resumo:'一套项目与地图应用，将安哥拉的岩土数据汇集一处：试验、土壤、地质和技术报告。请登录您的账户，打开您需要的项目。',
      idioma:'语言', utilizador:'用户名', senha:'密码', entrar:'登录',
      erro:'用户名或密码错误。',
      tituloProjetos:'项目 — GeoTec Angola', osSeus:'您的项目',
      escolha:'选择一个项目以打开应用。每个项目都在平台内运行，并使用同一个安哥拉岩土数据库。',
      sair:'退出', projeto:'项目', disponivel:'可用', construcao:'建设中',
      abrir:'打开项目 →', estado:'查看状态 →', voltarCurto:'← 项目', voltar:'返回项目列表',
      p1:'红土', p1t:'安哥拉红土与红砂分布区，含 9,553 个试验点位、地质、报告图层和技术说明。',
      p2:'道路岩土图', p2t:'沿道路网的岩土特性描述，用于支持道路设计、选线和养护。',
      p2l:'沿安哥拉道路网的岩土特性描述，用于支持道路设计、选线和养护。该项目仍在建设中，完成后将在本平台提供。',
      p3:'土壤可蚀性图', p3t:'土壤对侵蚀的易感性，用于识别关键区域并确定防护和排水措施的优先次序。',
      p3l:'安哥拉土壤对侵蚀的易感性，用于识别关键区域并确定防护和排水措施的优先次序。该项目仍在建设中，完成后将在本平台提供。'
    }
  };
  function atual(){
    var l=null; try{l=localStorage.getItem(KEY)}catch(e){}
    return LANGS.indexOf(l)>=0?l:'pt';
  }
  var ouvintes=[];
  function aplicar(raiz){
    var l=atual(), d=T[l];
    document.documentElement.lang=HTML_LANG[l];
    (raiz||document).querySelectorAll('[data-i18n]').forEach(function(el){
      var v=d[el.getAttribute('data-i18n')]; if(v!=null) el.textContent=v;
    });
    var tt=document.documentElement.getAttribute('data-i18n-title');
    if(tt&&d[tt]) document.title=d[tt];
    document.querySelectorAll('.geotec-idiomas button').forEach(function(b){
      b.setAttribute('aria-pressed',b.getAttribute('data-lang')===l?'true':'false');
    });
  }
  function definir(l){
    if(LANGS.indexOf(l)<0) return;
    try{localStorage.setItem(KEY,l)}catch(e){}
    aplicar();
    ouvintes.forEach(function(f){try{f(l)}catch(e){}});
  }
  /* desenha os botões de bandeira dentro de el; compacto = só a bandeira */
  function seletor(el,compacto,aoMudar){
    if(!el) return;
    el.classList.add('geotec-idiomas'); if(compacto) el.classList.add('compacto');
    el.setAttribute('role','group'); el.setAttribute('aria-label','Idioma / Language / Idioma / 语言');
    el.innerHTML=LANGS.map(function(l){
      return '<button type="button" data-lang="'+l+'" title="'+NOME[l]+'" aria-label="'+NOME[l]+'" lang="'+HTML_LANG[l]+'">'+
        '<span class="flag">'+FLAG[l]+'</span>'+(compacto?'':'<span class="code">'+CODIGO[l]+'</span>')+'</button>';
    }).join('');
    el.addEventListener('click',function(ev){
      var b=ev.target.closest('button[data-lang]'); if(!b) return;
      var l=b.getAttribute('data-lang'); if(l===atual()) return;
      if(aoMudar){try{localStorage.setItem(KEY,l)}catch(e){} aoMudar(l);} else definir(l);
    });
    var l=atual();
    el.querySelectorAll('button').forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute('data-lang')===l?'true':'false')});
  }
  /* a língua de <html> vale logo, antes de a página desenhar */
  try{document.documentElement.lang=HTML_LANG[atual()];}catch(e){}
  window.GeoTecIdioma={
    atual:atual, definir:definir, aplicar:aplicar, seletor:seletor,
    t:function(k){var d=T[atual()]; return d[k]!=null?d[k]:T.pt[k];},
    aoMudar:function(f){ouvintes.push(f)},
    LANGS:LANGS
  };
})();
