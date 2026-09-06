# AGENTS.md — Reto frontend (Socialabs)

## Contexto

**Repo de trabajo (ya clonado):** `https://github.com/marchainca/reto-frontend.git`  
**Fuente de verdad del alcance:** `README.md`.  
**Objetivo:** cuando `guardarNota` rechaza la nota, la persona se entera del fallo; la UI no debe mostrar «Guardado» en ese caso; debe existir una prueba automática que lo demuestre.

No tocar `lib/guardar-nota.ts`.

### Excepción / decisión de producto (trazabilidad)

La regla de arriba («No tocar `lib/guardar-nota.ts`») se mantiene como punto de partida del reto. **Se aplicó una excepción intencional** del candidato:

- **Autorización del entrevistador (literal):** «Te dejaré hacer la prueba como tú consideres mejores prácticas o como la resolverías en un entorno de tu día a día».
- **Qué se cambió:** el mock en `lib/guardar-nota.ts` dejó de usar `.includes("falla")` (subcadena) y pasa a rechazar solo la **palabra completa** `falla` (regex con límites de palabra, case-insensitive).
- **Por qué:** el copy de la UI dice «incluye la palabra **falla**». En día a día / mejores prácticas, «palabra» no equivale a subcadena: no deben rechazarse derivados como `fallas`, `fallado` o `fallatela`. Sí deben rechazarse variantes de capitalización (`Falla`, `FALLA`) y la palabra con signos alrededor (`falla.`, `falla,`, `¡falla!`).
- **Alcance del bug de UI:** sin cambio. Sigue vigente el arreglo de `alEnviar` (alert + no mostrar «Guardado» cuando el servidor rechaza). Este cambio solo alinea el contrato del mock con el copy.

---

## Qué implementar

### 1. Flujo de éxito vs fallo en `alEnviar` (`components/formulario-nota.tsx`)

- Extender el tipo `Estado` para incluir `"error"`.
- En el `try`: si `guardarNota` resuelve, **solo entonces** `setEstado("guardado")`.
- En el `catch` (hoy vacío / `TODO`):
  1. `setEstado("error")`
  2. Mostrar el fallo con **`window.alert(...)`** (popup nativo; el usuario cierra con Aceptar).
  3. Tras cerrar el alert: `setEstado("vacio")`.
- **No** ejecutar `setEstado("guardado")` después del `try/catch` de forma incondicional (ese es el bug).
- No implementar flujo de reintento (ni botón de reintentar ni lógica extra de retry). Tras el alert, el estado queda en `"vacio"` y el formulario sigue las reglas ya existentes del botón.
- El aviso visible del fallo es el `alert`. No hace falta modal React ni UI extra de error en el formulario.
- Mensaje del alert: claro y breve (p. ej. que no se pudo guardar / el servidor rechazó la nota). Mantenerlo estable para la prueba.

### 2. Prueba de fallo (`pruebas/formulario-nota.test.tsx`)

Completar el espacio marcado _«Aquí va la prueba que demuestra tu arreglo»_.

La prueba debe:

1. Escribir una nota que incluya `falla` y enviar el formulario.
2. **Mockear** `window.alert` y comprobar que **se llamó**.
3. Comprobar que **no** aparece el texto «Guardado».

La prueba existente de éxito («Guardado») debe seguir pasando.

Criterio del README: la prueba de fallo debe fallar sin el arreglo y pasar con él.

### 3. Alcance

Tocar solo lo necesario: típicamente `components/formulario-nota.tsx` y `pruebas/formulario-nota.test.tsx`.  
Verificar con `pnpm typecheck` y `pnpm test`.

---

## Git y entrega

### Rama

Crear y trabajar en la rama `arreglo` (desde `main` actualizado del remoto de trabajo).

### Commit

- **Autor del commit:** `John A. Restrepo <marchainca@gmail.com>`  
  Usar `--author="John A. Restrepo <marchainca@gmail.com>"` en el commit. **No** modificar `git config`.
- Incluir en el mensaje del commit el trailer:

```
Co-authored-by: Cursor <cursoragent@cursor.com>
```

- No hacer commit de secretos (`.env`, credenciales, etc.).
- Solo commit cuando el arreglo y la prueba estén listos y los checks locales pasen (o el usuario lo pida explícitamente).

### Pull request — proceso obligatorio (no saltar)

1. **No** crear el PR automáticamente al terminar el código.
2. Preparar y **mostrar al usuario** los tres textos para revisión/edición:
   - qué cambió
   - qué hay que mirar para verlo
   - cómo comprobaste que quedó
3. Esperar **aprobación explícita** del usuario (tras su revisión o modificación de esos textos).
4. Solo entonces crear el PR con:

```bash
gh pr create --title "Arreglo: mensaje de guardado" --body "$(cat <<'EOF'
- Qué cambió: ...
- Qué hay que mirar: ...
- Cómo comprobaste que quedó: ...

## Reglas del agente
El archivo `AGENTS.md` adjunto en este repositorio, contiene las reglas y prompts utilizados para dirigir este arreglo. (Ver raíz del proyecto).
EOF
)"
```

Sustituir los `...` por los textos **aprobados** por el usuario.  
En el cuerpo del PR debe quedar claro que se usó este `AGENTS.md` (pegar resumen o indicar el archivo), según la sección «Sobre la IA» del README.

5. Base del PR: `arreglo` → `main` **dentro** de `https://github.com/marchainca/reto-frontend.git`.
6. Hacer `git push -u` de la rama si hace falta antes del `gh pr create`.
7. Devolver la URL del PR al usuario.

---

## Orden de trabajo sugerido

1. Crear/checkout rama `arreglo`.
2. Arreglar `alEnviar` (éxito solo en bloque try; catch con `alert` + estados `error` → `vacio`).
3. Completar la prueba de fallo (mock de `alert` + ausencia de «Guardado»).
4. Correr `pnpm typecheck` y `pnpm test`.
5. Commit con autor y `Co-authored-by` indicados arriba.
6. Proponer los 3 textos del PR → esperar OK del usuario → `gh pr create`.

---

## Qué no hacer

- No inventar modal React, toast ni librerías nuevas de UI.
- No tocar `lib/guardar-nota.ts` (salvo la excepción documentada en «Excepción / decisión de producto»).
- No crear el PR sin aprobación de los tres textos.
- No cambiar la configuración global de git.
- No ampliar el alcance más allá del bug, la prueba y la entrega pedida.
