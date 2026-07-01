# Arquitectura técnica

[Inicio](../../../README.md) · [Índice del proyecto](README.md) · [Visión y roadmap](vision-y-roadmap.md) · [Hitos](hitos-de-desarrollo.md) · [English version](../../en/project/technical-architecture.md)

## Plataforma y stack

- Unity 6 LTS, usando el parche estable disponible al crear el proyecto.
- Universal Render Pipeline (URP).
- C# y assembly definitions para delimitar dependencias.
- Input System para teclado, ratón y mando.
- Cinemachine para cámaras.
- AI Navigation para construir navegación sobre los niveles generados.
- Unity Test Framework y herramientas de profiling.
- Windows PC como primera plataforma.

Las versiones exactas del editor y paquetes se fijarán en `ProjectVersion.txt`, `Packages/manifest.json` y `Packages/packages-lock.json` cuando se cree el proyecto. No se actualizarán durante un hito sin una decisión registrada y una ejecución completa de las pruebas.

## Límites de arquitectura

La solución separará cinco responsabilidades:

1. **Dominio:** reglas de combate, objetivos, progresión y resultados, sin dependencias innecesarias de escenas.
2. **Runtime Unity:** componentes, físicas, animación, navegación, cámaras y presentación.
3. **Contenido:** definiciones inmutables mediante ScriptableObjects y tablas validadas.
4. **Persistencia:** DTO versionados, serialización, migración y escritura segura.
5. **Herramientas:** validadores, visualizaciones, generadores de contenido y paneles de depuración.

Una escena de arranque actuará como composition root y construirá los servicios con sus dependencias. Se evitarán singletons globales sin ciclo de vida explícito. Los eventos tendrán un propietario y ámbito definidos para impedir suscripciones persistentes entre expediciones.

El flujo mínimo de escenas será:

```text
Bootstrap -> Hub -> Transición de carga -> Nivel generado
                ^                         |
                +-------------------------+
```

## Generación procedural

### Contrato

Una solicitud de generación contiene como mínimo:

- Timestamp UTC local usado como semilla raíz y versión del generador.
- Edad, bioma y profundidad.
- Tipo de nivel: normal, especial o final.
- Objetivos y modificadores compatibles.
- Presupuesto de encuentros y recursos.

El resultado contiene:

- Chunks de malla y colisión.
- Grafo de recorrido y ruta crítica.
- Zonas de objetivos, encuentros, recompensas y salida.
- Puntos y superficies clasificados para decoración y audio.
- Datos de navegación.
- Informe de validación y métricas de generación.

Los conceptos se expresarán mediante tipos equivalentes a `AgeDefinition`, `BiomeDefinition`, `LevelRecipe`, `SpecialLevelDefinition`, `GenerationRequest`, `IGenerationStage`, `GeneratedLevelData` e `ILevelValidator`. Los nombres finales podrán adaptarse a las convenciones del proyecto, pero sus responsabilidades no deben mezclarse.

### Pipeline determinista

1. Derivar semillas independientes para topología, geometría, objetivos, encuentros y decoración.
2. Crear un grafo macro con una ruta crítica garantizada y ramificaciones opcionales.
3. Reservar espacios para entrada, objetivos, recompensas y salida.
4. Construir un campo de densidad 3D y tallar cámaras, túneles y conexiones verticales.
5. Aplicar las reglas de ruido y forma del bioma.
6. Convertir el campo en chunks mediante marching cubes.
7. Crear colliders y clasificar suelo, paredes, techos, pendientes y bordes.
8. Construir navegación y conexiones especiales compatibles con caminar, correr y saltar.
9. Colocar objetivos, encuentros, recursos, decoración y audio.
10. Validar conectividad, espacios libres, pendientes, saltos y compatibilidad de objetivos.
11. Si falla, reintentar con una semilla derivada y registrar la causa.

El mismo input y versión del generador deben producir el mismo resultado lógico. Los elementos cosméticos que no afecten a jugabilidad también deberán utilizar semillas controladas para simplificar guardados y reproducción de errores.

### Restricciones

- Entorno natural completamente tridimensional: túneles, techos, desniveles y salientes.
- Terreno inmutable durante la partida; la minería se realiza sobre nodos colocados.
- Ruta crítica más ramificaciones, sin backtracking entre niveles completados.
- Generación, validación, navegación y población en un máximo objetivo de 10 segundos en el PC de referencia.
- Un solo nivel cargado como espacio jugable; el nivel anterior se descarga al avanzar.

