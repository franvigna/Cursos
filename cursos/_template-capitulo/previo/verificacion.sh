#!/usr/bin/env bash
# Verificación de [curso] [NN]: corre cada comando que se muestra, en un sandbox, y guarda la salida real en
# verificacion.log. Correr con: npm run verificar -- [curso] [NN]   (ver docs/investigacion.md, "Verificación")
source "$(dirname "$0")/../../../scripts/verificacion/lib.sh"

remoto web
persona ana "Ana"

seccion "Preparación"
en ana
cmd git clone https://github.com/equipo/web.git
en ana web

# seccion "Escena: ..."
# escribir archivo "contenido"
# cmd git status
# cmd_falla git push        (si el comando tiene que fallar)

terminar
