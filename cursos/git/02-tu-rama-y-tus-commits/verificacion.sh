#!/usr/bin/env bash
# Verificación de git 02 · Tu rama y tus commits. Correr con: npm run verificar -- git 02
source "$(dirname "$0")/../../../scripts/verificacion/lib.sh"
source "$(dirname "$0")/../_base.sh"

base_equipo
en fv
prep git clone https://github.com/equipo/web.git
en fv web

seccion "Tu rama ya está en el remoto"
cmd git branch -r
cmd git switch Develop-FV

seccion "Guardar un cambio"
escribir contacto.html "<h1>Contacto</h1>"
cmd git status
cmd git add contacto.html
cmd git status
cmd git commit -m "Agrega la página de contacto"
cmd git status

seccion "Subir"
cmd git push
cmd git status

terminar