Jobs, Burst, pooling de buffers y generación asíncrona se introducirán después de medir el prototipo. La corrección y reproducibilidad preceden a la optimización.

## Personaje, cámara e input

El jugador utilizará un motor cinemático con cápsula, comprobaciones explícitas de suelo y control propio de pendientes, escalones, salto, retroceso y movimiento aéreo. El movimiento no dependerá de fuerzas físicas no deterministas para su control principal.

La cámara soportará órbita, colisión con escenario, encuadre contextual y un modo compatible con apuntado a distancia. Las acciones de Input System tendrán esquemas equivalentes para teclado/ratón y mando. La interfaz debe mostrar prompts según el dispositivo activo y permitir reasignaciones.

## Combate

Los sistemas compartidos incluyen:

- Salud, daño, resistencias e invulnerabilidad temporal.
- Reacciones, interrupciones, retroceso y muerte.
- Hitboxes, hurtboxes, proyectiles y autoría del daño.
- Clasificación de fuentes de daño como esquivables o inevitables.
- Efectos instantáneos, efectos periódicos y estados.
- Costes, cooldowns y modificadores de habilidades.
- Commits idempotentes para acciones de inventario activadas por eventos de animación.
- Acciones de combate reutilizables por jugador y enemigos.
- Tipos de daño corte, impacto, perforación y fuego, con un único tipo principal por acción.
- Perfil de afinidad individual con una debilidad, una resistencia opcional y sin inmunidades.
- Perfil mecánico temporal que sustituye al normal sin acumular multiplicadores.
- Pipeline único de daño: poder, acción, atributos, build, defensa, afinidad y crítico.
- Reducción de defensa mediante curva `K / (K + Defensa)` y daño válido mínimo de 1.
- Puntos débiles con collider propio que garantizan un único crítico.
- Ejecuciones por espalda modeladas como acciones contextuales, no como multiplicador posicional global.

Las definiciones equivalentes a `WeaponDefinition`, `AbilityDefinition`, `ArmorSetDefinition`, `DamageContext` y especificaciones de efectos contienen configuración; no ejecutan por sí mismas lógica dependiente de escenas.

### Especificación inicial: combate y controles

La especificación inicial se mantiene en [Combate y controles](diseno/combate-y-controles.md). Ya están confirmados targeting híbrido, mapa de controles, dos espacios de arma, tres habilidades, stamina exclusiva de esquiva, energía para habilidades, repertorios contextuales de melee, ventanas configurables de cancelación, estados base, cambio de equipo, munición, bestiario y reasignación de controles.

Los valores numéricos de stamina, energía, cooldowns, invulnerabilidad, estados, defensa y críticos son valores de prototipo. Pueden implementarse como configuración inicial, pero no deben tratarse como balance final hasta pasar por playtesting.

Siguen como datos de contenido y balance:

- Coeficientes concretos por arma, acción, habilidad y enemigo.
- Curvas exactas de escalado por atributos.
- Catálogo definitivo de armas, habilidades, munición, estados aplicados y mejoras temporales.
- Costes de fabricación de munición y materiales.
- Información avanzada desbloqueable en bestiario.

## Objetivos y ciclo del nivel

Las definiciones de objetivos producirán instancias runtime con estado propio. Las condiciones podrán componerse mediante operadores de todas, cualquiera y cantidad requerida.

Las tres familias iniciales son:

- Derrotar enemigos concretos o completar encuentros.
- Recoger y, cuando corresponda, entregar recursos.
- Activar o defender dispositivos del mundo.

El generador reservará zonas compatibles antes de colocar cada objetivo. El ciclo del nivel controla inicialización, activación, seguimiento, completado, recompensa, apertura de salida, guardado y transición. La UI observa este estado sin decidir las reglas.

## IA y encuentros

La IA se compone de percepción, navegación, selección de acción, estados de comportamiento y presentación. Los enemigos deben poder recuperarse de destinos inválidos, jugadores inalcanzables y bloqueos temporales.

Un director de encuentros calcula presupuestos a partir de profundidad, tipo de zona, objetivo, reglas especiales y estado del jugador. El aumento de dificultad prioriza composiciones y comportamientos antes que multiplicadores de vida y daño.

La primera edad contiene exactamente 6 enemigos estándar, 2 élites, 2 jefes intermedios y 1 jefe final como presupuesto de producción.

## Datos, botín y economía

Todo contenido posee un identificador estable e independiente del nombre visible. Las referencias entre definiciones se validan en el editor.

Los datos principales incluyen:

