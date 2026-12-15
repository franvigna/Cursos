#!/usr/bin/env bash
# Verificación de git 05 · Pull request a integraciones. Correr con: npm run verificar -- git 05
source "$(dirname "$0")/../../../scripts/verificacion/lib.sh"
source "$(dirname "$0")/../_base.sh"

base_equipo
# Martina ya integró su rama: el líder técnico aceptó su pull request.
clonar mp Develop-MP
commit_push "Agrega la página de servicios" servicios.html "<h1>Servicios</h1>"

seccion "Tu rama, arriba y al día"
clonar fv Develop-FV
escribir formulario.html "<form>Escribinos</form>"
prep git add formulario.html
cmd git commit -m "Agrega el formulario de contacto"
cmd git push
cmd git status

seccion "Después del merge"
# El líder técnico hace merge del pull request en integraciones (como el botón Merge pull request: --no-ff).
# Los mensajes son del ejemplo: el texto exacto que pone GitHub o Azure DevOps no tiene fuente en investigacion/.
en lider web
prep git fetch
prep git switch integraciones
prep git merge --no-ff origin/Develop-MP -m "Integra Develop-MP (pull request 1)"
tic
prep git merge --no-ff origin/Develop-FV -m "Integra Develop-FV (pull request 2)"
prep git push
en fv web
tic
cmd git pull origin integraciones
cmd git log --oneline -5

terminar
