if(sessionStorage.getItem("rp_admin")==="1")location.replace("dashboard.html");
document.getElementById("lf").onsubmit=e=>{e.preventDefault();
 if(document.getElementById("u").value==="admin"&&document.getElementById("p").value==="admin123"){sessionStorage.setItem("rp_admin","1");location.href="dashboard.html"}
 else document.getElementById("lerr").textContent="Pengguna atau kata sandi salah."};
