const $=id=>document.getElementById(id);
const CFG={products:{t:"Produk",sub:"Kelola katalog jamu yang tampil di situs.",f:[["name","Nama produk","text"],["price","Harga (Rp)","number"],["emoji","Emoji","text"],["desc","Deskripsi","textarea"]]},
posts:{t:"Microblog",sub:"Tulis kabar singkat untuk pengunjung.",f:[["title","Judul","text"],["body","Isi kabar","textarea"]]}};
let tab="products",edit=null,tt;
const authed=()=>sessionStorage.getItem("rp_admin")==="1";
const toast=m=>{const t=$("toast");t.textContent=m;t.classList.add("on");clearTimeout(tt);tt=setTimeout(()=>t.classList.remove("on"),2500)};
const rp=n=>"Rp "+Number(n||0).toLocaleString("id-ID");
const act=id=>`<div class="acts"><button class="btn sm alt" data-e="${id}">Ubah</button><button class="btn sm ghost" data-d="${id}">Hapus</button></div>`;
const load=k=>{try{return Store.list(k)}catch(e){return null}};
function gate(){const a=authed();$("login").classList.toggle("hide",a);$("dash").classList.toggle("hide",!a);if(a)draw()}
$("lf").onsubmit=e=>{e.preventDefault();if($("u").value==="admin"&&$("p").value==="admin123"){sessionStorage.setItem("rp_admin","1");$("lerr").textContent="";gate()}else $("lerr").textContent="Pengguna atau kata sandi salah."};
$("out").onclick=()=>{sessionStorage.removeItem("rp_admin");gate()};
$("reset").onclick=()=>{if(confirm("Kembalikan semua data ke contoh awal?")){Store.reset();draw();toast("Data dikembalikan")}};
document.querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>{tab=b.dataset.t;draw()});
function draw(){const c=CFG[tab];$("ttl").textContent=c.t;$("sub").textContent=c.sub;
 document.querySelectorAll("[data-t]").forEach(b=>b.setAttribute("aria-current",b.dataset.t===tab));
 const P=load("products"),B=load("posts");
 if(!P||!B){$("stats").innerHTML="";$("list").innerHTML='<p class="state err" role="alert">Penyimpanan browser tidak tersedia. Aktifkan penyimpanan lalu muat ulang halaman.</p>';return}
 const avg=P.length?P.reduce((s,x)=>s+Number(x.price||0),0)/P.length:0;
 $("stats").innerHTML=[["Produk",P.length],["Kabar",B.length],["Harga rata-rata",rp(Math.round(avg))]].map(([l,v])=>`<div class="stat"><b>${esc(v)}</b><span>${l}</span></div>`).join("");
 const d=tab==="products"?P:B;
 $("list").innerHTML=d.length?d.map(x=>tab==="products"
  ?`<article class="item"><div class="ic" aria-hidden="true">${esc(x.emoji)}</div><div><h3>${esc(x.name)}</h3><p>${esc(x.desc)}</p></div><b class="pr">${rp(x.price)}</b>${act(x.id)}</article>`
  :`<article class="item"><div class="ic" aria-hidden="true">📰</div><div><h3>${esc(x.title)}</h3><p>${esc(x.body)}</p></div><small class="pr">${esc(x.date||"")}</small>${act(x.id)}</article>`).join("")
  :`<div class="empty"><p>Belum ada ${c.t.toLowerCase()}. Klik “+ Tambah” untuk membuat yang pertama.</p></div>`;
 document.querySelectorAll("[data-e]").forEach(b=>b.onclick=()=>form(+b.dataset.e));
 document.querySelectorAll("[data-d]").forEach(b=>b.onclick=()=>{if(confirm("Hapus item ini?")){try{Store.save(tab,Store.list(tab).filter(x=>x.id!==+b.dataset.d));draw();toast("Terhapus")}catch(e){toast(e.message)}}})}
function form(id){edit=id||null;let row={};if(id){try{row=Store.list(tab).find(x=>x.id===id)||{}}catch(e){}}
 $("dt").textContent=(id?"Ubah ":"Tambah ")+CFG[tab].t.toLowerCase();$("msg").textContent="";
 $("fields").innerHTML=CFG[tab].f.map(([k,l,t])=>`<label for="f_${k}">${l}</label>${t==="textarea"?`<textarea id="f_${k}" rows="4">${esc(row[k])}</textarea>`:`<input id="f_${k}" type="${t}"${t==="number"?' min="0"':""} value="${esc(row[k])}">`}`).join("");
 $("dlg").showModal();$("fields").querySelector("input").focus()}
$("add").onclick=()=>form();$("cancel").onclick=()=>$("dlg").close();
$("df").onsubmit=e=>{e.preventDefault();const o={};
 for(const [k,,t] of CFG[tab].f){const v=$("f_"+k).value.trim();if(!v){$("msg").textContent="Semua kolom wajib diisi.";return}o[k]=t==="number"?Number(v):v}
 try{const d=Store.list(tab);if(edit)Object.assign(d.find(x=>x.id===edit),o);else{o.id=Date.now();if(tab==="posts")o.date=new Date().toISOString().slice(0,10);d.push(o)}
 Store.save(tab,d);$("dlg").close();draw();toast("Tersimpan")}catch(err){$("msg").textContent="Gagal menyimpan: "+err.message}};
gate();
