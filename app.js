const ESTADOS_VE = {"DISTRITO CAPITAL":["CARACAS"],"MIRANDA":["LOS TEQUES","GUARENAS","GUATIRE","CHARALLAVE","BARUTA","CHACAO","EL HATILLO"],"CARABOBO":["VALENCIA","NAGUANAGUA","SAN DIEGO","PUERTO CABELLO"],"ZULIA":["MARACAIBO","SAN FRANCISCO","CABIMAS"],"ARAGUA":["MARACAY","TURMERO","CAGUA","LA VICTORIA"],"LARA":["BARQUISIMETO","CABUDARE"],"ANZOATEGUI":["BARCELONA","PUERTO LA CRUZ","LECHERIA"],"BOLIVAR":["PUERTO ORDAZ","CIUDAD BOLIVAR"],"TACHIRA":["SAN CRISTOBAL"],"MERIDA":["MERIDA","EL VIGIA"],"MONAGAS":["MATURIN"],"SUCRE":["CUMANA"],"FALCON":["CORO","PUNTO FIJO"],"PORTUGUESA":["ACARIGUA","GUANARE"],"BARINAS":["BARINAS"],"NUEVA ESPARTA":["PORLAMAR","PAMPATAR"],"LA GUAIRA":["LA GUAIRA","MAIQUETIA"],"YARACUY":["SAN FELIPE"],"TRUJILLO":["VALERA"],"GUARICO":["SAN JUAN DE LOS MORROS"],"APURE":["SAN FERNANDO DE APURE"],"COJEDES":["SAN CARLOS"],"DELTA AMACURO":["TUCUPITA"],"AMAZONAS":["PUERTO AYACUCHO"]};
const WA_CONSULTAS = "584120000000";
let CATALOGO = [], CARRITO = JSON.parse(localStorage.getItem("vm_cart_v2") || "[]");
const esc = s => String(s || "").replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const norm = s => String(s || "").toLowerCase().trim();

async function iniciarTienda() {
  try { const r = await fetch("./productos.json?v=" + Date.now()); CATALOGO = r.ok ? await r.json() : []; } catch(e) { CATALOGO = []; }
  actualizarBadge(); poblarEstados(); poblarFiltrosDinamicos();
  const id = new URLSearchParams(location.search).get("producto");
  const p = id && CATALOGO.find(x => norm(x.id) === norm(id));
  p ? mostrarLanding(p) : renderCatalogo("");
}

function poblarFiltrosDinamicos() {
  const cont = document.getElementById("filtros-dinamicos"); if (!cont) return;
  const cats = [...new Set(CATALOGO.map(p => p.cat).filter(Boolean))];
  cont.innerHTML = `<button class="btn btn-out" onclick="renderCatalogo('')">Todos (${CATALOGO.length})</button>` +
    cats.map(c => `<button class="btn btn-out" onclick="renderCatalogo('${esc(c)}')">${esc(c)}</button>`).join("");
}

function renderCatalogo(filtro) {
  const vl = document.getElementById("vista-landing-producto"), vh = document.getElementById("vista-principal"), g = document.getElementById("grid-productos-fisicos"), tit = document.getElementById("titulo-catalogo");
  if (vl) vl.style.display = "none"; if (vh) vh.style.display = "block"; if (!g) return;
  if (tit) tit.innerText = filtro ? `Catálogo: ${filtro}` : "Catálogo VitalMind Digital";
  const list = CATALOGO.filter(p => !filtro || norm(p.cat).includes(norm(filtro)));
  g.innerHTML = list.length ? list.map(p => {
    const ext = Boolean(p.url_externa);
    const badge = ext ? `${esc(p.cat)} · Acceso Digital` : `${esc(p.cat)} · Stock ${esc(p.stock)}`;
    const btn = ext ? "Acceder / Comprar →" : "Ver Oferta →";
    const href = ext ? esc(p.url_externa) : `?producto=${encodeURIComponent(p.id)}`;
    const tgt = ext ? `target="_blank" rel="noopener noreferrer"` : "";
    return `<article class="card"><img src="${esc(p.img)}" alt="${esc(p.nombre)}" style="width:100%;height:220px;object-fit:cover;border-radius:10px"><span class="badge">${badge}</span><h3>${esc(p.nombre)}</h3><p style="color:var(--mut);font-size:.9rem">${esc((p.desc||"").slice(0,110))}</p><div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px"><strong style="font-size:1.3rem;color:#34d399">$${Number(p.precio).toFixed(2)} USD</strong><a href="${href}" ${tgt} class="btn btn-pri">${btn}</a></div></article>`;
  }).join("") : `<div class="box"><p>No hay productos cargados en <strong>${esc(filtro)}</strong> aún.</p></div>`;
}

