#!/usr/bin/env bash
# Verificación de git 04 · Resolver un conflicto. Correr con: npm run verificar -- git 04
source "$(dirname "$0")/../../../scripts/verificacion/lib.sh"
source "$(dirname "$0")/../_base.sh"

base_equipo
# Los dos cambiaron la misma línea de index.html, cada uno en su rama.
clonar mp Develop-MP
commit_push "Cambia el título a Bienvenidos" index.html '<h1>Bienvenidos al equipo</h1>
<p>Sitio del equipo.</p>'
clonar fv Develop-FV
commit_push "Cambia el título a Inicio" index.html '<h1>Equipo Web · Inicio</h1>
<p>Sitio del equipo.</p>'

seccion "Aparece el conflicto"
en fv web
cmd_falla git pull origin Develop-MP
cmd git status
cmd cat index.html

seccion "Salida de emergencia"
cmd git merge --abort
cmd git status

seccion "Resolver"
cmd_falla git pull origin Develop-MP
escribir index.html '<h1>Bienvenidos al equipo</h1>
<p>Sitio del equipo.</p>'
cmd cat index.html
cmd git add index.html
cmd git commit -m "Resuelve conflicto con Develop-MP"
cmd git push

terminar
