# Git y GitHub para el equipo

**Público:** el equipo de desarrollo. Saben programar; usaron poco Git o lo usan "de memoria" sin entender qué pasa.
**Objetivo:** trabajar en equipo sin pisarse: clonar el repo, trabajar en tu rama personal, traer los cambios de un
compañero, resolver un conflicto y pedir la integración con un pull request a `integraciones`.
**Formato:** 5 capítulos de ~1 minuto, una idea por capítulo, desktop (1920x1080) y mobile (1080x1920).
**Tono:** rioplatense profesional (voseo, sin jerga ni chistes); términos técnicos en inglés.
**Versión de referencia:** Git 2.53 (Git for Windows). Todo comando se verifica con `npm run verificar -- git <NN>`.

## Cómo trabaja el equipo (lo que el curso enseña)

```
Develop-FV ──┐   git pull origin Develop-MP   (cada uno trae lo del otro a su rama)
Develop-MP ──┤
             └──► PR ──► integraciones ──► dev ──► test ──► prod
                          (líder técnico)   (ramas protegidas: no se hace push directo)
```

- Cada persona tiene su rama `Develop-<iniciales>` (ej. `Develop-FV`), que crea el líder técnico, y trabaja solo ahí.
- Para juntar trabajo con un compañero: `git pull origin Develop-MP` parado en tu rama, y `git push`.
- Para integrar: pull request de tu rama a `integraciones`. El líder técnico lo revisa y hace los pasajes a `dev`,
  `test` y `prod`. Esas ramas están protegidas.
- En la PC local se trabaja con GitHub; en la VDI, con Azure DevOps (Azure Repos). Los comandos de Git son los mismos;
  cambia la URL del remoto y la pantalla del pull request.

## Temario

El orden manda: cada capítulo usa solo lo que se vio en los anteriores. Estado: **aprobado (5 capítulos)**.

| # | Capítulo | Idea única | Comandos / conceptos | Estado |
|---|---|---|---|---|
| 01 | Clonar y configurar | El remoto es la copia del equipo; clonás una vez y dejás Git configurado | `git config --global user.name / user.email / pull.rebase false`, `git clone`, `git remote -v` | guion |
| 02 | Tu rama y tus commits | Trabajás solo en tu rama: guardás con commit y subís con push | `git switch Develop-FV`, `git status`, `git add`, `git commit -m`, `git push` | guion |
| 03 | Traer cambios | pull trae e integra en la rama en la que estás: la tuya o la de un compañero | `git pull`, `git pull origin Develop-MP`, push rechazado → pull + push | guion |
| 04 | Resolver un conflicto | Dos cambios en las mismas líneas: Git no elige por vos | `CONFLICT`, marcadores, `git add`, `git commit`, `git merge --abort` | guion |
| 05 | Pull request a integraciones | Pedís integrar tu rama; el líder técnico revisa y hace el merge | PR (base `integraciones`, compare `Develop-FV`), ramas protegidas, `git pull origin integraciones` | guion |

## Glosario