- Armas, habilidades y conjuntos de armadura.
- Perfiles de sockets por objeto, gemas, mejoras instaladas y costes asociados.
- Materiales con reglas individuales de retención al morir.
- Tablas de botín y recompensas de elección.
- Recetas, costes e instalaciones del hub.
- Enemigos, acciones, encuentros, objetivos y modificadores de nivel.

Los ScriptableObjects representan configuración de autoría, no estado mutable de una expedición. El estado runtime se crea en objetos separados.

El inventario usa espacios, no peso. La moneda normal no ocupa slot, pero se trata como recurso transportado y en riesgo. Los objetos clave, de misión o de trama se almacenan fuera de la mochila y no pueden soltarse, destruirse, venderse ni depositarse manualmente.

Los objetos soltados en el nivel activo utilizan un límite técnico de `100 slots` por nivel. Si se supera, el sistema elimina automáticamente el drop más antiguo mediante una cola FIFO. Esta regla protege rendimiento y tamaño de guardado; no debe usarse como economía visible.

Los sockets son una propiedad individual de cada arma o pieza. La rareza influye en la generación como tendencia, pero los objetos únicos pueden declarar manualmente su configuración. Las gemas instaladas y sockets añadidos forman parte del estado del objeto runtime y se pierden si se pierde ese objeto.

## Persistencia

### Perfil permanente

El perfil almacena checkpoints, materiales depositados, recetas, instalaciones, contenido desbloqueado, ajustes y versión de esquema.

### Expedición activa

El guardado de expedición almacena semilla, versión del generador, profundidad, configuración del jugador, recursos temporales, objetivos, estado del jugador e identificadores de entidades modificadas.

Al cargar, el sistema regenera el nivel desde la semilla y aplica un conjunto de diferencias: enemigos eliminados, botín recogido, objetivos actualizados, activaciones, drops soltados del nivel activo y otros estados persistentes. No se serializan mallas completas salvo que una prueba demuestre que la reconstrucción es inviable.

### Seguridad

- Escritura en archivo temporal, validación y reemplazo atómico.
- Copia de seguridad del último perfil válido.
- Guardados con versión de esquema y migraciones explícitas.
- Rechazo controlado de partidas incompatibles con otra versión del generador.
- Desbloqueo automático del checkpoint y transacciones separadas para los depósitos elegidos por el jugador.
- Guardado de seguridad antes de entrar en una expedición.
- `Guardar y salir` crea una suspensión de un solo uso y obliga a abandonar la sesión activa.
- Cerrar inesperadamente no confirma el progreso obtenido durante la run.

Los DTO equivalentes a `ProfileSave` y `RunSave` no exponen directamente componentes de Unity ni referencias a objetos de escena.

## UI, audio y presentación

La UI incluye HUD, objetivos, inventario, equipamiento, elección de recompensas, checkpoints, hub, pausa, guardado, ajustes y accesibilidad. Toda pantalla interactiva debe ser navegable con mando y mostrar foco visible.

El audio utilizará estados de música, ambientes por zona y reproducción agrupada de efectos. VFX, animación, iluminación y postprocesado se introducirán primero con placeholders y se reemplazarán después de estabilizar el bucle.

## Rendimiento y observabilidad

- Objetivo de 60 FPS en un PC de referencia documentado antes de la optimización final.
- Presupuesto máximo objetivo de 10 segundos para generar y preparar un nivel.
- Perfilado separado de CPU, GPU, memoria, GC, navegación, generación e IA.
- Pooling para entidades y efectos de alta frecuencia cuando aporte una mejora medida.
- Métricas de generación: tiempo por fase, reintentos, triángulos, memoria y cobertura navegable.
- Panel runtime y gizmos para semillas, rutas, zonas, objetivos, encuentros y estados de IA.

## Preparación para modos multijugador futuros

La primera entrega no contiene red. Los mundos multijugador y Remote Play Together se abordarán después. Para evitar bloqueos evidentes:

- Entidades y contenido utilizan identificadores estables.
- Las reglas reciben comandos explícitos y emiten resultados observables.
- Presentación y simulación mantienen responsabilidades separadas.
- El estado compartible no depende de referencias directas a escenas.

No se construirán abstracciones de transporte, predicción o autoridad hasta que el cooperativo entre formalmente en alcance.

## Validación automatizada

Las herramientas de editor deben rechazar identificadores duplicados, referencias ausentes, tablas de botín vacías, recetas imposibles, objetivos incompatibles con biomas y contenido sin presentación provisional. Las pruebas y criterios completos se encuentran en [Hitos de desarrollo](hitos-de-desarrollo.md#hito-8--escalado-optimización-y-entrega).
