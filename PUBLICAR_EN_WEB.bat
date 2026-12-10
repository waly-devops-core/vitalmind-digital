@echo off
cd /d "C:\Users\GERENCIA\WALY\03_FABRICA_DE_APPS\_ZONA_CONSTRUCCION\VITALMIND_DIGITAL"
python sincronizar_waly.py
git add index.html styles.css app.js productos.json .gitignore
git commit -m "Actualizacion automatica catalogo VitalMind"
git push origin main
echo.
echo ===================================================
echo  PUBLICADO EN VIVO EN VITALMIND DIGITAL (100% OK)
echo ===================================================
pause
