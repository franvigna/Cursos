# Investigación y verificación

En un curso para el equipo, un error técnico cuesta más que un capítulo aburrido: la gente lo va a repetir. Por eso
hay dos controles independientes: **fuentes** para lo que se dice y **verificación** para lo que se muestra.

## Fuentes

- **Solo fuentes primarias:** documentación oficial de la herramienta (en Git: git-scm.com/docs y el libro Pro Git;
  en GitHub: docs.github.com), notas de versión y, si hace falta, el código fuente. Blogs, Stack Overflow y videos
  sirven para encontrar preguntas, nunca como fuente.
- Cada nota de `cursos/<curso>/investigacion/` lleva por afirmación: la URL exacta con la sección, y una cita
  textual corta cuando es una definición. Lo que no se encontró se marca **SIN FUENTE** y no entra al guion (o entra
  como recomendación del equipo, dicho así).
- Cada nota cierra con **Simplificaciones seguras** (qué se puede decir simplificado sin que sea falso) y **Trampas**
  (lo que se suele decir y está mal).
- Las **versiones importan**: anotar desde qué versión vale algo y qué versión usa el equipo. Las diferencias entre
  la documentación y lo que hace la máquina real se resuelven con la verificación.
- `fuentes.md` del curso junta las URL usadas y las contradicciones entre fuentes, con la decisión tomada.

## Verificación de comandos

Cada capítulo tiene `verificacion.sh`, que usa `scripts/verificacion/lib.sh`:

| Función | Qué hace |
|---|---|
| `remoto web` | Crea "GitHub": un repo bare local que responde en `https://github.com/equipo/web.git` (vía `url.insteadOf`) |
| `persona ana "Ana"` | Carpeta de trabajo de una persona; sus commits salen con su nombre |
| `en ana [web]` | Se para en esa carpeta |
| `seccion "Escena"` | Separador en el log |
| `cmd ...` | Comando que TIENE que andar: guarda `$ comando` y su salida real |
| `cmd_falla ...` | Comando que TIENE que fallar (push rechazado, conflicto): si anda, la verificación falla |
| `prep ...` | Preparación que no se ve en el video (no va al log) |
| `escribir archivo texto` | Lo que en el video se hace en el editor |
| `tic` | Avanza el reloj un minuto (commits en orden y con fecha distinta) |
| `terminar` | Cierra el log y borra el sandbox |

- **Configuración aislada:** ni la config global del usuario ni la del sistema cambian la salida. Se fijan
  `init.defaultBranch=main`, `pull.rebase=false` (decisión del curso de Git) y salida en inglés (`LC_ALL=C`).
- **Reproducible:** autores y fechas fijas, así que los hashes son siempre los mismos; el hash que se ve en pantalla
  sale del log.
- **Rutas normalizadas:** la ruta del sandbox se reemplaza por `https://github.com/...` y `~`.
- `npm run verificar -- <curso> [NN]` corre el script (con Git Bash en Windows) y genera `verificacion.json`, que leen
  la terminal (`crearSalidas` en `assets/verificacion.ts`) y el validador (E08).
