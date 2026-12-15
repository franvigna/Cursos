# Guion de grabación · git 03 · Traer cambios

Grabá todo seguido, en orden, con Notas de voz (o el grabador que uses). Pausa de 1-2 s entre frases.
Si te equivocás, repetí la frase completa sin cortar. Lo que digas manda: si cambiás una frase, después se ajustan
guion y subtítulos. Copiá la grabación a esta carpeta (`audio/`).

Cómo se dicen: Develop-FV "develop efe ve", Develop-MP "develop eme pe", index.html "index punto html",
los flags cortos "guion" y la letra ("git remote guion v"), los largos solo por el nombre ("git merge abort").

Total: 180 palabras, ~67 s (a 2,7 palabras por segundo; los segundos por frase son orientativos).

## Objetivo

1. (~5 s) En este capítulo vas a traer a tu rama los cambios de un compañero.

## Concepto

2. (~5 s) Martina subió el pie de página a su rama, Develop-MP. Vos no lo tenés.
3. (~6 s) git pull origin y una rama trae esa rama del remoto y la integra en la tuya.

## Demostración

4. (~3 s) Parado en Develop-FV: git pull origin Develop-MP.
5. (~6 s) Se abre tu editor con el mensaje del merge ya escrito. Lo guardás y lo cerrás.
6. (~5 s) Git termina el merge. El pie de Martina ya está en tu rama.
7. (~6 s) En git log oneline: el commit de Martina, el tuyo, y arriba el merge que los junta.
8. (~4 s) Con git push, tu rama en el remoto queda con todo.

## Regla práctica

9. (~6 s) Si te rechazan un push, es que en el remoto hay commits que vos no tenés.
10. (~5 s) Hacés git pull, que trae lo nuevo de tu rama, y después git push.
11. (~4 s) Nunca uses git push force: pisás commits que están en el remoto.

## Resumen

12. (~6 s) git pull origin y una rama, para traer la de un compañero. git pull, para la tuya.
13. (~4 s) Próximo capítulo: resolver un conflicto, cuando dos cambios tocan la misma línea.
