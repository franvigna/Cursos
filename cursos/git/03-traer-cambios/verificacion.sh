#!/usr/bin/env bash
# Verificación de git 03 · Traer cambios. Correr con: npm run verificar -- git 03
source "$(dirname "$0")/../../../scripts/verificacion/lib.sh"
source "$(dirname "$0")/../_base.sh"

base_equipo
# Lo que dejó el capítulo 02: Facundo subió la página de contacto a su rama. Martina subió el pie de página a la suya.
clonar fv Develop-FV
commit_push "Agrega la página de contacto" contacto.html "<h1>Contacto</h1>"
clonar mp Develop-MP
commit_push "Agrega el pie de página" pie.html "<footer>Equipo Web</footer>"

seccion "Traer la rama de un compañero"
en fv web
cmd git pull origin Develop-MP
cmd git log --oneline -4
cmd git push

seccion "Push rechazado"
# Facundo subió un cambio a su rama desde otra máquina; en esta no lo tiene.
persona fvotra "Facundo Vera"
clonar fvotra Develop-FV
commit_push "Corrige el título de contacto" contacto.html "<h1>Contactanos</h1>"
en fv web
escribir pie.html "<footer>Equipo Web · 2026</footer>"
cmd git add pie.html
tic
cmd git commit -m "Agrega el año al pie"
cmd_falla git push
cmd git pull
cmd git push

terminar
