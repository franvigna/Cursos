#!/usr/bin/env bash
# Entorno de verificación de un capítulo (docs/investigacion.md, "Verificación").
#
# Cada cursos/<curso>/NN-slug/verificacion.sh hace:   source "$(dirname "$0")/../../../scripts/verificacion/lib.sh"
# y después usa estas funciones. Todo corre en una carpeta temporal, con configuración de Git aislada y fechas fijas
# (hashes reproducibles). La salida REAL de cada comando queda en verificacion.log, al lado del script; de ahí la
# lee la Terminal del video (npm run verificar la pasa a verificacion.json).
#
#   remoto web              crea "GitHub": un repo bare que responde en https://github.com/equipo/web.git
#   persona ana "Ana"       crea la carpeta de trabajo de Ana (~/ana) con su nombre y email
#   en ana [web]            se para en la carpeta de Ana (o en ~/ana/web)
#   seccion "Escena 2"      separador en el log (no es un comando)
#   cmd git status          corre un comando que TIENE que andar y guarda "$ comando" + salida
#   cmd_falla git push      corre un comando que TIENE que fallar (push rechazado, conflicto) y guarda su salida
#   prep git commit ...     paso de preparación que no se muestra: no va al log, pero si falla corta todo
#   escribir archivo texto  crea o reemplaza un archivo (lo que en el video se hace en el editor)
#   tic                     avanza el reloj un minuto (commits con fechas distintas, en orden)
#   terminar                cierra el log y borra la carpeta temporal

set -uo pipefail

_DIR_CAP="$(cd "$(dirname "${BASH_SOURCE[1]}")" && pwd)"
LOG="$_DIR_CAP/verificacion.log"
SANDBOX="$(mktemp -d)"
_MIN=0

if command -v cygpath >/dev/null 2>&1; then _SB_WIN="$(cygpath -m "$SANDBOX")"; else _SB_WIN="$SANDBOX"; fi

# Configuración aislada: ni la del usuario ni la del sistema cambian lo que se ve.
export GIT_CONFIG_GLOBAL="$SANDBOX/.gitconfig"
export GIT_CONFIG_NOSYSTEM=1
export LC_ALL=C LANG=C
export GIT_EDITOR=true
export GIT_TERMINAL_PROMPT=0
unset GIT_DIR GIT_WORK_TREE
git config --global init.defaultBranch main
git config --global core.autocrlf false
git config --global color.ui false
git config --global advice.detachedHead false
# Lo que recomienda el curso como configuración inicial del equipo (cursos/git/curso.md): pull hace merge.
git config --global pull.rebase false
git config --global url."file://$_SB_WIN/github/".insteadOf "https://github.com/"
mkdir -p "$SANDBOX/github/equipo"

_fecha() { printf '2026-03-02T09:%02d:00-03:00' "$_MIN"; }
tic() { _MIN=$((_MIN + 1)); export GIT_AUTHOR_DATE="$(_fecha)" GIT_COMMITTER_DATE="$(_fecha)"; }
tic

# Las rutas del sandbox se muestran como las vería alguien del equipo.
_normalizar() {
  sed -e "s#file://$_SB_WIN/github/#https://github.com/#g" \
      -e "s#$_SB_WIN/github/#https://github.com/#g" \
      -e "s#$SANDBOX/github/#https://github.com/#g" \
      -e "s#$_SB_WIN/\([a-z]*\)#~#g" \
      -e "s#$SANDBOX/\([a-z]*\)#~#g"
}

: > "$LOG"
echo "# verificacion $(basename "$_DIR_CAP") · $(git --version)" >> "$LOG"

remoto() { git init -q --bare -b main "$SANDBOX/github/equipo/$1.git"; }

persona() {
  mkdir -p "$SANDBOX/$1"
  export _NOMBRE_$1="$2"
}

en() {
  cd "$SANDBOX/$1${2:+/$2}" || { echo "verificacion: no existe $1/${2:-}" >&2; exit 1; }
  local quien="${1}"
  local var="_NOMBRE_$quien"
  export GIT_AUTHOR_NAME="${!var:-$quien}" GIT_COMMITTER_NAME="${!var:-$quien}"
  export GIT_AUTHOR_EMAIL="$quien@equipo.dev" GIT_COMMITTER_EMAIL="$quien@equipo.dev"
}

seccion() { printf '## %s\n' "$*" >> "$LOG"; }

# El comando como lo tipearía una persona: con comillas donde hacen falta.
_mostrar() {
  local out="" a
  for a in "$@"; do
    if [[ -z "$a" || "$a" =~ [[:space:]\'\"\<\>\|\&\;\$\*\(\)] ]]; then out+="\"${a//\"/\\\"}\" "; else out+="$a "; fi
  done
  printf '%s' "${out% }"
}

_correr() {
  local esperado="$1"; shift
  local tmp="$SANDBOX/.salida"
  printf '$ %s\n' "$(_mostrar "$@")" >> "$LOG"
  "$@" > "$tmp" 2>&1
  local rc=$?
  _normalizar < "$tmp" >> "$LOG"
  [ "$rc" -ne 0 ] && printf '[exit %d]\n' "$rc" >> "$LOG"
  if [ "$esperado" = ok ] && [ "$rc" -ne 0 ]; then
    echo "verificacion: FALLÓ (y tenía que andar): $*" >&2; cat "$tmp" >&2; exit 1
  fi
  if [ "$esperado" = falla ] && [ "$rc" -eq 0 ]; then
    echo "verificacion: ANDUVO (y tenía que fallar): $*" >&2; exit 1
  fi
  return 0
}

cmd() { _correr ok "$@"; }
cmd_falla() { _correr falla "$@"; }

prep() {
  "$@" > "$SANDBOX/.prep" 2>&1 || { echo "verificacion: falló la preparación: $*" >&2; cat "$SANDBOX/.prep" >&2; exit 1; }
}

escribir() {
  mkdir -p "$(dirname "$1")"
  printf '%s\n' "$2" > "$1"
}

terminar() {
  echo "# fin" >> "$LOG"
  cd / && rm -rf "$SANDBOX"
  echo "OK: $(grep -c '^\$ ' "$LOG") comandos verificados -> $LOG"
}
