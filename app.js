const fd=d=>{const x=new Date(d);return isNaN(x)?"":x.toLocaleDateString("id-ID",{day:"numeric",month:"long",year:"numeric"})};
const rp=n=>"Rp "+Number(n).toLocaleString("id-ID");
function show(id,k,tpl,empty){const el=document.getElementById(id);
 try{const d=Store.list(k);el.innerHTML=d.length?d.map(tpl).join(""):`<p class="state">${empty}</p>`}
 catch(e){el.innerHTML=`<p class="state err" role="alert">${esc(e.message)}. Muat ulang halaman.</p>`}}
show("products","products",p=>`<article class="prod"><div class="pn" aria-hidden="true">${esc(p.emoji)}</div><div class="pb"><h3>${esc(p.name)}</h3><p>${esc(p.desc)}</p><div class="row"><span class="price">${rp(p.price)}</span><a class="btn sm" target="_blank" rel="noopener" href="https://wa.me/62895803474329?text=${encodeURIComponent("Halo, saya mau pesan "+p.name)}">Pesan</a></div></div></article>`,"Belum ada produk.");
show("posts","posts",p=>`<article class="post"><time datetime="${esc(p.date||"")}">${fd(p.date)}</time><div><h3>${esc(p.title)}</h3><p>${esc(p.body)}</p></div></article>`,"Belum ada kabar.");
