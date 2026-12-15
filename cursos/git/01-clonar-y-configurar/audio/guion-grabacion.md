# Guion de grabación · git 01 · Clonar y configurar

Grabá todo seguido, en orden, con Notas de voz (o el grabador que uses). Pausa de 1-2 s entre frases.
Si te equivocás, repetí la frase completa sin cortar. Lo que digas manda: si cambiás una frase, después se ajustan
guion y subtítulos. Copiá la grabación a esta carpeta (`audio/`).

Cómo se dicen: Develop-FV "develop efe ve", Develop-MP "develop eme pe", index.html "index punto html",
los flags cortos "guion" y la letra ("git remote guion v"), los largos solo por el nombre ("git merge abort").

Total: 182 palabras, ~67 s (a 2,7 palabras por segundo; los segundos por frase son orientativos).

## Objetivo

1. (~6 s) En este capítulo vas a dejar Git configurado y el repo del equipo en tu compu.

## Concepto

2. (~6 s) El repo del equipo vive en un remoto: GitHub en la PC, Azure DevOps en la VDI.
3. (~5 s) Clonar es bajar una copia completa, con toda la historia, a tu compu.

## Demostración

4. (~4 s) Primero, una sola vez, le decís a Git quién sos.
5. (~3 s) git config, user name, con tu nombre.
6. (~2 s) Y user email, con tu email.
7. (~5 s) Es la firma que queda en cada commit. No es tu usuario para entrar.
8. (~4 s) Y pull rebase false, para cuando traigas cambios de otros.
9. (~5 s) Ahora clonás. En GitHub, botón Code. En Azure DevOps, botón Clone. Copiás la URL.
10. (~5 s) git clone y la URL. Git crea la carpeta web con todo el proyecto.
11. (~3 s) Entrás con cd web. Ahí están los archivos.
12. (~5 s) git remote guion v muestra el remoto de tu repo. Se llama origin.

## Regla práctica

13. (~4 s) Cada vez que abrís la terminal, entrás a la carpeta del repo.
14. (~3 s) Si no, git te contesta not a git repository.

## Resumen

15. (~4 s) La configuración, una vez por compu. El clone, una vez por repo.
16. (~3 s) Próximo capítulo: tu rama y tus commits.
