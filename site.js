const $=(s)=>document.querySelector(s), $$=(s)=>[...document.querySelectorAll(s)];
const menu=$('.hamburger'), links=$('#nav-links');
menu?.addEventListener('click',()=>menu.setAttribute('aria-expanded',links.classList.toggle('show')));

// Filtros (início, postagens e catecismo); a busca ignora acentos
const norm=(t)=>t.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
const periodo=$('#filter-time'), busca=$('#search, #search-input'), posts=$$('article.post');
if(busca){
  const vazio=Object.assign(document.createElement('p'),{className:'vazio',textContent:'Nada encontrado. Tente outra palavra ou outro filtro.',hidden:true});
  vazio.setAttribute('role','status');
  $('main').append(vazio);
  let tag='all';
  const filtrar=()=>{
    const dias=Number(periodo?.value)||Infinity;
    const texto=norm(busca.value.trim());
    let n=0;
    posts.forEach(p=>{
      const ok=(dias===Infinity||(Date.now()-new Date(p.dataset.date))/864e5<=dias)
        &&(tag==='all'||p.dataset.tag===tag)&&norm(p.textContent).includes(texto);
      p.style.display=ok?'':'none'; n+=ok;
    });
    vazio.hidden=n>0;
  };
  periodo?.addEventListener('change',filtrar); busca.addEventListener('input',filtrar);
  $$('.tag-btn').forEach(b=>b.addEventListener('click',()=>{
    tag=b.dataset.tag;
    $$('.tag-btn').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',x===b)});
    filtrar();
  }));
  filtrar();
}

// Retratos: no celular, tocar (ou Enter) abre o texto
let origem;
const fechar=()=>{ $$('.modal').forEach(m=>m.style.display='none'); origem?.focus(); };
$$('.retrato-card').forEach(c=>{
  const abrir=()=>{ if(innerWidth>600)return; origem=c; const m=document.getElementById(c.dataset.modal); m.style.display='flex'; m.querySelector('.close').focus(); };
  if(matchMedia('(max-width:600px)').matches){c.tabIndex=0;c.setAttribute('role','button');}
  c.addEventListener('click',abrir);
  c.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();abrir();}});
});
$$('.modal').forEach(m=>m.addEventListener('click',e=>{if(e.target===m||e.target.closest('.close'))fechar();}));
addEventListener('keydown',e=>{if(e.key==='Escape')fechar();});

// Feed do Instagram (Behold): só carrega depois que o ID for colado no inicio.html
const insta=$('#instagram');
if(insta?.dataset.feed){
  const w=document.createElement('behold-widget');
  w.setAttribute('feed-id',insta.dataset.feed);
  insta.replaceChildren(w);
  document.head.append(Object.assign(document.createElement('script'),{type:'module',src:'https://w.behold.so/widget.js'}));
}
