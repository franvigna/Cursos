#!/usr/bin/env bash
# Verificación de git 01 · Clonar y configurar. Correr con: npm run verificar -- git 01
source "$(dirname "$0")/../../../scripts/verificacion/lib.sh"
source "$(dirname "$0")/../_base.sh"

base_equipo

seccion "Configurar Git una vez"
en fv
cmd git config --global user.name "Facundo Vera"
cmd git config --global user.email "facundo.vera@equipo.dev"
cmd git config --global pull.rebase false

seccion "Clonar"
cmd git clone https://github.com/equipo/web.git
cmd_falla git status
cmd cd web
cmd git remote -v
cmd ls

terminar
