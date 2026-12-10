import os, shutil, json, csv, glob

dl = os.path.join(os.path.expanduser("~"), "Downloads")
dest = r"C:\Users\GERENCIA\WALY\03_FABRICA_DE_APPS\_ZONA_CONSTRUCCION\VITALMIND_DIGITAL\productos.json"
mkt_csv = r"C:\Users\GERENCIA\WALY\03_FABRICA_DE_APPS\VITALMIND_MARKETING\LINKS_CAMPANAS_VITALMIND.csv"
base = "https://waly-devops-core.github.io/vitalmind-digital/"

archivos = sorted(glob.glob(os.path.join(dl, "productos*.json")), key=os.path.getmtime, reverse=True)
if archivos:
    shutil.copy2(archivos[0], dest)
    for f in archivos: os.remove(f)
    print("1. productos.json actualizado desde Descargas.")
elif not os.path.exists(dest):
    print("ERROR: No hay productos.json nuevo en Descargas.")
    exit(1)

prods = json.load(open(dest, encoding="utf-8"))
with open(mkt_csv, "w", newline="", encoding="utf-8-sig") as f:
    w = csv.writer(f)
    w.writerow(["#", "Mercado", "SKU", "Producto", "Precio_USD", "Landing_Directa", "Instagram", "Facebook", "YouTube", "TikTok", "WhatsApp"])
    for i, p in enumerate(prods, 1):
        u = f"{base}?producto={p['id']}"
        w.writerow([i, p.get("cat",""), p.get("sku",""), p.get("nombre",""), p.get("precio",""), u, f"{u}&utm_source=instagram", f"{u}&utm_source=facebook", f"{u}&utm_source=youtube", f"{u}&utm_source=tiktok", f"{u}&utm_source=whatsapp"])
print(f"2. Inventario de {len(prods)} enlaces UTM guardado en Waly Marketing.")

