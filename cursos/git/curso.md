# Git y GitHub para el equipo

**Público:** el equipo de desarrollo y quien necesite colaborar en los repos. Saben programar; usaron poco Git o lo
usan "de memoria" sin entender qué pasa.
**Objetivo:** trabajar en equipo sobre GitHub sin pisarse ni romper `main`: clonar, guardar y subir cambios, traer
los de los demás, trabajar en ramas, integrar en una rama intermedia, resolver conflictos y abrir pull requests.
**Formato:** capítulos de ~1 minuto, una idea por capítulo, desktop (1920x1080) y mobile (1080x1920).
**Tono:** rioplatense profesional (voseo, sin jerga ni chistes); términos técnicos en inglés.
**Versión de referencia:** Git 2.53 (Git for Windows). Todo comando se verifica con `npm run verificar -- git <NN>`.

## Temario

El orden manda: cada capítulo usa solo lo que se vio en los anteriores. Estado: **propuesta, esperando OK**.

| # | Capítulo | Idea única | Comandos / conceptos | Estado |
|---|---|---|---|---|
| 01 | Git y GitHub | Git guarda la historia en tu compu; GitHub guarda la copia compartida del equipo | commit (foto), repositorio, local vs remoto | propuesto |
| 02 | Configurar Git una vez | Tu firma en cada commit y cómo se integran los cambios al traerlos | `git config --global user.name / user.email / pull.rebase false` | propuesto |
| 03 | Clonar un repo de GitHub | Clonar baja el repo completo y deja conectado `origin` | botón Code, `git clone`, `git remote -v` | propuesto |
| 04 | Guardar un cambio | Elegís qué entra (staging) y lo guardás (commit) | `git status`, `git add`, `git commit -m`, `git log --oneline` | propuesto |
| 05 | Subir tus cambios | push manda tus commits a GitHub | `git push`, `origin/main` | propuesto |
| 06 | Traer los cambios del equipo | pull trae e integra en la rama en la que estás | `git pull`, `git fetch`, `git pull origin main` | propuesto |
| 07 | Push rechazado | Si alguien subió antes, primero traés y después subís | `! [rejected]`, `git pull` + `git push`, nunca `--force` | propuesto |
| 08 | Qué es una rama | Una rama es un puntero a un commit; HEAD es dónde estás | `git branch`, HEAD | propuesto |
| 09 | Crear y publicar una rama | Trabajás aparte sin tocar `main` | `git switch -c`, `git switch`, `git push -u origin` | propuesto |
| 10 | Integrar con merge | Te parás en la rama que recibe y traés la otra | `git merge`, fast-forward, commit de merge | propuesto |
| 11 | Dos personas en paralelo | Cada uno en su rama, todo se junta en la rama de integración antes de `main` | `feature/*` → `develop` → `main` | propuesto |
| 12 | Mantener tu rama al día | Traés lo nuevo de la integración a tu rama, seguido | `git pull origin develop` parado en tu rama | propuesto |
| 13 | Por qué aparece un conflicto | Dos cambios en las mismas líneas: Git no elige por vos | `CONFLICT`, `git status`, marcadores `<<<<<<<` `=======` `>>>>>>>` | propuesto |
| 14 | Resolver un conflicto | Editás, sacás los marcadores, `add` y `commit` | `git add`, `git commit`, `git merge --abort` | propuesto |
| 15 | Pull requests | Pedís integrar tu rama; alguien revisa y se hace el merge en GitHub | base y compare, revisión, Merge pull request, ramas protegidas | propuesto |

## Glosario

| Término | Cómo se dice | Qué es (una línea) |
|---|---|---|
| repositorio (repo) | "el repo" | El proyecto con toda su historia |
| commit | "hacer un commit" | Una foto del proyecto con autor, mensaje y el commit anterior; se identifica con un hash |
| hash | "el hash" | El código único de un commit (`49717a6`) |
| carpeta de trabajo | "tu carpeta de trabajo" | Los archivos que ves y editás |
| staging | "el staging" | Lo que va a entrar en el próximo commit |
| repositorio local | "tu repo local" | La historia completa en tu compu |
| remoto | "el remoto" | Otra copia del repo; la del equipo está en GitHub |
| origin | "origin" | El nombre que Git le pone al remoto del que clonaste |
| origin/main | "origin barra main" | Lo último que sabés de `main` en GitHub (se actualiza con fetch o pull) |
| rama (branch) | "rama" en la voz, `branch` en comandos | Un puntero a un commit que avanza con cada commit nuevo |
| HEAD | "HEAD" | La rama en la que estás parado |
| merge | "hacer merge", "integrar" | Juntar la historia de otra rama en la actual |
| fast-forward | "fast-forward" | Merge sin commit nuevo: la rama solo avanza |
| conflicto | "conflicto" | Dos cambios en las mismas líneas; lo resolvés vos |
| rama de integración | "develop" | Donde se juntan las ramas de todos antes de pasar a `main` |
| pull request (PR) | "pull request" | Pedido en GitHub para integrar una rama en otra, con revisión |

## Decisiones del curso

1. **`pull.rebase false` para todo el equipo** (capítulo 02): `git pull` siempre hace fetch + merge. Sin esa
   configuración, Git 2.33.1+ frena cuando las historias divergieron. Fuente y contradicciones en
   `investigacion/fuentes.md`.
2. **`git switch`** para cambiar y crear ramas (moderno, ya no experimental). `git checkout -b` se menciona una vez.
3. **Rama principal `main`** (la que crea GitHub).
4. **Rama de integración `develop`** (nombre de Pro Git 3.4) y ramas de trabajo `feature/<tema>`. Es la convención
   del equipo y se presenta así.
5. **Sin rebase ni `--force`** en este curso: lo básico para trabajar en equipo sin perder trabajo.
6. **HTTPS** para clonar (la URL del botón Code). La autenticación (token o credential manager) queda fuera del
   curso; se resuelve una vez con cada persona.

## Fuentes

Ver `investigacion/fuentes.md`. Ninguna afirmación entra a un guion sin fuente.
