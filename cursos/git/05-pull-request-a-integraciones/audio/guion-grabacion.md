# Guion de grabación · git 05 · Pull request a integraciones

Grabá todo seguido, en orden, con Notas de voz (o el grabador que uses). Pausa de 1-2 s entre frases.
Si te equivocás, repetí la frase completa sin cortar. Lo que digas manda: si cambiás una frase, después se ajustan
guion y subtítulos. Copiá la grabación a esta carpeta (`audio/`).

Cómo se dicen: Develop-FV "develop efe ve", Develop-MP "develop eme pe", index.html "index punto html",
los flags cortos "guion" y la letra ("git remote guion v"), los largos solo por el nombre ("git merge abort").

Total: 202 palabras, ~75 s (a 2,7 palabras por segundo; los segundos por frase son orientativos).

## Objetivo

1. (~5 s) En este capítulo vas a llevar tu trabajo a integraciones con un pull request.

## Concepto

2. (~5 s) integraciones está protegida: no acepta push directo. Se entra con un pull request.
3. (~6 s) Un pull request es un pedido para llevar los commits de tu rama a integraciones, con revisión.

## Demostración

4. (~2 s) Primero, tu rama arriba: git push.
5. (~5 s) git status confirma que tu rama está al día con la del remoto.
6. (~3 s) En GitHub aparece el botón Compare and pull request.
7. (~5 s) Base es el destino: la cambiás a integraciones. Compare es tu rama, Develop-FV.
8. (~6 s) En Azure DevOps aparece Create a pull request, y las ramas se llaman target y source.
9. (~3 s) Ponés un título claro y creás el pull request.
10. (~4 s) El líder técnico lo revisa, lo aprueba y hace el merge.
11. (~3 s) Hasta ese merge, tu trabajo no está en integraciones.
12. (~4 s) Para tener lo que entró de todos: git pull origin integraciones.
13. (~5 s) integraciones ya tenía todo lo tuyo, así que Git solo adelanta tu rama: fast-forward.

## Regla práctica

14. (~6 s) Antes de crear, fijate la base. Viene con la rama por defecto, y tiene que decir integraciones.
15. (~5 s) Si el pull request avisa conflictos, los resolvés en tu rama y hacés push.

## Resumen

16. (~6 s) Clonar, tu rama, traer cambios, resolver conflictos y pull request: así trabajás en equipo sin pisarte.
