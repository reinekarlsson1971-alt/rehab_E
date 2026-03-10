(function(){
  // Mark active nav based on resolved URL (works with ../ and subfolders)
  const current = (location.pathname || "").toLowerCase();

  function normalizePath(p){
    if(!p) return "";
    p = p.toLowerCase();
    // Treat /foo/ and /foo/index.html as the same
    if(p.endsWith("/index.html")) p = p.slice(0, -"/index.html".length) + "/";
    return p;
  }

  document.querySelectorAll('[data-nav]').forEach(a=>{
    const href = a.getAttribute('href') || '';
    if(!href) return;
    try{
      const resolved = new URL(href, location.href).pathname;
      if(normalizePath(current) === normalizePath(resolved)){
        a.setAttribute('aria-current','page');
      }
    }catch(e){}
  });

  // Smooth scroll for in-page anchors
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', (e)=>{
      const id = a.getAttribute('href');
      if(!id || id.length < 2) return;
      const el = document.querySelector(id);
      if(!el) return;
      e.preventDefault();
      el.scrollIntoView({behavior:'smooth', block:'start'});
      history.replaceState(null,'',id);
    });
  });
})();