function mostrarLanding(p) {
  document.title = p.nombre + " — VitalMind Digital";
  const vh = document.getElementById("vista-principal"), vl = document.getElementById("vista-landing-producto");
  if (vh) vh.style.display = "none";
  if (vl) {
    vl.style.display = "block";
    const msg = encodeURIComponent(`Hola VitalMind Digital, consulta sobre: ${p.nombre} (SKU: ${p.sku})`);
    vl.innerHTML = `<div class="wrap" style="padding:28px 18px;max-width:1050px"><a href="./" class="btn btn-out" style="margin-bottom:18px;display:inline-block">← Volver al Catálogo</a><div class="box" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:26px"><div><img src="${esc(p.img)}" style="width:100%;border-radius:14px;max-height:420px;object-fit:cover"><div style="margin-top:10px"><span class="badge">✅ Stock: ${esc(p.stock)}</span> <span class="badge">🚚 ${esc(p.cat)}</span> <span class="badge">💵 Pago Contra Entrega</span></div></div><div><small style="color:var(--mut)">SKU: ${esc(p.sku)}</small><h1 style="margin:8px 0">${esc(p.nombre)}</h1><div style="font-size:2rem;font-weight:800;color:#34d399;margin:12px 0">$${Number(p.precio).toFixed(2)} USD</div><p style="line-height:1.6;white-space:pre-line;margin-bottom:20px">${esc(p.desc)}</p><button class="btn btn-pri" style="width:100%;padding:15px;font-size:1.1rem;margin-bottom:10px" onclick="comprarDirecto('${esc(p.id)}')">🛒 Comprar Ahora — Pago Contra Entrega</button><a href="https://wa.me{WA_CONSULTAS}?text=${msg}" target="_blank" rel="noopener noreferrer" class="btn btn-out" style="display:block;text-align:center">💬 Consultar por WhatsApp</a></div></div></div>`;
  }
}

function comprarDirecto(id) {
  const p = CATALOGO.find(x => norm(x.id) === norm(id)); if (!p) return;
  CARRITO = [{ id: p.id, sku: p.sku, nombre: p.nombre, precio: Number(p.precio), qty: 1 }];
  localStorage.setItem("vm_cart_v2", JSON.stringify(CARRITO));
  actualizarBadge(); abrirModalCarrito();
}
function actualizarBadge() { const b = document.getElementById("cart-count"); if (b) b.innerText = CARRITO.reduce((s, i) => s + i.qty, 0); }
function poblarEstados() {
  const se = document.getElementById("ord-estado"); if (!se) return;
  se.innerHTML = `<option value="">Estado...</option>` + Object.keys(ESTADOS_VE).map(e => `<option value="${e}">${e}</option>`).join("");
  se.onchange = () => { const sc = document.getElementById("ord-ciudad"); sc.innerHTML = `<option value="">Ciudad...</option>` + (ESTADOS_VE[se.value]||[]).map(c => `<option value="${c}">${c}</option>`).join(""); };
}
function abrirModalCarrito() {
  const m = document.getElementById("modal-carrito"); if (!m) return;
  const total = CARRITO.reduce((s, i) => s + i.precio * i.qty, 0);
  document.getElementById("cart-items").innerHTML = CARRITO.map(i => `<div style="display:flex;justify-content:space-between;padding:8px 0"><span>${esc(i.nombre)} (x${i.qty})</span><strong>$${(i.precio*i.qty).toFixed(2)}</strong></div>`).join("") + `<div style="text-align:right;font-size:1.2rem;margin-top:8px">Total: <strong style="color:#34d399">$${total.toFixed(2)} USD</strong></div>`;
  m.style.display = "flex";
}
function cerrarModalCarrito() { const m = document.getElementById("modal-carrito"); if (m) m.style.display = "none"; }
function confirmarPedidoContraEntrega(ev) {
  ev.preventDefault();
  const n = esc(document.getElementById("ord-nombre").value.trim()), t = esc(document.getElementById("ord-tel").value.trim()), e = esc(document.getElementById("ord-estado").value), c = esc(document.getElementById("ord-ciudad").value), d = esc(document.getElementById("ord-dir").value.trim());
  if (!n || !t || !e || !c || !d || !CARRITO.length) return alert("Completa todos los datos.");
  const it = CARRITO[0], txt = `*PEDIDO CONTRA ENTREGA — VITALMIND DIGITAL*\n• Producto: ${it.nombre} (${it.sku})\n• Total al recibir: $${(it.precio*it.qty).toFixed(2)} USD\n• Cliente: ${n} | Tel: ${t}\n• Ubicación: ${e} - ${c}\n• Dirección: ${d}`;
  window.open(`https://wa.me{WA_CONSULTAS}?text=${encodeURIComponent(txt)}`, "_blank", "noopener,noreferrer");
  cerrarModalCarrito();
}
document.addEventListener("DOMContentLoaded", iniciarTienda);
