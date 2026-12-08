# Bitácora de uso de inteligencia artificial — Papelcorpsac

**Proyecto Integrador 5 | Desarrollo de Aplicaciones Web**

Esta bitácora documenta el uso estratégico de **GitHub Copilot** durante T05 y T07, y el apoyo complementario de **ChatGPT** en el análisis, planificación, revisión y documentación general del proyecto. Los ejemplos de Copilot se respaldan con [extractos literales de conversaciones originales](evidencias/copilot-extractos.md).

> [!IMPORTANT]
> **La IA fue una herramienta de asistencia, no la autoridad del proyecto.** El desarrollador definió requisitos, examinó propuestas, descartó ampliaciones innecesarias, autorizó intervenciones y ejecutó o reportó las verificaciones. Se distingue una revisión estática de Copilot de una prueba efectuada por el desarrollador.

## 1. Criterio de registro

Las entradas se identifican por **etapa y caso**, sin fechas. Cada una presenta el problema, una solicitud auténtica, el apoyo del agente, el aprendizaje, la decisión humana y el alcance de la evidencia. Los fragmentos citados son originales y se pueden contrastar en la [selección de evidencias](evidencias/copilot-extractos.md); los comentarios explicativos son síntesis académicas.

Las transcripciones principales corresponden a T05 y T07. No se infiere de ellas que Copilot haya ejecutado pruebas, operado Firebase productivo ni realizado commits. Los resultados manuales se atribuyen expresamente al desarrollador.

## 2. Nueve intervenciones documentadas

### E01 t05 limpiar filtros

**Área:** T05 — Botón «Limpiar filtros» y ajuste de accesibilidad

**Necesidad y consulta auténtica:** Se solicitó una mejora reutilizando los estados del catálogo y se revisó la propuesta inicial para mantener el botón visible, pero deshabilitado cuando no hubiera filtros.

> Implementa exclusivamente la mejora autorizada del catálogo: incorporar un botón «Limpiar filtros».

