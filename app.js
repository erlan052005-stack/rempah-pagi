const rp=n=>"Rp "+Number(n).toLocaleString("id-ID");
function show(id,k,tpl,empty){const el=document.getElementById(id);
 try{const d=Store.list(k);el.innerHTML=d.length?d.map(tpl).join(""):`<p class="state">${empty}</p>`}
 catch(e){el.innerHTML=`<p class="state err" role="alert">${esc(e.message)}. Muat ulang halaman.</p>`}}
show("products","products",p=>`<article class="card"><div class="em" aria-hidden="true">${esc(p.emoji)}</div><h3>${esc(p.name)}</h3><p>${esc(p.desc)}</p><p class="price">${rp(p.price)}</p><a class="btn sm" target="_blank" rel="noopener" href="https://wa.me/62895803474329?text=${encodeURIComponent("Halo, saya mau pesan "+p.name)}">Pesan</a></article>`,"Belum ada produk.");
show("posts","posts",p=>`<article class="card"><small>${esc(p.date||"")}</small><h3>${esc(p.title)}</h3><p>${esc(p.body)}</p></article>`,"Belum ada kabar.");
