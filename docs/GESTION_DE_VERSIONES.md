# Gestión de cambios y versiones

## De la solicitud a la integración

1. Registra la solicitud en GitHub Issues. Identifica al responsable, el alcance y los criterios de aceptación.
2. Crea la rama desde `main`. Registra cambios comprobables con commits descriptivos.
3. Abre un PR hacia `main` e indica qué se verificó. Usa `Closes #<número>` cuando la integración complete la solicitud y `Refs #<número>` cuando la referencia sea informativa.
4. Registra una revisión de otra persona y comprueba el resultado de las pruebas antes de integrar. Confirma el estado del Issue después del merge.

## Preparar v1.1.0

La etiqueta identifica el commit integrado en `main`. Comprueba en GitHub que se integraron los PR del equipo y que su contenido coincide con [`CHANGELOG.md`](../CHANGELOG.md). Actualiza el registro con el alcance confirmado antes de etiquetar.

```bash
git fetch origin --prune --tags
git switch main
git merge --ff-only origin/main
git log --first-parent --oneline v1.0.0..HEAD
git diff --stat v1.0.0..HEAD
git diff --check v1.0.0..HEAD
```

Con el árbol de trabajo limpio, la revisión registrada y los cambios verificados, crea y publica la etiqueta anotada.

```bash
git tag -a v1.1.0 -m "Version 1.1.0 del Asistente Financiero"
git push origin refs/tags/v1.1.0
git ls-remote --tags origin 'refs/tags/v1.1.0*'
```

## Comparar las etiquetas

```bash
git log --oneline v1.0.0..v1.1.0
git diff --name-status v1.0.0 v1.1.0
git diff --stat v1.0.0 v1.1.0
```

El primer comando identifica los commits incorporados y los dos siguientes muestran los archivos afectados. Tras publicar la etiqueta, usa la [comparación de GitHub](https://github.com/jolauschevez1-crypto/asistente-financiero-tarea14/compare/v1.0.0...v1.1.0) para enlazar el resultado en el informe.