**Aporte de Copilot:** examen del código o propuesta delimitada según la solicitud; véanse el [prompt y la respuesta originales](evidencias/copilot-extractos.md#e01-t05-limpiar-filtros).

**Aprendizaje técnico:** Un cambio pequeño requiere criterios funcionales y de accesibilidad; la revisión visual puede justificar un ajuste sin crear componentes nuevos.

**Decisión del desarrollador:** Autorizar únicamente la modificación de `src/pages/CatalogPage.tsx`, mantener la limpieza inmediata del valor con debounce y evitar dependencias o abstracciones adicionales.

**Verificación y límites:** Copilot afirmó haber editado el archivo, pero indicó que no ejecutó comandos ni pruebas. No se atribuye a esa interacción una validación funcional independiente.

**Evidencia:** [Extractos originales E01](evidencias/copilot-extractos.md#e01-t05-limpiar-filtros) — transcripción T05.

### E02 t05 seguridad del seeder

**Área:** T05 — Auditoría de seguridad y bloqueo del seeder

**Necesidad y consulta auténtica:** Se pidió una revisión de solo lectura antes de realizar operaciones sobre Firestore y después se autorizó una corrección de validación del destino.

> Realiza una revisión estrictamente de solo lectura del mecanismo de carga de los doce productos demostrativos en Firestore.

**Aporte de Copilot:** examen del código o propuesta delimitada según la solicitud; véanse el [prompt y la respuesta originales](evidencias/copilot-extractos.md#e02-t05-seguridad-del-seeder).

**Aprendizaje técnico:** La existencia de una bandera de bloqueo no garantiza que el destino y la identidad administrativa estén correctamente verificados. El Admin SDK opera fuera de las reglas del cliente.

**Decisión del desarrollador:** Fijar el identificador de proyecto permitido, mantener `SEED_WRITE_ENABLED = false` durante la revisión y separar cualquier autorización posterior de escritura.

**Verificación y límites:** El dictamen inicial de Copilot fue «No apto todavía»; tras la edición, Copilot informó que no había ejecutado el seeder, comandos ni pruebas. La carga posterior es evidencia comunicada por el desarrollador, no de esta auditoría.

**Evidencia:** [Extractos originales E02](evidencias/copilot-extractos.md#e02-t05-seguridad-del-seeder) — transcripción T05.

### E03 t05 publicacion controlada

**Área:** T05 — Publicación controlada de los doce productos principales

**Necesidad y consulta auténtica:** Se distinguió la carga inicial de productos de su publicación, solicitando una herramienta temporal de alcance restringido y con escritura inhabilitada por defecto.

> El desarrollador autoriza exclusivamente la creación de una herramienta temporal para publicar los doce productos principales de Papelcorpsac ya cargados en Cloud Firestore.

**Aporte de Copilot:** examen del código o propuesta delimitada según la solicitud; véanse el [prompt y la respuesta originales](evidencias/copilot-extractos.md#e03-t05-publicacion-controlada).

**Aprendizaje técnico:** Una actualización masiva debe validar previamente todos los registros; usar una transacción evita dejar un catálogo parcialmente publicado.

**Decisión del desarrollador:** Separar el seeder de creación del script temporal de publicación y restringir la operación a los doce documentos y al campo `published`.

**Verificación y límites:** La revisión recomendó una transacción y el agente afirmó crear el script temporal sin ejecutarlo. La publicación real fue reportada posteriormente por el desarrollador; no fue realizada por Copilot en esta interacción.

**Evidencia:** [Extractos originales E03](evidencias/copilot-extractos.md#e03-t05-publicacion-controlada) — transcripción T05.

### E04 t05 modelo 48 productos

**Área:** T05 — Productos demostrativos y preservación de inventario

**Necesidad y consulta auténtica:** Los datos demostrativos no debían usar URLs comerciales inventadas. Durante la revisión se detectó que `toProduct` descartaba `brand` y `stock` si no había `sourceUrl`.

> Autorizo utilizar el siguiente criterio exclusivamente para los 48 productos adicionales:

**Aporte de Copilot:** examen del código o propuesta delimitada según la solicitud; véanse el [prompt y la respuesta originales](evidencias/copilot-extractos.md#e04-t05-modelo-48-productos).

**Aprendizaje técnico:** La corrección de un caso de datos puede revelar un problema de tipos o conversión; admitir metadatos opcionales no debe provocar pérdida del inventario.

**Decisión del desarrollador:** Autorizar solo los cambios necesarios en `src/types/product.ts` y `src/services/productService.ts`, manteniendo la validación HTTPS cuando `sourceUrl` exista.

**Verificación y límites:** La respuesta de Copilot describe la corrección y advierte que quedó pendiente de revisión antes de «Keep». No se deduce ejecución de pruebas de esa respuesta.

**Evidencia:** [Extractos originales E04](evidencias/copilot-extractos.md#e04-t05-modelo-48-productos) — transcripción T05.

### E05 t071 servidor vercel

**Área:** T07.1 — Auditoría de la primera Vercel Serverless Function

**Necesidad y consulta auténtica:** La primera intervención creó una función de diagnóstico y una configuración TypeScript independiente, sin incorporar aún Firebase Admin ni checkout.

> Revisar la primera intervención de T07: integración mínima de Vercel Serverless Functions.

**Aporte de Copilot:** examen del código o propuesta delimitada según la solicitud; véanse el [prompt y la respuesta originales](evidencias/copilot-extractos.md#e05-t071-servidor-vercel).

**Aprendizaje técnico:** Una integración incremental permite verificar la infraestructura antes de agregar autenticación y reglas de negocio. Las observaciones HTTP no necesariamente bloquean la etapa.

**Decisión del desarrollador:** Mantener T07.1 como avance parcial, registrar la observación sobre `Allow: GET` en la respuesta 405 y no declarar el checkout completo.

**Verificación y límites:** Copilot emitió «APROBADO CON OBSERVACIONES» leyendo archivos; HTTP 200/405, Vitest 42/42, lint y build eran resultados aportados por el desarrollador.

**Evidencia:** [Extractos originales E05](evidencias/copilot-extractos.md#e05-t071-servidor-vercel) — transcripción T07.

### E06 t072a auth emulator

**Área:** T07.2-A — Emulador de Authentication aislado

**Necesidad y consulta auténtica:** Se configuró exclusivamente Firebase Authentication Emulator en loopback y se utilizó un identificador de proyecto de demostración.

> Crear la configuración mínima de Firebase Authentication Emulator para realizar pruebas locales aisladas de autenticación.

**Aporte de Copilot:** examen del código o propuesta delimitada según la solicitud; véanse el [prompt y la respuesta originales](evidencias/copilot-extractos.md#e06-t072a-auth-emulator).

**Aprendizaje técnico:** Las pruebas de autenticación deben separarse de las identidades y los servicios reales. El emulador es un entorno de prueba y no sustituye la autorización productiva.

**Decisión del desarrollador:** Crear únicamente `firebase.json` para Authentication Emulator, sin credenciales, sin Firestore Emulator y sin avanzar a verificación de tokens hasta su autorización.

**Verificación y límites:** El desarrollador reportó `All emulators ready` y HTTP 200 de la API local; Copilot lo revisó en modo de solo lectura y no ejecutó esas solicitudes.

**Evidencia:** [Extractos originales E06](evidencias/copilot-extractos.md#e06-t072a-auth-emulator) — transcripción T07.

### E07 t072b verificacion id token

**Área:** T07.2-B — Identidad confiable mediante Firebase ID tokens

**Necesidad y consulta auténtica:** Se planificó y autorizó un verificador de servidor que no confiara en el UID, estado o rol declarados por React o el cuerpo de la solicitud.

> Analizar cómo integrar Firebase Admin SDK en las funciones Vercel para verificar de manera confiable Firebase ID tokens, sin implementar todavía autenticación ni operaciones de checkout.

**Aporte de Copilot:** examen del código o propuesta delimitada según la solicitud; véanse el [prompt y la respuesta originales](evidencias/copilot-extractos.md#e07-t072b-verificacion-id-token).

**Aprendizaje técnico:** Autenticación y autorización son responsabilidades distintas: primero se verifica criptográficamente la identidad y después se aplican permisos según la operación.

**Decisión del desarrollador:** Derivar el UID del token verificado con Firebase Admin SDK, separar la lógica del backend y mantener el checkout fuera del alcance de T07.2-B.

**Verificación y límites:** La estrategia procede de la revisión técnica. La implementación y las comprobaciones posteriores no se consideran ejecutadas por esa respuesta de Copilot.

**Evidencia:** [Extractos originales E07](evidencias/copilot-extractos.md#e07-t072b-verificacion-id-token) — transcripción T07.

### E08 t072b diagnostico 401 500

**Área:** T07.2-B — Diagnóstico progresivo de HTTP 401 y HTTP 500

**Necesidad y consulta auténtica:** El token del Authentication Emulator tenía firma vacía, por lo que falló el filtro inicial. Tras corregir ese caso limitado al emulador, se registró un error HTTP 500 y se solicitó un nuevo diagnóstico.

> Sin embargo, respondió `401` al recibir un token válido generado por Firebase Authentication Emulator.

**Aporte de Copilot:** examen del código o propuesta delimitada según la solicitud; véanse el [prompt y la respuesta originales](evidencias/copilot-extractos.md#e08-t072b-diagnostico-401-500).

**Aprendizaje técnico:** Una suite unitaria aprobada no sustituye la integración real. Un error 500 no debe atribuirse a una causa sin evidencia, ni diagnosticarse exponiendo tokens o secretos.

**Decisión del desarrollador:** Conservar la validación estricta fuera del emulador, revisar las guardas de entorno y el flujo de inicialización, y distinguir el fallo de configuración de un token inválido.

**Verificación y límites:** El desarrollador informó 89 pruebas unitarias aprobadas y, en una interacción posterior, HTTP 200 con token del emulador y rechazos 401 previstos. La transcripción no identifica una causa única confirmada del error 500 intermedio.

**Evidencia:** [Extractos originales E08](evidencias/copilot-extractos.md#e08-t072b-diagnostico-401-500) — transcripción T07.

### E09 t072b dependencias

**Área:** T07.2-B — Evaluación del árbol de dependencias

**Necesidad y consulta auténtica:** Una auditoría histórica de producción notificó cinco alertas moderadas en una rama de dependencias asociada a Firebase Admin/Firestore.

> # PAPELCORPSAC — Auditoría de dependencias de producción T07.2-B

**Aporte de Copilot:** examen del código o propuesta delimitada según la solicitud; véanse el [prompt y la respuesta originales](evidencias/copilot-extractos.md#e09-t072b-dependencias).

**Aprendizaje técnico:** La presencia de un paquete en el lockfile no prueba por sí sola que se ejecute en un endpoint, pero tampoco permite declarar eliminada la exposición.

**Decisión del desarrollador:** Evitar `npm audit fix --force` y overrides de versiones mayores sin demostrar compatibilidad; registrar el riesgo y revisar de nuevo antes de desplegar según el contexto de esa etapa.

**Verificación y límites:** La transcripción contiene la auditoría del momento de T07.2-B, no el estado actual de vulnerabilidades después de las etapas restantes. Consultar la documentación técnica y los controles de CI para la situación posterior.

**Evidencia:** [Extractos originales E09](evidencias/copilot-extractos.md#e09-t072b-dependencias) — transcripción T07.

## 3. Reflexión del desarrollador

Durante el desarrollo de Papelcorpsac, las herramientas de IA permitieron contrastar requisitos, revisar código, planificar intervenciones y analizar errores. **La responsabilidad de cada implementación siempre permaneció en el desarrollador**, que examinó y autorizó las propuestas según su utilidad para el proyecto.

La principal enseñanza fue que una alternativa técnicamente posible no siempre es conveniente. Se cuestionó de forma recurrente el riesgo de **sobreingeniería**, priorizando cambios pequeños, didácticos y fáciles de mantener frente a componentes, dependencias o capas adicionales que no aportaban a la consigna.

Cuando aparecieron incompatibilidades o bloqueos —por ejemplo, la pérdida de `stock` en la conversión de productos, la validación de tokens del emulador y el diagnóstico de errores HTTP— se revisó la hipótesis, se delimitó la corrección y se retomó el flujo de desarrollo con verificaciones diferenciadas. La meta fue construir una aplicación coherente, estructurada, comprobable y desplegable.

Estas reflexiones corresponden a las ideas expresadas por el desarrollador para la documentación académica; no son respuestas inventadas de Copilot.

## 4. Papel complementario de ChatGPT y otras etapas

ChatGPT se utilizó de forma complementaria para contrastar la consigna, aclarar decisiones técnicas, revisar los resultados comunicados por el desarrollador, organizar el seguimiento y preparar documentación profesional. Las tareas posteriores de checkout, administración, AWS S3, testing, integración continua y Production se documentan en [PROJECT.md](../PROJECT.md), [TASKS.md](../TASKS.md) y la [bitácora de desarrollo](bitacora-desarrollo.md).

El apoyo de ChatGPT descrito aquí **no se presenta como una transcripción textual de prompts**; las nueve evidencias literales corresponden a Copilot y a las transcripciones aportadas por el desarrollador.

## 5. Criterios de rigor y limitaciones

- **Solicitud original:** se reproduce solo cuando existe texto auténtico en las conversaciones aportadas.
- **Respuesta del agente:** se interpreta como análisis o propuesta, no como prueba de ejecución independiente.
- **Evidencia manual:** los resultados de terminal, emuladores, GitHub Actions o Production se atribuyen al desarrollador y se consultan en los registros correspondientes.
- **Seguridad:** no se publican tokens, claves, credenciales ni transcripciones completas innecesarias.
- **Versiones:** se conserva React 19 como decisión del desarrollador surgida de las versiones instaladas al iniciar la aplicación; se reconoce que la consigna indicaba React 18 y que la aceptación académica de esa diferencia corresponde al docente.
- **Estado histórico:** los hallazgos de T05 y T07 reflejan las condiciones de esas etapas, no una auditoría vigente de Production.

## 6. Fuentes de trazabilidad

- [Extractos auténticos de GitHub Copilot](evidencias/copilot-extractos.md): nueve casos y referencias a las líneas de las conversaciones originales.
- [Índice de bitácoras](README.md): acceso y retorno a la documentación académica.
- [Bitácora de desarrollo](bitacora-desarrollo.md): etapas y evidencias generales.
- [PROJECT.md](../PROJECT.md): arquitectura, decisiones y evolución técnica.
- [TASKS.md](../TASKS.md): actividades y verificaciones reportadas.
- [Historial de commits](https://github.com/mllopezc-cmd/Papelcorpsac-e-commerce/commits/main/): registro de publicación.
- [GitHub Actions](https://github.com/mllopezc-cmd/Papelcorpsac-e-commerce/actions): ejecuciones automatizadas.

---

[Volver al índice de bitácoras](README.md) · [Volver al README principal](../../README.md) · [Abrir extractos de Copilot](evidencias/copilot-extractos.md) · [Consultar bitácora de desarrollo](bitacora-desarrollo.md)
