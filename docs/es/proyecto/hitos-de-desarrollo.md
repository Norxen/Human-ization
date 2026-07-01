# Hitos de desarrollo

[Inicio](../../../README.md) · [Índice del proyecto](README.md) · [Visión y roadmap](vision-y-roadmap.md) · [Arquitectura técnica](arquitectura-tecnica.md) · [English version](../../en/project/development-milestones.md)

Este documento ordena el trabajo por dependencias. Las casillas representan resultados verificables, no estimaciones temporales. Un hito solo termina cuando cumple todos sus criterios de salida.

## Hito 0 — Fundación del proyecto

**Dependencias:** ninguna.

### Entregables

- [ ] Crear el proyecto con el parche vigente de Unity 6 LTS y URP.
- [ ] Fijar las versiones del editor y paquetes.
- [ ] Configurar Input System, Cinemachine, AI Navigation y Test Framework.
- [ ] Establecer escenas de bootstrap, hub, carga y nivel generado.
- [ ] Crear assembly definitions y límites de dominio, runtime, contenido, persistencia, editor y pruebas.
- [ ] Configurar logging, panel de depuración y convenciones de contenido.
- [ ] Añadir una escena mínima ejecutable con teclado/ratón y mando detectados.

### Criterios de salida

- [ ] El proyecto abre sin errores en la versión fijada.
- [ ] Las pruebas EditMode y PlayMode pueden ejecutarse desde editor y línea de comandos.
- [ ] El flujo Bootstrap -> Hub -> Nivel -> Hub funciona sin referencias perdidas.
- [ ] No existen singletons globales sin propietario o ciclo de vida documentado.

## Hito 1 — Prototipo de generación volumétrica

**Dependencias:** Hito 0.

### Entregables

- [ ] Implementar semillas derivadas y pipeline de etapas reproducible.
- [ ] Generar un grafo con ruta crítica y ramificaciones.
- [ ] Construir campos de densidad con cámaras, túneles, techos, alturas y salientes.
- [ ] Generar chunks mediante marching cubes, junto con colliders y clasificación de superficies.
- [ ] Reservar entrada, zonas de objetivo, recompensas y salida.
- [ ] Construir navegación runtime y conexiones compatibles con caminar, correr y saltar.
- [ ] Implementar validación, reintentos con semillas derivadas e informe de fallos.
- [ ] Añadir gizmos para densidad, grafo, ruta crítica, zonas y navegación.
- [ ] Crear el perfil inicial de bioma para cavernas de la Edad de Piedra.

### Criterios de salida

- [ ] La misma semilla y versión producen el mismo resultado lógico.
- [ ] Cientos de semillas automatizadas tienen una ruta válida entre entrada, objetivos y salida.
- [ ] Los objetivos nunca aparecen fuera de zonas compatibles.
- [ ] No hay terreno modificable durante la partida.
- [ ] Generación, validación, navegación y población cumplen el objetivo de 10 segundos en el PC de referencia.
- [ ] Los fallos registran semilla, etapa y causa reproducible.

## Hito 2 — Movimiento, cámara e input

**Dependencias:** Hito 1 para validar movimiento sobre geometría real.

### Entregables

- [ ] Implementar motor cinemático con suelo, pendientes, escalones, carrera y salto.
- [ ] Añadir retroceso y recuperación ante posiciones inválidas.
- [ ] Implementar cámara orbital, colisión y encuadre contextual.
- [ ] Crear esquemas equivalentes para teclado/ratón y mando.
- [ ] Implementar detección de dispositivo y reasignación de controles.
- [ ] Añadir pruebas de pendientes, huecos, techos bajos y conexiones verticales generadas.

### Criterios de salida

- [ ] El personaje recorre rutas validadas sin atravesar o quedar atrapado en la malla.
- [ ] Teclado/ratón y mando permiten completar el mismo circuito de prueba.
- [ ] La cámara no atraviesa el entorno ni pierde permanentemente al jugador.
- [ ] Los prompts reflejan el dispositivo activo.

## Hito 3 — Especificación y base de combate

**Dependencias:** Hito 2.

### Puerta de diseño obligatoria

- [x] Aprobar targeting cuerpo a cuerpo y a distancia.
- [x] Aprobar mapa completo de controles.
- [x] Aprobar slots de equipo y habilidades.
- [x] Aprobar esquiva, stamina y recursos de habilidades.
- [x] Aprobar el modelo de cancelaciones; quedan pendientes sus valores y ventanas exactas.
- [x] Aprobar reglas de estados y cambio de equipo.
- [x] Aprobar munición transportada y acceso rápido a consumibles.
- [x] Aprobar commit de consumibles e invulnerabilidad por tipo de daño.
- [x] Aprobar tipos de daño, afinidades y perfiles mecánicos temporales.
- [x] Aprobar fórmula estructural de daño y curva de defensa.
- [x] Aprobar críticos, puntos débiles y ataques contextuales por espalda.

