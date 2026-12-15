const $=id=>document.getElementById(id);
const CFG={products:{n:"Produk",f:[["name","Nama"],["price","Harga (Rp)","number"],["emoji","Emoji"],["desc","Deskripsi","textarea"]],col:"name"},
posts:{n:"Kabar",f:[["title","Judul"],["body","Isi","textarea"]],col:"title"}};
let tab="products",edit=null;
const authed=()=>sessionStorage.getItem("rp_admin")==="1";
function gate(){$("login").classList.toggle("hide",authed());$("dash").classList.toggle("hide",!authed());if(authed())draw()}
$("lbtn").onclick=()=>{if($("u").value==="admin"&&$("p").value==="admin123"){sessionStorage.setItem("rp_admin","1");gate()}else $("lerr").textContent="Pengguna atau kata sandi salah."};
$("out").onclick=()=>{sessionStorage.removeItem("rp_admin");gate()};
document.querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>{tab=b.dataset.t;edit=null;document.querySelectorAll("[data-t]").forEach(x=>x.setAttribute("aria-selected",x===b));draw()});
function draw(){const c=CFG[tab];$("ft").textContent=(edit?"Ubah ":"Tambah ")+c.n;$("msg").textContent="";
 let row={};try{row=edit?Store.list(tab).find(x=>x.id===edit)||{}:{}}catch(e){}
 $("form").innerHTML=c.f.map(([k,l,t])=>`<label for="f_${k}">${l}</label>${t==="textarea"?`<textarea id="f_${k}" rows="3">${esc(row[k])}</textarea>`:`<input id="f_${k}" type="${t||"text"}" value="${esc(row[k])}">`}`).join("");
 let d;try{d=Store.list(tab)}catch(e){$("list").innerHTML=`<p class="state err" role="alert">${esc(e.message)}</p>`;return}
 $("list").innerHTML=d.length?`<table><thead><tr><th>${c.n}</th><th>Aksi</th></tr></thead><tbody>${d.map(x=>`<tr><td>${esc(x[c.col])}</td><td><button class="btn sm" data-e="${x.id}">Ubah</button> <button class="btn sm alt" data-d="${x.id}">Hapus</button></td></tr>`).join("")}</tbody></table>`:`<p class="state">Belum ada data. Tambahkan lewat formulir di atas.</p>`;
 document.querySelectorAll("[data-e]").forEach(b=>b.onclick=()=>{edit=+b.dataset.e;draw();scrollTo(0,0)});
 document.querySelectorAll("[data-d]").forEach(b=>b.onclick=()=>{if(confirm("Hapus item ini?")){try{Store.save(tab,Store.list(tab).filter(x=>x.id!==+b.dataset.d));draw()}catch(e){$("msg").textContent=e.message}}})}
$("cancel").onclick=()=>{edit=null;draw()};
$("save").onclick=()=>{const c=CFG[tab],o={};
 for(const [k,,t] of c.f){const v=$("f_"+k).value.trim();if(!v){$("msg").textContent="Semua kolom wajib diisi.";return}o[k]=t==="number"?Number(v):v}
 try{const d=Store.list(tab);if(edit){Object.assign(d.find(x=>x.id===edit),o)}else{o.id=Date.now();if(tab==="posts")o.date=new Date().toISOString().slice(0,10);d.push(o)}
 Store.save(tab,d);edit=null;draw();$("msg").textContent="Tersimpan ✓"}catch(e){$("msg").textContent="Gagal menyimpan: "+e.message}};
gate();
