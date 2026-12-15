# Guion de grabación · git 04 · Resolver un conflicto

Grabá todo seguido, en orden, con Notas de voz (o el grabador que uses). Pausa de 1-2 s entre frases.
Si te equivocás, repetí la frase completa sin cortar. Lo que digas manda: si cambiás una frase, después se ajustan
guion y subtítulos. Copiá la grabación a esta carpeta (`audio/`).

Cómo se dicen: Develop-FV "develop efe ve", Develop-MP "develop eme pe", index.html "index punto html",
los flags cortos "guion" y la letra ("git remote guion v"), los largos solo por el nombre ("git merge abort").

Total: 199 palabras, ~74 s (a 2,7 palabras por segundo; los segundos por frase son orientativos).

## Objetivo

1. (~5 s) En este capítulo vas a resolver un conflicto sin perder el trabajo de nadie.

## Concepto

2. (~6 s) Vos y Martina cambiaron la misma línea, el título de index.html, cada uno en su rama.
3. (~5 s) Git no puede elegir cuál queda. Eso es un conflicto, y lo decidís vos.

## Demostración

4. (~4 s) git pull origin Develop-MP. Git avisa que hay un conflicto en index.html.
5. (~4 s) El merge quedó a medias. git status lo confirma: both modified.
6. (~3 s) Mirás el archivo: Git marcó las dos versiones.
7. (~6 s) Arriba, donde dice HEAD, lo de tu rama. Abajo de los iguales, lo que estás trayendo.
8. (~6 s) En tu editor dejás lo que tiene que quedar: una versión, la otra o las dos combinadas.
9. (~3 s) Y borrás las tres líneas de marcadores.
10. (~4 s) git add index.html le avisa a Git que el conflicto está resuelto.
11. (~5 s) git commit cierra el merge, y git push lo sube a tu rama.

## Regla práctica

12. (~4 s) Si en el momento del conflicto no sabés qué dejar, no adivines.
13. (~5 s) git merge abort cancela el merge y deja tu rama como estaba antes.
14. (~3 s) Lo hablás con tu compañero y repetís el pull.

## Resumen

15. (~5 s) Editás, sacás los marcadores, add, commit y push. Y si dudás, git merge abort.
16. (~4 s) Próximo capítulo: llevar tu trabajo a integraciones con un pull request.
