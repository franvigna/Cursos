#!/usr/bin/env bash
# Capítulo demo: prueba la base (verificación, terminal, diagramas, dos formatos). No es contenido de un curso.
source "$(dirname "$0")/../../../scripts/verificacion/lib.sh"

remoto web
persona ana "Ana"

seccion "Clonar"
en ana
cmd git clone https://github.com/equipo/web.git
en ana web

seccion "Primer commit"
escribir index.html "<h1>Hola</h1>"
cmd git status --short
cmd git add index.html
cmd git commit -m "Agrega la portada"
cmd git push origin main
cmd git log --oneline

terminar
