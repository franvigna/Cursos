# Guion de grabación · git 02 · Tu rama y tus commits

Grabá todo seguido, en orden, con Notas de voz (o el grabador que uses). Pausa de 1-2 s entre frases.
Si te equivocás, repetí la frase completa sin cortar. Lo que digas manda: si cambiás una frase, después se ajustan
guion y subtítulos. Copiá la grabación a esta carpeta (`audio/`).

Cómo se dicen: Develop-FV "develop efe ve", Develop-MP "develop eme pe", index.html "index punto html",
los flags cortos "guion" y la letra ("git remote guion v"), los largos solo por el nombre ("git merge abort").

Total: 189 palabras, ~70 s (a 2,7 palabras por segundo; los segundos por frase son orientativos).

## Objetivo

1. (~6 s) En este capítulo vas a guardar un cambio en tu rama y subirlo al remoto.

## Concepto

2. (~6 s) En el equipo, cada uno trabaja en su rama personal. En el ejemplo, la tuya es Develop-FV.

## Demostración

3. (~5 s) git branch guion r lista las ramas del remoto. Ahí está la tuya.
4. (~5 s) Al clonar quedaste en main, la rama por defecto. Tu trabajo no va ahí.
5. (~6 s) git switch Develop-FV te cambia a tu rama. Git la crea conectada a la del remoto.
6. (~6 s) Creás una página nueva. git status la muestra como untracked: Git todavía no la sigue.
7. (~6 s) git add la pasa al staging: lo que va a entrar en el próximo commit.
8. (~6 s) git commit con un mensaje guarda una foto del proyecto. Ese código es su hash.
9. (~6 s) git status avisa que estás un commit adelante: el cambio está solo en tu compu.
10. (~5 s) git push lo sube. Tu rama local y la del remoto quedan iguales.

## Regla práctica

11. (~6 s) Antes de hacer un commit, mirá git status. La primera línea te dice en qué rama estás.
12. (~3 s) Si no es la tuya, git switch Develop-FV.

## Resumen

13. (~3 s) Switch a tu rama, add, commit y push.
14. (~3 s) Próximo capítulo: traer los cambios de un compañero.
