# Guion · git 01 · Clonar y configurar

**Idea única:** clonás el repo del equipo una vez y dejás Git configurado para trabajar con él.
**Objetivo (lo que se dice en la apertura):** En este capítulo vas a dejar Git configurado y el repo del equipo en tu compu.
**Viene de:** nada (primer capítulo). Da por sabido que Git está instalado y que se usa Git Bash.
**Comandos que se muestran:** `git config --global user.name`, `user.email`, `pull.rebase false`, `git clone`,
`cd web`, `ls`, `git remote -v`, `git status` fuera del repo (falla) (todos en verificacion.sh).
**Fuentes:**
- Remoto y copia completa: A (`git clone`, "Every version of every file for the history of the project is pulled
  down", Pro Git 2.1; GitHub "Cloning a repository").
- `origin`: A ("Remoto origin") y D §1 ("Git assigns the alias `origin`").
- `user.name` y `user.email` quedan en cada commit y no son tu login: A (Pro Git 1.6 "Your Identity"; gitfaq).
- `pull.rebase false`: B y `fuentes.md` (decisión 1 del curso).
- Botones Code (GitHub) y Clone (Azure DevOps): D §1 y §2.
- Fuera de la carpeta del repo, `fatal: not a git repository`: verificacion.log.
**Regla práctica:** cada vez que abrís la terminal, entrás a la carpeta del repo antes de usar git.
**Próximo capítulo:** Tu rama y tus commits.
**Duración estimada:** 182 palabras / 2,7 = ~67 s.

## Guion con storyboard

Prompt de la terminal: `~ $` hasta el `cd web`; `web (main) $` después (Git Bash muestra la rama).

| # | Fase | Voz | Qué se ve (diagrama · terminal) | Texto en pantalla |
|---|---|---|---|---|
| 1 | Objetivo | En este capítulo vas a dejar Git configurado y el repo del equipo en tu compu. | `TituloCapitulo`: "Git y GitHub para el equipo · 01 · Clonar y configurar". | Clonar y configurar |
| 2 | Concepto | El repo del equipo vive en un remoto: GitHub en la PC, Azure DevOps en la VDI. | `Repos`: aparece solo la caja remoto, con etiqueta "GitHub · Azure DevOps". | — |
| 3 | Concepto | Clonar es bajar una copia completa, con toda la historia, a tu compu. | `Repos`: aparece el marco "Tu computadora" con repo local y carpeta de trabajo; flecha `git clone` del remoto al repo local (ámbar). | copia completa + historia |
| 4 | Demostración | Primero, una sola vez, le decís a Git quién sos. | Diagrama se atenúa; terminal en foco, prompt `~ $`. | una vez por compu |
| 5 | Demostración | git config, user name, con tu nombre. | Terminal: `git config --global user.name "Facundo Vera"` (sin salida). | — |
| 6 | Demostración | Y user email, con tu email. | Terminal: `git config --global user.email facundo.vera@equipo.dev` (sin salida). | — |
| 7 | Demostración | Es la firma que queda en cada commit. No es tu usuario para entrar. | Ficha "Facundo Vera · facundo.vera@equipo.dev" sobre una tarjeta "commit = una foto del proyecto". | firma, no login |
| 8 | Demostración | Y pull rebase false, para cuando traigas cambios de otros. | Terminal: `git config --global pull.rebase false`. | se usa en el capítulo 03 |
| 9 | Demostración | Ahora clonás. En GitHub, botón Code. En Azure DevOps, botón Clone. Copiás la URL. | Panel esquemático con los dos botones (Code / Clone) y la URL `https://github.com/equipo/web.git` resaltada. | Code · Clone |
| 10 | Demostración | git clone y la URL. Git crea la carpeta web con todo el proyecto. | Terminal: `git clone https://github.com/equipo/web.git` → `Cloning into 'web'...`. Diagrama: el repo local se llena. | — |
| 11 | Demostración | Entrás con cd web. Ahí están los archivos. | Terminal: `cd web`; prompt pasa a `web (main) $`; `ls` → `README.md`, `index.html`. | — |
| 12 | Demostración | git remote guion v muestra el remoto de tu repo. Se llama origin. | Terminal: `git remote -v` (las dos líneas `origin https://github.com/equipo/web.git`); resaltado `origin`. Diagrama: la flecha entre repo local y remoto toma la etiqueta `origin`. | origin = el remoto del que clonaste |
| 13 | Regla práctica | Cada vez que abrís la terminal, entrás a la carpeta del repo. | Terminal nueva, prompt `~ $`. | antes de usar git: cd a la carpeta |
| 14 | Regla práctica | Si no, git te contesta not a git repository. | Terminal: `git status` → `fatal: not a git repository (or any of the parent directories): .git` en rojo. | — |
| 15 | Resumen | La configuración, una vez por compu. El clone, una vez por repo. | `TarjetaResumen` con los comandos. | — |
| 16 | Resumen | Próximo capítulo: tu rama y tus commits. | Pie de la tarjeta. | Próximo: Tu rama y tus commits |

## Resumen en pantalla

| Comando | Qué hace (una línea) |
|---|---|
| `git config --global user.name "..."` | Tu nombre en cada commit |
| `git config --global user.email ...` | Tu email en cada commit |
| `git config --global pull.rebase false` | `git pull` integra con merge |
| `git clone <URL>` | Baja el repo completo y lo conecta como `origin` |
| `cd web` | Entrás a la carpeta del repo |
| `git remote -v` | Muestra a qué remoto estás conectado |

## Notas

- El `git status` que falla (frase 14) corre en `~`, antes del `cd web`. En el log está antes; en el video se
  muestra en la regla práctica, en una terminal nueva.
- En la VDI la URL de Azure DevOps puede verse como `https://<org>@dev.azure.com/<org>/<proyecto>/_git/<repo>`; no se
  muestra para no sumar detalle (D, "Trampas").
- La autenticación (iniciar sesión la primera vez) queda fuera del curso (decisión 6).
- Una terminal real muestra más que el log: progreso en clone y push, `ls` en columnas y, con `core.autocrlf=true`,
  avisos `LF will be replaced by CRLF` al hacer `git add`. Ver `curso.md`, "Lo que la terminal real muestra distinto".

## Checklist

- [x] Una sola idea, y es la del título
- [x] Solo usa conceptos de capítulos anteriores o del glosario
- [x] Cada comando mostrado está en verificacion.sh y la salida que se ve es la del log
- [x] Cada afirmación tiene fuente en investigacion/
- [x] Se entiende sin sonido (subtítulos + diagrama + terminal)
- [x] Alrededor de 60 s (hasta 75 s no es problema)
- [x] Revisión de los tres revisores aplicada (revision.md)