| Término | Cómo se dice | Qué es (una línea) |
|---|---|---|
| repositorio (repo) | "el repo" | El proyecto con toda su historia |
| commit | "hacer un commit" | Una foto del proyecto con autor, mensaje y el commit anterior; se identifica con un hash |
| hash | "el hash" | El código único de un commit (`49717a6`) |
| untracked | "untracked" | Archivo nuevo que Git todavía no sigue (aparece en `git status`) |
| staging | "el staging" | Lo que va a entrar en el próximo commit |
| repositorio local | "tu repo local" | La historia completa en tu compu |
| remoto | "el remoto" | La copia del repo del equipo: GitHub en la PC, Azure DevOps en la VDI |
| origin | "origin" | El nombre que Git le pone al remoto del que clonaste |
| rama (branch) | "rama" en la voz, `branch` en comandos | Una línea de trabajo; avanza con cada commit nuevo |
| `main` | "main" | La rama por defecto: en la que quedás al clonar. No se trabaja ahí |
| HEAD | "HEAD" | Dónde estás parado: tu rama actual (Git Bash la muestra en el prompt) |
| rama personal | "tu rama", "`Develop-FV`" | `Develop-<iniciales>`: donde trabaja cada uno |
| `integraciones` | "integraciones" | La rama donde se junta el trabajo de todos; la maneja el líder técnico |
| rama protegida | "rama protegida" | No acepta push directo: los cambios entran por pull request (`integraciones`, `dev`, `test`, `prod`) |
| merge | "hacer merge", "integrar" | Juntar la historia de otra rama en la actual |
| fast-forward | "fast-forward" | Merge sin commit nuevo: tu rama solo avanza porque no tenía nada distinto |
| conflicto | "conflicto" | Dos cambios en las mismas líneas; lo resolvés vos |
| marcadores | "los marcadores" | `<<<<<<<`, `=======` y `>>>>>>>`: las líneas que Git agrega en un conflicto |
| pull request (PR) | "pull request" (nunca "PR" en la voz) | Pedido para integrar tu rama en otra, con revisión |
| base y compare | "base", "compare" | En GitHub: base es el destino del pull request, compare es tu rama (Azure DevOps: target y source) |
| compu | "tu compu" | Tu máquina local. "PC" solo cuando se opone a la VDI |

Verbos: "hacer un commit" (no "commitear"), "hacer el merge" (no "mergear"), "subir" para push, "traer" para pull.

## Lo que la terminal real muestra distinto

El log de verificación se captura sin terminal interactiva. En la compu de cada uno, además, aparece: el editor con
el mensaje del merge al hacer `git pull` (capítulo 03), líneas de progreso en clone, push y pull, `ls` en columnas,
y con `core.autocrlf=true` (lo que trae Git for Windows) un aviso `LF will be replaced by CRLF` al hacer `git add`.
Ninguna cambia lo que se enseña. El curso usa Git Bash (el prompt muestra la rama); en PowerShell el prompt no la muestra.

## Decisiones del curso

1. **`pull.rebase false` para todo el equipo** (capítulo 01): `git pull` siempre hace fetch + merge. Sin esa
   configuración, Git 2.33.1+ frena cuando las historias divergieron. Fuente y contradicciones en
   `investigacion/fuentes.md`.
2. **`git switch`** para cambiar de rama (ya no experimental desde Git 2.51). Si tu rama existe en el remoto,
   `git switch Develop-FV` crea la local conectada a `origin/Develop-FV` (`--guess`, comportamiento por defecto).
3. **Ramas personales `Develop-<iniciales>` + `integraciones`**, el flujo real del equipo. `integraciones`, `dev`,
   `test` y `prod` están protegidas; los pasajes entre ambientes los hace el líder técnico y no entran al curso.
4. **`git pull origin <rama>`** para traer la rama de un compañero (o `integraciones`) a la tuya: integra esa rama
   en la rama en la que estás parado.
5. **Sin rebase ni `--force`**: lo básico para trabajar en equipo sin perder trabajo.
6. **HTTPS** para clonar (la URL del botón Code en GitHub o Clone en Azure DevOps). La autenticación (token o
   credential manager) queda fuera del curso; se resuelve una vez con cada persona.
7. **GitHub y Azure DevOps**: los ejemplos usan GitHub; donde la pantalla cambia (clonar, pull request), se dice
   cómo se llama en Azure DevOps.
8. **Cada capítulo es un ejemplo independiente:** su verificación arranca de `_base.sh`, así que los hashes no
   siguen de un capítulo al otro. Los diagramas solo rotulan hashes donde la idea lo necesita (capítulo 02).
9. **Personajes del ejemplo:** Facundo Vera (`Develop-FV`) y Martina Paz (`Develop-MP`), repo `equipo/web`.

## Fuentes

Ver `investigacion/fuentes.md`. Ninguna afirmación entra a un guion sin fuente.
