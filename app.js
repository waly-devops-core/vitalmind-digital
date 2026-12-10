const ESTADOS_VE = {"DISTRITO CAPITAL":["CARACAS"],"MIRANDA":["LOS TEQUES","GUARENAS","GUATIRE","CHARALLAVE","BARUTA","CHACAO","EL HATILLO"],"CARABOBO":["VALENCIA","NAGUANAGUA","SAN DIEGO","PUERTO CABELLO"],"ZULIA":["MARACAIBO","SAN FRANCISCO","CABIMAS"],"ARAGUA":["MARACAY","TURMERO","CAGUA","LA VICTORIA"],"LARA":["BARQUISIMETO","CABUDARE"],"ANZOATEGUI":["BARCELONA","PUERTO LA CRUZ","LECHERIA"],"BOLIVAR":["PUERTO ORDAZ","CIUDAD BOLIVAR"],"TACHIRA":["SAN CRISTOBAL"],"MERIDA":["MERIDA","EL VIGIA"],"MONAGAS":["MATURIN"],"SUCRE":["CUMANA"],"FALCON":["CORO","PUNTO FIJO"],"PORTUGUESA":["ACARIGUA","GUANARE"],"BARINAS":["BARINAS"],"NUEVA ESPARTA":["PORLAMAR","PAMPATAR"],"LA GUAIRA":["LA GUAIRA","MAIQUETIA"],"YARACUY":["SAN FELIPE"],"TRUJILLO":["VALERA"],"GUARICO":["SAN JUAN DE LOS MORROS"],"APURE":["SAN FERNANDO DE APURE"],"COJEDES":["SAN CARLOS"],"DELTA AMACURO":["TUCUPITA"],"AMAZONAS":["PUERTO AYACUCHO"]};
const WA_CONSULTAS = "584120806154", IMG_RESPALDO = "assets/portada.png";
let CATALOGO = [], CARRITO = JSON.parse(localStorage.getItem("vm_cart_v2") || "[]"), GALERIA_ACTUAL = [], IDX_FOTO = 0;
const esc = s => String(s || "").replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const norm = s => String(s || "").toLowerCase().trim();

async function iniciarTienda() {
  try { const r = await fetch("./productos.json?v=" + Date.now()); CATALOGO = r.ok ? await r.json() : []; } catch(e) { CATALOGO = []; }
  actualizarBadge(); poblarEstados();
  const q = new URLSearchParams(location.search), id = q.get("producto"), cat = q.get("cat");
  const prod = id && CATALOGO.find(x => norm(x.id) === norm(id));
  if (prod) return mostrarLanding(prod);
  if (cat !== null) return mostrarCatalogo(cat);
  mostrarInicio();
}

function tarjetaHTML(p) {
  const ext = Boolean(p.url_externa);
  return `<article class="card"><div><img src="${esc(p.img)}" onerror="this.onerror=null;this.src='${IMG_RESPALDO}'" alt="${esc(p.nombre)}" style="width:100%;height:210px;object-fit:contain;background:#fff;border-radius:10px;padding:6px"><span class="badge">${esc(p.cat)} · ${ext ? "Acceso Digital" : "Stock " + esc(p.stock)}</span><h3>${esc(p.nombre)}</h3><p style="color:var(--mut);font-size:.9rem">${esc((p.desc||"").slice(0,110))}</p></div><div style="display:flex;justify-content:space-between;align-items:center;margin-top:14px;padding-top:12px;border-top:1px solid var(--bdr)"><strong style="font-size:1.25rem;color:#34d399">$${Number(p.precio).toFixed(2)} USD</strong><a href="${ext ? esc(p.url_externa) : "?producto=" + encodeURIComponent(p.id)}" ${ext ? 'target="_blank" rel="noopener noreferrer"' : ""} class="btn btn-pri">${ext ? "Acceder →" : "Ver Producto →"}</a></div></article>`;
}

function mostrarInicio() {
  document.getElementById("vista-inicio").style.display = "block";
  document.getElementById("vista-catalogo").style.display = "none";
  document.getElementById("vista-landing-producto").style.display = "none";
  const fis = CATALOGO.filter(p => !p.url_externa).slice(0, 4);
  const dig = CATALOGO.filter(p => norm(p.cat).includes("hotmart productor") || p.url_externa).slice(0, 4);
  document.getElementById("grid-destacados").innerHTML = fis.length ? fis.map(tarjetaHTML).join("") : `<div class="box" style="grid-column:1/-1"><p style="color:var(--mut)">Próximamente productos destacados.</p></div>`;
  document.getElementById("grid-ebooks-propios").innerHTML = dig.length ? dig.map(tarjetaHTML).join("") : `<div class="box" style="grid-column:1/-1"><p style="color:var(--mut)">Explora nuestros eBooks y programas digitales en Hotmart y Komvii desde el menú superior.</p></div>`;
}

function mostrarCatalogo(filtro) {
  document.getElementById("vista-inicio").style.display = "none";
  document.getElementById("vista-landing-producto").style.display = "none";
  document.getElementById("vista-catalogo").style.display = "block";
  document.getElementById("titulo-catalogo").innerText = filtro ? `Catálogo: ${filtro}` : "Catálogo Completo";
  const cats = [...new Set(CATALOGO.map(p => p.cat).filter(Boolean))];
  document.getElementById("filtros-dinamicos").innerHTML = `<a href="?cat=" class="btn btn-out">Todos (${CATALOGO.length})</a>` + cats.map(c => `<a href="?cat=${encodeURIComponent(c)}" class="btn btn-out">${esc(c)}</a>`).join("");
  const list = CATALOGO.filter(p => !filtro || norm(p.cat).includes(norm(filtro)));
  document.getElementById("grid-catalogo").innerHTML = list.length ? list.map(tarjetaHTML).join("") : `<div class="box" style="grid-column:1/-1;text-align:center"><p>No hay productos en <strong>${esc(filtro)}</strong> aún.</p></div>`;
}

