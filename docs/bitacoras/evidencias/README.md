# Evidencias de interacción con inteligencia artificial — Papelcorpsac

**Proyecto Integrador 5 | Desarrollo de Aplicaciones Web**

Este directorio reúne las evidencias documentales de las interacciones con herramientas de inteligencia artificial utilizadas durante el desarrollo de Papelcorpsac. Su finalidad es facilitar la consulta y el contraste de las decisiones técnicas descritas en la [bitácora de uso de IA](../bitacora-ia.md), sin mezclar estos recursos con el código fuente.

> **Autenticidad de las evidencias.** Las seis imágenes E01, E02, E04, E05, E07 y E08 son **recreaciones documentales** basadas en extractos de conversaciones con GitHub Copilot; **no son capturas originales de su interfaz**. Las frases atribuidas al desarrollador y a Copilot se identifican con líneas de referencia de las transcripciones. Las secciones «Lectura académica» son interpretaciones resumidas, no citas literales. Estas láminas no prueban, por sí solas, la ejecución de comandos, pruebas o despliegues.

## Material de consulta

| Recurso | Naturaleza | Finalidad |
| --- | --- | --- |
| [Extractos de conversaciones con Copilot](copilot-extractos.md) | Evidencia textual | Consultar solicitudes, respuestas, decisiones y referencias a la fuente. |
| Captura original de GitHub Copilot ya incorporada | Captura auténtica | Mostrar la interacción en la herramienta. Se conserva su archivo y nombre actuales. |
| E01–E08 (seis láminas, índice inferior) | Recreaciones documentales | Explicar visualmente intervenciones seleccionadas de T05 y T07. |

## Índice de evidencias visuales

Todas las imágenes se encuentran **directamente en `docs/bitacoras/evidencias/`**, junto a este `README.md`. No se utiliza una subcarpeta `visuales/`.

| Código | Etapa y tema | Imagen | Transcripción fuente |
| --- | --- | --- | --- |
| **E01** | T05 — Catálogo: botón «Limpiar filtros» | [Abrir E01](e01-t05-limpiar-filtros.png) | `Texto pegado (2).txt` |
| **E02** | T05 — Seguridad: auditoría del seeder de productos | [Abrir E02](e02-t05-seguridad-seeder.png) | `Texto pegado (2).txt` |
| **E04** | T05 — Modelo de datos: conservación de `stock` y `sourceUrl` | [Abrir E04](e04-t05-inventario.png) | `Texto pegado (2).txt` |
| **E05** | T07.1 — Vercel Serverless: auditoría del endpoint `health` | [Abrir E05](e05-t071-vercel-health.png) | `Texto pegado.txt` |
| **E07** | T07.2 — Autenticación: verificación confiable de identidad | [Abrir E07](e07-t072-id-token.png) | `Texto pegado.txt` |
| **E08** | T07.2 — Diagnóstico: investigación de un error HTTP 500 | [Abrir E08](e08-t072-error-500.png) | `Texto pegado.txt` |

**Sobre la numeración:** se conservan los identificadores de la selección documental original. La ausencia de E03 y E06 en este conjunto no implica que falten archivos de estas seis evidencias.

**Sobre las fuentes:** los nombres de las transcripciones identifican los archivos de texto originales proporcionados para el análisis; no se presentan como archivos publicados en este directorio. Para el contexto documentado, consultar [copilot-extractos.md](copilot-extractos.md).

## Cómo citar las imágenes desde otros documentos

Como `copilot-extractos.md` y las seis imágenes están en **la misma carpeta**, se usa un enlace relativo directo, sin `visuales/`:

```markdown
![E01 — Interacción sobre el botón Limpiar filtros (recreación documental)](e01-t05-limpiar-filtros.png)
```

Desde `docs/bitacoras/bitacora-ia.md`, la referencia sería:

```markdown
![E01 — Interacción sobre el botón Limpiar filtros (recreación documental)](evidencias/e01-t05-limpiar-filtros.png)
```

Estas referencias son ejemplos de uso; **no se modifica aquí ningún otro documento**.

## Criterios de integridad académica

1. Diferenciar las **capturas originales**, los **extractos textuales** y las **recreaciones visuales**.
2. Mantener la trazabilidad mediante los identificadores y las líneas indicadas en cada lámina; no presentar las síntesis académicas como respuestas literales de Copilot.
3. Reconocer que las propuestas de IA fueron evaluadas por el desarrollador, quien conservó la decisión de autorizar los cambios.
4. No interpretar una respuesta intermedia de Copilot como el estado final del código: las decisiones posteriores deben contrastarse con los documentos técnicos, pruebas y commits correspondientes.
5. No publicar secretos, tokens, credenciales ni datos personales innecesarios.

## Navegación

[Extractos de Copilot](copilot-extractos.md) · [Bitácora de uso de IA](../bitacora-ia.md) · [Índice de bitácoras](../README.md) · [README principal](../../../README.md) · [Documentación técnica](../../PROJECT.md) · [Plan de trabajo](../../TASKS.md)