### Entregables posteriores a la aprobación

- [ ] Implementar salud, daño, resistencias, muerte y reacciones.
- [ ] Implementar hitboxes, hurtboxes, proyectiles y atribución de daño.
- [ ] Implementar perfiles de afinidad y sustitución temporal sin acumulación.
- [ ] Implementar pipeline de cálculo, detalle de modificadores y curva de defensa.
- [ ] Implementar críticos, colliders de puntos débiles y ejecuciones contextuales.
- [ ] Implementar cooldowns, costes, efectos y estados.
- [ ] Crear acciones reutilizables por jugador y enemigos.
- [ ] Integrar animaciones y telegraphing provisional.
- [ ] Probar al menos un arma cuerpo a cuerpo, una a distancia y una habilidad antes de escalar contenido.

### Criterios de salida

- [ ] La especificación de combate no contiene decisiones abiertas que bloqueen contenido.
- [ ] Un impacto solo aplica daño el número previsto de veces.
- [ ] Costes, cooldowns, invulnerabilidad y estados siguen las reglas aprobadas.
- [ ] Las entradas equivalentes producen acciones equivalentes con ambos dispositivos.
- [ ] Las herramientas muestran hitboxes, estados y contexto de daño.

## Hito 4 — Objetivos y bucle vertical

**Dependencias:** Hitos 1–3.

### Entregables

- [ ] Implementar condiciones componibles de combate, recolección y activación/defensa.
- [ ] Implementar estado y ciclo de vida del nivel.
- [ ] Integrar seguimiento de objetivos, recompensas y activación de salida.
- [ ] Implementar transición al siguiente nivel sin backtracking.
- [ ] Crear una receta normal y prototipos de las 4 familias especiales.
- [ ] Crear un prototipo de final de edad independiente.

### Criterios de salida

- [ ] Cada familia de objetivo puede generar, progresar, completarse y restaurarse desde guardado.
- [ ] El generador rechaza combinaciones incompatibles de objetivo y bioma.
- [ ] Un jugador puede completar una secuencia de nivel, recompensa y transición.
- [ ] Las 4 familias especiales modifican reglas y no son únicamente cambios visuales.

## Hito 5 — Configuraciones, economía y guardado

**Dependencias:** Hito 4.

### Entregables

- [ ] Implementar equipamiento inicial, botín, mochila limitada por espacios y recompensas de elección.
- [ ] Separar inventario de expedición y materiales permanentes.
- [ ] Implementar retención por material, recetas, fabricación e instalaciones del hub.
- [ ] Implementar checkpoints en 10, 20, 30, 40 y 50 con depósito parcial elegido por el jugador.
- [ ] Implementar selección de checkpoint y paquetes iniciales equilibrados.
- [ ] Implementar `ProfileSave`, `RunSave`, versiones y migraciones.
- [ ] Implementar `Guardar y salir`, suspensión de un solo uso y reconstrucción desde semilla más diferencias.
- [ ] Implementar escrituras atómicas, backup y guardado de seguridad previo a una expedición.

### Criterios de salida

- [ ] Un checkpoint se desbloquea automáticamente y cada depósito elegido se confirma de forma segura.
- [ ] Continuar inmediatamente conserva la configuración actual.
- [ ] Una expedición nueva desde un checkpoint no restaura la configuración anterior.
- [ ] Morir conserva 3% de materiales apilables y moneda por piso completado desde checkpoint.
- [ ] Extraer conserva 100% y abandonar pierde todo lo transportado.
- [ ] La experiencia liquida 100% en checkpoint, 30% por muerte/abandono y 0% por cierre inesperado.
- [ ] Cargar una partida manual restaura jugador, objetivos, entidades y botín.
- [ ] Un archivo corrupto no destruye el último perfil válido.
- [ ] Reanudar consume la suspensión y cerrar inesperadamente no confirma progreso de run.

## Hito 6 — IA, encuentros y contenido de la Edad de Piedra

**Dependencias:** Hitos 3–5.

### Entregables

- [ ] Implementar percepción, navegación, estados, acciones y recuperación de IA.
- [ ] Implementar director y presupuestos de encuentros.
- [ ] Crear 6 enemigos estándar.
- [ ] Crear 2 variantes élite.
- [ ] Crear 3 jefes.
- [ ] Crear las 6 armas previstas.
- [ ] Crear las 8 habilidades previstas.
- [ ] Crear los 4 conjuntos de armadura previstos.
- [ ] Añadir pooling y límites de grupos cuando el perfilado lo justifique.
- [ ] Añadir herramientas de navegación, estados de IA y dificultad.

