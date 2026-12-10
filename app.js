const productos = [
  { id:"ve-1", canal:"dropi-ve", pais:"Dropi Venezuela", cat:"Salud", nombre:"Capsulas Cortione 30 Capsulas", sku:"CORTIONE-30", prov:"Global Commerce", precio:"VES 22.120", stock:199, desc:"Fórmula natural 100% vegana de 30 cápsulas para equilibrio del cortisol, manejo del estrés y claridad mental diaria.", img:"https://unsplash.com" },
  { id:"ve-2", canal:"dropi-ve", pais:"Dropi Venezuela", cat:"Salud", nombre:"Vexta Respiratory Care Spray 30 Ml", sku:"VEXTA-30ML", prov:"Global Commerce", precio:"VES 23.226", stock:200, desc:"Spray respiratorio de alivio rápido de 30 ml diseñado para despejar vías respiratorias y mejorar tu bienestar diario.", img:"https://unsplash.com" },
  { id:"ve-3", canal:"dropi-ve", pais:"Dropi Venezuela", cat:"Salud", nombre:"Capsulas Blood Sugar 30 Capsulas", sku:"BSUGAR-30", prov:"Global Commerce", precio:"VES 23.226", stock:192, desc:"Complejo botánico activo de 30 cápsulas para acompañar el metabolismo saludable y la energía sostenida.", img:"https://unsplash.com" },
  { id:"co-1", canal:"dropi-co", pais:"Dropi Colombia", cat:"Bienestar", nombre:"Producto Ganador Dropi Colombia (Demo Lista)", sku:"CO-WIN-01", prov:"Proveedor Verificado CO", precio:"$89.900 COP", stock:150, desc:"Espacio listo para sincronizar los productos ganadores seleccionados en tu cuenta Dropi Colombia.", img:"https://unsplash.com" },
  { id:"cl-1", canal:"dropi-cl", pais:"Dropi Chile", cat:"Bienestar", nombre:"Producto Ganador Dropi Chile (Demo Lista)", sku:"CL-WIN-01", prov:"Proveedor Verificado CL", precio:"$24.990 CLP", stock:120, desc:"Espacio listo para sincronizar los productos ganadores seleccionados en tu cuenta Dropi Chile.", img:"https://unsplash.com" },
  { id:"amz-1", canal:"amazon", pais:"Amazon Afiliados", cat:"Tecnología & Salud", nombre:"Smart Ring Monitor de Sueño y Estrés", sku:"AMZ-RING-01", prov:"Amazon Oficial", precio:"$49.99 USD", stock:99, desc:"Anillo inteligente ultraligero para monitorear fases de sueño, ritmo cardíaco y recuperación diaria.", img:"https://unsplash.com", urlExt:"https://amazon.com" }
];
const ebooks = [
  { id:"eb-1", titulo:"eBook: Alimenta tu Mente y tu Cuerpo", precio:"$17 USD", desc:"Guía maestra de +8.000 palabras con protocolos de nutrición inteligente, neurobienestar y hábitos sostenibles.", bonos:"Incluye Planificador Semanal + Checklist Imprimible", img:"https://unsplash.com" },
  { id:"eb-2", titulo:"eBook: Productividad Consciente con IA", precio:"$19 USD", desc:"Domina bloques de enfoque 80/20 y automatiza tus tareas diarias usando inteligencia artificial.", bonos:"Incluye Pack de Prompts + Plantilla Notion", img:"https://unsplash.com" }
];
let carrito = [];
function renderCatalogo(canal, titulo) {
  document.getElementById("vista-home").style.display = "none";
  document.getElementById("vista-detalle").style.display = "none";
  document.getElementById("vista-landing-eb").style.display = "none";
  const v = document.getElementById("vista-catalogo");
  v.style.display = "block";
  document.getElementById("cat-titulo").innerText = titulo;
  const lista = canal === "todos" ? productos : productos.filter(p => p.canal === canal);
  document.getElementById("cat-grid").innerHTML = lista.map(p => `
    <div class="box" style="display:flex;flex-direction:column;justify-content:space-between">
      <div>
        <img src="${p.img}" style="width:100%;height:190px;object-fit:cover;border-radius:10px;margin-bottom:12px">
        <span style="font-size:.78rem;color:#38bdf8;font-weight:700">${p.pais} · ${p.cat} · Stock ${p.stock}</span>
        <h3 style="margin:6px 0">${p.nombre}</h3>
        <p style="font-size:.85rem;color:#94a3b8">Proveedor: ${p.prov}</p>
        <div style="font-size:1.45rem;font-weight:900;color:#34d399;margin:10px 0">${p.precio}</div>
      </div>
      <div style="display:flex;gap:8px">
        <button class="btn btn-out" style="flex:1;padding:10px" onclick="verDetalle('${p.id}')">Ver Producto</button>
        <button class="btn btn-pri" style="flex:1;padding:10px" onclick="agregarCarrito('${p.id}')">+ Carrito</button>
      </div>
    </div>`).join("");
  window.scrollTo(0,0);
}
function verDetalle(id) {
  const p = productos.find(x => x.id === id);
  document.getElementById("vista-home").style.display = "none";
  document.getElementById("vista-catalogo").style.display = "none";
  const d = document.getElementById("vista-detalle");
  d.style.display = "block";
  d.innerHTML = `<div class="wrap" style="padding:40px 20px">
    <button class="btn btn-out" onclick="renderCatalogo('${p.canal}','${p.pais}')" style="margin-bottom:20px">← Volver a ${p.pais}</button>
    <div class="hero" style="padding:20px 0">
      <div class="box"><img src="${p.img}" style="width:100%;max-height:380px;object-fit:cover;border-radius:12px"></div>
      <div class="box">
        <span style="color:#38bdf8;font-weight:700">${p.pais} · SKU: ${p.sku}</span>
        <h1 style="font-size:2rem;margin:10px 0">${p.nombre}</h1>
        <p style="color:#94a3b8;margin-bottom:14px">${p.desc}</p>
        <p style="font-size:.9rem">Proveedor: <strong>${p.prov}</strong> · Stock disponible: <strong style="color:#34d399">${p.stock} unidades</strong></p>
        <div class="price" style="color:#34d399">${p.precio}</div>
        <div style="display:flex;gap:12px;flex-wrap:wrap">
          ${p.urlExt ? `<a href="${p.urlExt}" target="_blank" class="btn btn-gold">Comprar en Amazon →</a>` : `<button class="btn btn-gold" onclick="agregarCarrito('${p.id}');abrirCarrito()">🛒 Comprar Ahora (Contra Entrega)</button><button class="btn btn-pri" onclick="agregarCarrito('${p.id}')">+ Añadir y Seguir Comprando</button>`}
        </div>
      </div>
    </div></div>`;
  window.scrollTo(0,0);
}
function verLandingEbook(id) {
  const e = ebooks.find(x => x.id === id);
  document.getElementById("vista-home").style.display = "none";
  document.getElementById("vista-catalogo").style.display = "none";
  const l = document.getElementById("vista-landing-eb");
  l.style.display = "block";
  l.innerHTML = `<div class="wrap" style="padding:40px 20px">
    <button class="btn btn-out" onclick="volverInicio()" style="margin-bottom:20px">← Volver al Inicio</button>
    <div class="hero" style="padding:20px 0">
      <div class="box"><img src="${e.img}" style="width:100%;border-radius:12px"></div>
      <div class="box gold-card">
        <span style="color:#f59e0b;font-weight:800">HOTMART · ACCESO INMEDIATO</span>
        <h1 style="font-size:2rem;margin:10px 0">${e.titulo}</h1>
        <p style="color:#cbd5e1;margin-bottom:14px">${e.desc}</p>
        <p style="color:#6ee7b7;font-weight:700;margin-bottom:14px">🎁 ${e.bonos}</p>
        <div class="price">${e.precio}</div>
        <a href="https://wa.me{encodeURIComponent('Hola VitalMind Digital, quiero adquirir en Hotmart: '+e.titulo)}" target="_blank" class="btn btn-gold" style="width:100%">💳 Ir al Pago Seguro en Hotmart →</a>
      </div>
    </div></div>`;
  window.scrollTo(0,0);
}
function agregarCarrito(id) {
  const p = productos.find(x => x.id === id);
  if(p.urlExt){ window.open(p.urlExt,"_blank"); return; }
  carrito.push(p);
  document.getElementById("cart-count").innerText = carrito.length;
  abrirCarrito();
}
function abrirCarrito() { document.getElementById("cart-drawer").style.display = "block"; renderCarrito(); }
function cerrarCarrito() { document.getElementById("cart-drawer").style.display = "none"; }
function renderCarrito() {
  const el = document.getElementById("cart-items");
  if(!carrito.length){ el.innerHTML = "<p style='color:#94a3b8'>Tu carrito está vacío.</p>"; return; }
  el.innerHTML = carrito.map((p,i)=>`<div style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid rgba(148,163,184,.18)"><span>${p.nombre} (${p.precio})</span><button onclick="carrito.splice(${i},1);renderCarrito();document.getElementById('cart-count').innerText=carrito.length" style="background:none;border:none;color:#f87171;cursor:pointer">✕</button></div>`).join("");
}
function enviarPedidoDropi() {
  const nom = document.getElementById("c-nom").value || "Cliente";
  const tel = document.getElementById("c-tel").value || "";
  const dir = document.getElementById("c-dir").value || "";
  const lista = carrito.map(p => `- ${p.nombre} [${p.pais} | SKU ${p.sku} | ${p.precio}]`).join("\n");
  const msg = `NUEVO PEDIDO DROPSHIPPING VITALMIND:\nCliente: ${nom}\nTel: ${tel}\nDirección: ${dir}\nProductos:\n${lista}`;
  window.open("https://wa.me" + encodeURIComponent(msg), "_blank");
}
function volverInicio() {
  document.getElementById("vista-home").style.display = "block";
  document.getElementById("vista-catalogo").style.display = "none";
  document.getElementById("vista-detalle").style.display = "none";
  document.getElementById("vista-landing-eb").style.display = "none";
  window.scrollTo(0,0);
}