function cambiarFoto(d) {
  if (!GALERIA_ACTUAL.length) return;
  IDX_FOTO = (IDX_FOTO + d + GALERIA_ACTUAL.length) % GALERIA_ACTUAL.length;
  document.getElementById("foto-principal").src = GALERIA_ACTUAL[IDX_FOTO];
}
function seleccionarFoto(i) { IDX_FOTO = i; document.getElementById("foto-principal").src = GALERIA_ACTUAL[i]; }

function mostrarLanding(p) {
  document.title = p.nombre + " — VitalMind Digital";
  document.getElementById("vista-inicio").style.display = "none";
  document.getElementById("vista-catalogo").style.display = "none";
  const vl = document.getElementById("vista-landing-producto"); vl.style.display = "block";
  GALERIA_ACTUAL = [p.img, ...(Array.isArray(p.galeria) ? p.galeria : [])].filter(Boolean); IDX_FOTO = 0;
  const nav = GALERIA_ACTUAL.length > 1 ? `<button onclick="cambiarFoto(-1)" class="btn btn-out" style="position:absolute;left:10px;top:50%;transform:translateY(-50%);background:rgba(17,24,39,.85)">◀</button><button onclick="cambiarFoto(1)" class="btn btn-out" style="position:absolute;right:10px;top:50%;transform:translateY(-50%);background:rgba(17,24,39,.85)">▶</button>` : "";
  const thumbs = GALERIA_ACTUAL.length > 1 ? `<div style="display:flex;gap:8px;margin-top:12px;overflow-x:auto">${GALERIA_ACTUAL.map((f,i) => `<img src="${esc(f)}" onerror="this.style.display='none'" onclick="seleccionarFoto(${i})" style="width:66px;height:66px;object-fit:contain;background:#fff;padding:4px;border-radius:8px;cursor:pointer;border:2px solid var(--bdr);flex-shrink:0">`).join("")}</div>` : "";
  const resumen = (p.desc || "").split("\n").filter(Boolean).slice(0, 2).join(" ");
  const msg = encodeURIComponent(`Hola VitalMind Digital, consulta sobre: ${p.nombre} (SKU: ${p.sku})`);
  vl.innerHTML = `<div class="wrap" style="padding:28px 18px;max-width:1100px"><a href="?cat=${encodeURIComponent(p.cat)}" class="btn btn-out" style="margin-bottom:18px">← Volver a ${esc(p.cat)}</a><div class="box" style="margin-bottom:20px"><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:28px;align-items:start"><div><div style="position:relative;background:#fff;border-radius:14px;padding:12px;text-align:center"><img id="foto-principal" src="${esc(GALERIA_ACTUAL[0]||IMG_RESPALDO)}" onerror="this.onerror=null;this.src='${IMG_RESPALDO}'" style="width:100%;max-height:380px;object-fit:contain">${nav}</div>${thumbs}</div><div><small style="color:var(--mut)">SKU: ${esc(p.sku)}</small><h1 style="margin:6px 0 10px;font-size:1.75rem">${esc(p.nombre)}</h1><div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px"><span class="badge" style="margin:0">✅ Stock: ${esc(p.stock)}</span><span class="badge" style="margin:0">🚚 ${esc(p.cat)}</span><span class="badge" style="margin:0">💵 Pago Contra Entrega</span></div><div style="font-size:2.1rem;font-weight:800;color:#34d399;margin:10px 0 14px">$${Number(p.precio).toFixed(2)} USD</div><p style="color:#d1d5db;line-height:1.6;margin-bottom:20px">${esc(resumen)}</p><button class="btn btn-pri" style="width:100%;padding:15px;font-size:1.05rem;margin-bottom:10px" onclick="comprarDirecto('${esc(p.id)}')">🛒 Comprar Ahora — Pago Contra Entrega</button><a href="https://wa.me{WA_CONSULTAS}?text=${msg}" target="_blank" rel="noopener noreferrer" class="btn btn-out" style="width:100%">💬 Consultar por WhatsApp</a></div></div></div><div class="box"><h2 style="margin-bottom:14px;border-bottom:1px solid var(--bdr);padding-bottom:10px">📋 Detalles y Especificaciones Completas</h2><div style="line-height:1.75;white-space:pre-line;color:#e5e7eb">${esc(p.desc)}</div></div></div>`;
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
  se.innerHTML = `<option value="">Selecciona tu Estado...</option>` + Object.keys(ESTADOS_VE).map(e => `<option value="${e}">${e}</option>`).join("");
  se.onchange = () => { const sc = document.getElementById("ord-ciudad"); sc.innerHTML = `<option value="">Selecciona tu Ciudad...</option>` + (ESTADOS_VE[se.value]||[]).map(c => `<option value="${c}">${c}</option>`).join(""); };
}
function abrirModalCarrito() {
  const m = document.getElementById("modal-carrito"); if (!m) return;
  const total = CARRITO.reduce((s, i) => s + i.precio * i.qty, 0);
  document.getElementById("cart-items").innerHTML = CARRITO.map(i => `<div style="display:flex;justify-content:space-between;padding:8px 0"><span>${esc(i.nombre)} (x${i.qty})</span><strong>$${(i.precio*i.qty).toFixed(2)}</strong></div>`).join("") + `<div style="text-align:right;font-size:1.15rem;margin-top:8px">Total Contra Entrega: <strong style="color:#34d399">$${total.toFixed(2)} USD</strong></div>`;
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