### Criterios de salida

- [ ] Todos los enemigos pueden navegar, atacar, reaccionar y recuperarse de destinos inválidos.
- [ ] Los encuentros respetan presupuestos y zonas seguras de aparición.
- [ ] Los 2 jefes intermedios y el jefe final tienen patrones y telegraphing diferenciados.
- [ ] Armas, habilidades y armaduras cubren configuraciones cuerpo a cuerpo, a distancia y basadas en efectos.
- [ ] El presupuesto de contenido está completo sin excederlo.

## Hito 7 — UI, audio y presentación

**Dependencias:** Hitos 4–6.

### Entregables

- [ ] Implementar HUD y seguimiento de objetivos.
- [ ] Implementar inventario, equipamiento y selección de recompensas.
- [ ] Implementar hub, checkpoints, pausa, guardado, ajustes y accesibilidad.
- [ ] Garantizar navegación completa con mando y foco visible.
- [ ] Añadir música por estados, ambientes de zona y SFX agrupados.
- [ ] Integrar animación, VFX, iluminación y postprocesado provisionales coherentes.
- [ ] Evaluar mediante playtests si hace falta minimapa o ayuda de navegación.

### Criterios de salida

- [ ] Todo el flujo de juego puede completarse sin ratón.
- [ ] La UI comunica objetivos, recompensas, riesgos de salida y estado del guardado.
- [ ] Los ataques enemigos importantes tienen señales visuales y sonoras legibles.
- [ ] No existen pantallas bloqueadas por pérdida de foco o cambio de dispositivo.

## Hito 8 — Escalado, optimización y entrega

**Dependencias:** Hitos 0–7.

### Entregables

- [ ] Configurar la progresión completa de los 50 niveles.
- [ ] Programar especiales en 9, 19, 29, 39 y 49.
- [ ] Completar el final específico del nivel 50.
- [ ] Equilibrar los cinco segmentos separados por checkpoints.
- [ ] Ejecutar fuzzing de semillas y pruebas de sesiones completas.
- [ ] Perfilar CPU, GPU, memoria, GC, navegación, generación, guardado e IA.
- [ ] Aplicar LOD, instancing, pooling, occlusion y trabajo asíncrono según mediciones.
- [ ] Sustituir placeholders prioritarios después de estabilizar el contenido.
- [ ] Preparar builds, logging de fallos y checklist de publicación.

### Criterios de salida

- [ ] Los 50 niveles pueden completarse desde el inicio y desde cada checkpoint.
- [ ] Los niveles 9/19/29/39/49 utilizan las 4 familias especiales con variedad controlada.
- [ ] El nivel 50 concluye la Edad de Piedra y registra su finalización.
- [ ] Cientos de semillas cumplen conectividad; las inválidas reintentan sin bloquear la partida.
- [ ] El percentil objetivo de generación se mantiene dentro de 10 segundos en el PC de referencia.
- [ ] El juego mantiene el objetivo de 60 FPS definido para el PC de referencia.
- [ ] Las pruebas cubren guardados interrumpidos, corrupción, migraciones y cambios de versión.
- [ ] No hay pérdida de progreso ya depositado en checkpoints.
- [ ] El contenido final contiene 6 enemigos, 2 élites, 3 jefes, 6 armas, 8 habilidades, 4 armaduras y 4 familias especiales.

## Matriz mínima de pruebas

| Área | EditMode | PlayMode | Sesión manual |
| --- | --- | --- | --- |
| Generación | Determinismo, grafos, validadores | Navegación y objetivos | Legibilidad y variedad |
| Combate | Daño, costes, estados | Impactos, animación, input | Ritmo y balance |
| Objetivos | Composición y compatibilidad | Ciclo completo | Claridad y variedad |
| Persistencia | DTO, migraciones, corrupción | Guardar/cargar y checkpoints | Cierre inesperado |
| IA | Selección de acciones | Navegación y recuperación | Dificultad y telegraphing |
| UI | Validadores de contenido | Foco y cambio de dispositivo | Flujo con mando |
| Rendimiento | Métricas de generación | CPU, GC y memoria | Sesión completa de 50 niveles |

## Definición global de terminado

Un elemento solo está terminado cuando:

- [ ] Cumple sus criterios funcionales.
- [ ] Tiene pruebas proporcionales a su riesgo.
- [ ] Registra errores con contexto suficiente para reproducirlos.
- [ ] No introduce referencias de contenido rotas.
- [ ] Funciona con teclado/ratón y mando cuando es interactivo.
- [ ] Está perfilado si participa en un camino de ejecución frecuente.
- [ ] Su documentación refleja el comportamiento implementado.
