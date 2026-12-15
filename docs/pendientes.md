# Pendientes: dónde quedamos

Última actualización: 2026-12-15. Leer al empezar una sesión.

## Base

Lista y probada de punta a punta con `cursos/_demo/01-demo` (verificación, validador, stills, render en los dos
formatos).

## Curso de Git (`cursos/git/`)

- Temario **aprobado**: 5 capítulos con el flujo real del equipo (ramas `Develop-XX`, `git pull origin <rama>`,
  PR a `integraciones`). Ver `curso.md`.
- Investigación: `investigacion/A` a `E` y `fuentes.md`.
- Estado inicial común de las verificaciones: `cursos/git/_base.sh` (repo `equipo/web` con `main`, `integraciones`,
  `Develop-FV`, `Develop-MP`).

| Cap. | Verificación | Guion + guion de grabación | Revisión | Voz | Animación | Render |
|---|---|---|---|---|---|---|
| 01 Clonar y configurar | ok | ok | ok | - | - | - |
| 02 Tu rama y tus commits | ok | ok | ok | - | - | - |
| 03 Traer cambios | ok | ok | ok | - | - | - |
| 04 Resolver un conflicto | ok | ok | ok | - | - | - |
| 05 Pull request a integraciones | ok | ok | ok | - | - | - |

**Siguiente paso (usuario):** reescribir y grabar `NN-*/audio/guion-grabacion.md`, y copiar el audio a `audio/` de
cada capítulo. Después: transcribir y cortar (`docs/audio.md`) y animar (`scripts/animar_capitulo.py`).

**A confirmar con el usuario (antes de grabar):**
1. ¿Las ramas `Develop-XX` ya existen en el remoto (las crea el líder) o cada uno la crea? Capítulo 02, frases 3-5.
   Si cada uno la crea: `git switch -c` + `git push -u origin <rama>` y reverificar.
2. ¿Qué editor abre Git en las compus del equipo? Capítulo 03, frase 5. Si es Vim, conviene sumar
   `git config --global core.editor "code --wait"` al capítulo 01.
3. ¿Cuál es la rama por defecto del repo real (la base que propone el pull request)? Capítulo 05, frases 7 y 14.
4. Con el líder técnico: en Azure DevOps, al hacer Complete, la opción de borrar la rama de origen (borraría
   `Develop-XX`).

**Para la animación:** el capítulo 05 necesita un componente nuevo de pantalla esquemática de pull request (por ejemplo
`TarjetaPR`: base/compare, target/source, botones). El 02 y el 05 usan un candado para ramas protegidas en
`GrafoCommits`.
