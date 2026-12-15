const SEED={products:[
{id:1,name:"Kunyit Asam",price:45000,emoji:"🍵",desc:"Segar dan ringan, teman pagi yang pas."},
{id:2,name:"Jahe Merah",price:52000,emoji:"🫚",desc:"Hangat di tenggorokan, bagus saat hujan."},
{id:3,name:"Beras Kencur",price:48000,emoji:"🌾",desc:"Manis alami, cocok disajikan dingin."}],
posts:[
{id:1,title:"Panen Kunyit Perdana",body:"Kemitraan baru dengan kelompok tani di Sulawesi Selatan.",date:"2026-12-01"},
{id:2,title:"Cara Seduh Terbaik",body:"Air 80°C selama 30 detik menjaga aroma rempah.",date:"2026-12-08"}]};
const Store={
 list(k){try{let d=JSON.parse(localStorage.getItem("rp_"+k));if(!Array.isArray(d)){d=SEED[k];this.save(k,d)}return d}catch(e){throw new Error("Penyimpanan browser tidak tersedia")}},
 save(k,a){localStorage.setItem("rp_"+k,JSON.stringify(a))},
 reset(){localStorage.removeItem("rp_products");localStorage.removeItem("rp_posts")}};
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
