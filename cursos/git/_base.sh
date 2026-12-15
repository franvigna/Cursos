#!/usr/bin/env bash
# Estado de partida del curso de Git, compartido por los verificacion.sh de los capítulos (se carga después de lib.sh).
#
#   base_equipo             "GitHub" con equipo/web: main, integraciones, dev, test, prod, Develop-FV y Develop-MP
#                           (todas iguales a main; main es la rama por defecto)
#   clonar fv Develop-FV    clona equipo/web en ~/fv/web y se para en esa rama (sin mostrar nada)
#   commit_push "msj" archivo "contenido"   escribe, commitea y sube desde la carpeta actual (sin mostrar nada)
#
# Personas: lider (Líder Técnico), fv (Facundo Vera), mp (Martina Paz). Ver cursos/git/curso.md.

INDEX_INICIAL='<h1>Equipo Web</h1>
<p>Sitio del equipo.</p>'

base_equipo() {
  remoto web
  persona lider "Lider Tecnico"
  persona fv "Facundo Vera"
  persona mp "Martina Paz"
  en lider
  prep git clone https://github.com/equipo/web.git
  en lider web
  escribir README.md "# web"
  escribir index.html "$INDEX_INICIAL"
  prep git add .
  prep git commit -m "Primera versión del sitio"
  prep git push -u origin main
  local r
  for r in integraciones dev test prod Develop-FV Develop-MP; do prep git push origin "main:$r"; done
  tic
}

clonar() {
  en "$1"
  prep git clone https://github.com/equipo/web.git
  en "$1" web
  prep git switch "$2"
}

commit_push() {
  escribir "$2" "$3"
  prep git add "$2"
  prep git commit -m "$1"
  prep git push
  tic
}
