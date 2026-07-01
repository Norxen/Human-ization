# Estado consolidado del diseño

[Índice](../README.md) · [Decisiones](../decisiones/registro.md) · [Hitos](../hitos-de-desarrollo.md) · [English version](../../../en/project/design/design-status.md)

**Estado:** inicial, pendiente de especificaciones detalladas por sistema.

Este documento recoge las reglas confirmadas hasta ahora. Tiene prioridad sobre formulaciones antiguas más generales cuando exista alguna diferencia.

## Alcance de la primera entrega

- Juego de acción roguelike 3D en tercera persona para Windows PC.
- Single-player, teclado/ratón y mando.
- Edad de Piedra completa con 50 niveles.
- Checkpoints en 10, 20, 30, 40 y 50.
- Niveles especiales en 9, 19, 29, 39 y 49.
- Nivel 50 como prueba final de la edad.
- Niveles normales de aproximadamente 4–7 minutos.
- Placeholders hasta estabilizar sistemas y contenido.

Los mundos multijugador y la integración tipo Remote Play Together se diseñarán después de la primera entrega. El backend futuro se limitará inicialmente a cuentas, compras y derechos de contenido; no será autoridad del gameplay.

## Runs, semillas y niveles especiales

- Cada run utiliza como semilla el timestamp UTC local de su creación.
- La semilla se guarda para reconstrucción, guardado y reproducción de errores.
- La selección de niveles especiales cambia en cada run y es determinista para su semilla.
- Las cuatro familias especiales aparecen al menos una vez entre los cinco niveles especiales.
- La quinta aparición repite una familia al azar.
- No se permiten familias iguales en niveles especiales consecutivos.

Las familias iniciales son supervivencia, desafío de élites, anomalía de objetivos y caza de jefe. La caza de jefe utiliza 2 jefes intermedios. Si aparece dos veces, ambos se utilizan antes de repetir. Sus aliados y composición dependen de la profundidad. El nivel 50 contiene 1 jefe final único y constituye la prueba necesaria para completar la edad.

## Checkpoints y finalización de una run

Al alcanzar un checkpoint:

- Se desbloquea automáticamente como posible inicio de futuras runs.
- El jugador decide qué materiales y moneda deposita permanentemente.
- Lo depositado deja de estar disponible para continuar la run.
- Lo no depositado permanece transportado y continúa en riesgo.
- El jugador puede reconstruir gratuitamente su selección de habilidades.
- El jugador puede continuar con su configuración actual o extraer al hub.

Extraer desde un checkpoint finaliza la run con éxito y deposita el 100% de lo transportado.

El jugador también puede abandonar en cualquier momento. Abandonar requiere confirmación, finaliza la run y destruye todo lo transportado: equipamiento inicial, armas, piezas de armadura, gemas, habilidades adquiridas, objetos únicos, moneda y materiales no depositados. Los checkpoints y recursos ya confirmados en el perfil no se pierden. Las excepciones futuras deberán documentarse explícitamente.

## Muerte y retención

La muerte es una derrota involuntaria y no usa la misma penalización que el abandono.

- Se conserva un 3% de los materiales apilables y moneda por cada piso completado desde el último checkpoint.
- El máximo normal antes del siguiente checkpoint es 27% tras nueve pisos.
- La retención solo se aplica a materiales apilables y moneda.
- Armas, armaduras, gemas instaladas, habilidades adquiridas y objetos únicos se pierden.
- La fórmula se reinicia al comenzar el siguiente tramo desde un checkpoint.

## Guardado de suspensión

- El guardado durante una run es siempre intencional.
- La acción disponible es `Guardar y salir` desde el menú de pausa.
- Guarda el estado exacto y obliga a volver al menú principal.
- No existe la opción de guardar y continuar jugando.
- La suspensión es de un solo uso y se consume al reanudarla.
- Morir o abandonar elimina cualquier suspensión de esa run.
- Un cierre inesperado no confirma progreso obtenido desde el último estado permanente.

El objetivo del guardado es permitir una interrupción temporal en el mundo real, no deshacer consecuencias de gameplay.

## Experiencia, niveles y atributos

La experiencia obtenida se liquida al finalizar la run:

| Resultado | Experiencia conservada |
| --- | ---: |
| Extracción desde checkpoint | 100% |
| Muerte | 30% |
| Abandono fuera de checkpoint | 30% |
| Desconexión o cierre inesperado | 0% no confirmado |

`Guardar y salir` no liquida la experiencia: la mantiene dentro de la suspensión.

Cada nivel produce dos clases de crecimiento:

- Crecimiento automático de estadísticas mediante una curva RPG.
- Puntos de especialización transparentes y asignables, similares conceptualmente a los EV de Pokémon.

Los puntos tienen límites totales y por atributo. Se pueden reasignar en el hub o en checkpoints pagando moneda normal del juego. La interfaz debe mostrar el resultado antes de confirmar. Si la experiencia finalmente retenida reduce el nivel, se recalculan los atributos y se revierten asignaciones que hayan dejado de ser válidas.

Los cinco atributos principales son:

- **Vitalidad:** vida máxima, curación recibida y resistencia a estados físicos.
- **Fuerza:** armas pesadas, daño de impacto, empuje y ruptura contra enemigos.
- **Destreza:** armas ligeras, armas a distancia, probabilidad crítica y velocidad técnica.
- **Resistencia:** stamina de esquiva, recuperación de stamina y resistencia a empujes, derribos e interrupciones.
- **Concentración:** energía, habilidades, efectos de estado y resistencia a estados mentales o elementales.

El jugador no tiene barra de postura acumulativa. Su estabilidad se expresa mediante resistencia a desplazamiento, derribo o interrupción causada por acciones concretas.

Las runs pueden añadir modificadores positivos y negativos sobre estos valores. Los modificadores desaparecen al finalizar la run.

Las estadísticas derivadas confirmadas se agrupan en supervivencia, recursos, daño y control:

- **Supervivencia:** vida máxima, defensa física, defensa elemental y curación recibida.
- **Recursos:** stamina máxima, regeneración de stamina, coste de esquiva, energía máxima y regeneración de energía.
- **Daño:** poder físico, poder de habilidad, probabilidad crítica, daño crítico y potencia de ruptura.
- **Control:** resistencia a interrupción, empuje, derribo y estados.

## Moneda y materiales

La moneda normal se comporta como un material apilable transportado:

- Puede depositarse parcialmente en checkpoints.
- La extracción conserva el 100%.
- La muerte aplica la fórmula de 3% por piso.
- El abandono pierde el 100% no depositado.
- El saldo depositado puede utilizarse en hub y checkpoints.

La moneda premium o los derechos de compra, si se introducen, nunca compartirán estas reglas de pérdida.

## Equipamiento e inventario

- Dos espacios de arma intercambiables sin restricción entre melee y rango.
- Cuatro conjuntos de armadura con tres piezas cada uno: cabeza, torso y piernas.
- Las 12 piezas tienen estadísticas propias y pueden combinarse.
- Las piezas pueden mejorarse y aceptar gemas obtenidas durante la run.
- Mejoras y gemas permanecen asociadas a su pieza; perder la pieza implica perderlas.
- El equipo encontrado puede compararse y equiparse durante un nivel.
- No existe sistema de peso ni penalización de movimiento por carga.
- La mochila tiene capacidad limitada por espacios.
- Mochila base propuesta: `20 slots`; ampliaciones permanentes de `+4 slots`; máximo inicial propuesto `32 slots`.
- El equipo puesto no ocupa mochila.
- Armas, armaduras y gemas no equipadas ocupan mochila.
- Materiales, munición y consumibles se apilan.
- La moneda normal no ocupa slot, pero sigue siendo recurso transportado y en riesgo.
- Los objetos clave, de misión o de trama no ocupan mochila, no se sueltan, no se destruyen manualmente, no se venden y no se depositan como material.
- El jugador puede soltar objetos normales durante la run.
- Los drops soltados tienen límite técnico de `100 slots` por nivel activo.
- Si se supera el límite, los drops funcionan como cola FIFO y se elimina automáticamente el más antiguo.
- Al avanzar de nivel, morir o abandonar, los drops no recuperados se pierden.
- `Guardar y salir` debe persistir los drops del nivel activo dentro del guardado de expedición.

Tamaños de pila iniciales:

| Categoría | Tamaño de pila |
| --- | ---: |
| Material común | `99` |
| Material raro | `20` |
| Material especial | `5` |
| Piedras pequeñas | `50` |
| Flechas simples | `30` |
| Proyectiles pesados | `10` |
| Proyectiles incendiarios | `8` |
| Curación básica | `3` |
| Curación fuerte | `2` |
| Buffs, antídotos o utilidad | `5` |
| Gema genérica por tipo/calidad | `10` |
| Gema con estadísticas individuales | No apila |
| Armas | No apilan |
| Armaduras | No apilan |

Las reglas detalladas se mantienen en [Inventario y equipamiento](inventario-y-equipamiento.md).

## Gemas y sockets

- Las gemas son un recurso de alto valor y alto riesgo.
- Pueden estar depositadas, en mochila, instaladas en equipo o perdidas por resultado de run.
- Una gema depositada es segura.
- Una gema en mochila está en riesgo.
- Una gema instalada da poder inmediato, pero queda ligada al objeto y se pierde si el objeto se pierde.
- Insertar gema tiene coste bajo o puede ser gratuito.
- Retirar gema tiene coste y no destruye la gema.
- Insertar y retirar gemas solo se permite en hub o checkpoint.
- Durante combate o exploración normal no se cambian gemas.
- Se pueden añadir sockets a un arma o pieza si el objeto no alcanzó su máximo.
- Añadir sockets solo se permite en hub o checkpoint y cuesta moneda/materiales.
- Si se pierde el objeto, se pierden sockets añadidos y gemas instaladas.
- Los sockets son una propiedad individual del objeto, no del rol de la pieza.
- Armas y armaduras pueden tener sockets.
- Cada objeto define `socketsIniciales`, `socketsMaximos`, `socketsActuales` y costes asociados.
- La rareza influye como tendencia, no como tabla rígida.
- Los objetos únicos pueden tener configuración manual y romper tendencias normales.
- No hay colores de socket en primera versión.
- Como presupuesto interno de diseño, una build normal debería tener alrededor de `3–5 sockets` equipados y una build muy optimizada `6–8 sockets`.

## Habilidades

- La Edad de Piedra contiene un catálogo inicial de 8 habilidades.
- El jugador equipa exactamente 3 antes de iniciar la run.
- Solo puede seleccionar habilidades desbloqueadas en su perfil.
- Puede reconstruir gratuitamente esa selección en cada checkpoint.
- Las habilidades activas consumen energía compartida y tienen cooldown individual.
- Durante la run puede encontrar mejoras temporales para las habilidades activas.
- Las mejoras temporales pueden reducir coste, reducir cooldown, aumentar daño, aumentar duración, añadir estado, modificar área o añadir carga extra.
- Las mejoras temporales se pierden al terminar la run.
- El progreso permanente desbloquea nuevas habilidades o mejoras fuera de run.

## Munición y consumibles

- Las armas a distancia consumen munición apilable transportada.
- Cada arma declara sus proyectiles y su ciclo de preparación.
- Las armas ranged físicas iniciales no usan recarga tipo shooter moderno.
- Arco, honda y jabalina preparan cada disparo o lanzamiento.
- Si la acción se cancela antes del punto de disparo o lanzamiento, no consume munición.
- La munición básica debe ser relativamente abundante; la munición potente o especial debe ser limitada.
- La munición se obtiene mediante loot, cofres, campamentos, cadáveres, recompensas, recursos del entorno y fabricación rápida fuera de combate o en checkpoint.
- Flechas y jabalinas pueden tener recuperación parcial; piedras comunes normalmente no y munición especial no.
- La munición sigue las reglas de retención de materiales apilables.
- Existen 5 espacios de acceso rápido vinculados a objetos reales de la mochila.
- La curación se realiza mediante consumibles; no existe un frasco gratuito confirmado.
- Un consumible solo se descuenta cuando su evento de animación solicita un commit válido.
- Si el uso se interrumpe antes del commit, no se consume ni aplica efecto.

## Combate confirmado

- Ritmo de acción rápido.
- Asistencia direccional suave para melee.
- Apuntado explícito con retícula para ataques a distancia.
- Lock-on duro opcional, con cambio de objetivo y ruptura por muerte, distancia o pérdida prolongada de visibilidad.
- Al apuntar a distancia, la retícula tiene prioridad y permite corrección manual aunque exista lock-on.
- La esquiva es universal y consume stamina.
- La stamina se usa exclusivamente para esquivar; sprint, salto y ataques no la consumen.
- Stamina base: `100`; coste base de esquiva: `35`; retraso de recuperación: `0.6 s`; regeneración base: `30 stamina/s`.
- La esquiva dura `0.65 s` y su invulnerabilidad base va de `0.08 s` a `0.32 s`.
- Energía base: `100`; regeneración pasiva base: `5 energía/s`.
- Las habilidades ligeras, medias y fuertes usan respectivamente costes `25`, `40` y `60`, con cooldowns `6–8 s`, `10–14 s` y `18–25 s`.
- Equipamiento, gemas y atributos pueden modificar máximo, regeneración y coste de stamina.
- Bloqueo y parry dependen de las acciones aportadas por el arma.
- Las acciones utilizan ventanas configurables de cancelación.
- Los ataques ligeros pueden cancelarse con esquiva durante recuperación.
- Ataques pesados y habilidades definen sus propias ventanas.
- La invulnerabilidad de esquiva solo bloquea fuentes marcadas como esquivables; no evita caídas, zonas de muerte ni daño inevitable.
- Durante la esquiva se mantiene la colisión con geometría estática y se ignoran cuerpos de enemigos.
- Ataques e impactos utilizan ventanas configurables, hitboxes de arma y resolución única por acción/objetivo.
- El movimiento de acciones se divide en preparación, impacto y recuperación.
- Los ataques ligeros permiten más corrección; los ataques pesados y cargados comprometen más al jugador.
- En ranged, la retícula tiene prioridad sobre la orientación del cuerpo.
- Durante combate solo se permite cambiar entre las 2 armas equipadas, cambiar/usar consumible rápido y abrir pausa. Cambiar armadura, gemas, habilidades, armas asignadas, mochila o build queda bloqueado.
- El estado `en combate` termina tras `6 s` fuera de amenaza, sin enemigos activos cerca ni daño reciente.

El mapa de input confirmado, los controles de acceso rápido y los detalles técnicos se mantienen en [Combate y controles](combate-y-controles.md).

## Tipos de daño

- Cuatro tipos iniciales: corte, impacto, perforación y fuego.
- Un único tipo principal por acción durante la primera entrega.
- Cada enemigo puede tener una debilidad `×1.25` y una resistencia opcional `×0.75`; el resto recibe `×1.00`.
- No existen inmunidades absolutas.
- Un perfil mecánico temporal puede reemplazar las afinidades al romper armadura, exponer un punto débil o cambiar de fase.
- Solo existe un perfil activo; los multiplicadores no se acumulan.
- Los estados alterados son independientes de los tipos de daño.

## Estados alterados

- El jugador no tiene barra de postura.
- Algunos enemigos pueden tener una barra de ruptura o exposición propia.
- Romper esa defensa especial activa una ventana de castigo visible.
- Las acciones declaran explícitamente qué estados pueden aplicar; el tipo de daño no los aplica por defecto.

Estados base confirmados:

| Estado | Afecta a | Resumen |
| --- | --- | --- |
| Interrumpido | Jugador y enemigos | Cancela la acción actual sin inmovilizar necesariamente. |
| Empujado | Jugador y enemigos | Desplaza al objetivo por impacto. |
| Derribado | Jugador y enemigos | Hace caer al objetivo y exige levantarse. |
| Aturdido | Jugador y enemigos | Bloquea movimiento y acciones durante poco tiempo. |
| Quemado | Jugador y enemigos | Aplica daño durante tiempo. |
| Ralentizado | Jugador y enemigos | Reduce movimiento y/o velocidad de acción. |
| Vulnerable | Principalmente enemigos | Aumenta daño recibido durante una ventana concreta. |
| Expuesto | Solo enemigos concretos | Resultado de romper armadura, guardia, concentración u otra defensa especial. |

Los estados iguales no se apilan infinitamente. Reaplicar un estado renueva duración o incrementa acumulación hasta un límite. Interrupción, empuje, derribo y aturdimiento tienen prioridad como estados de control.

Rangos iniciales de prototipo:

| Estado | Jugador | Enemigos |
| --- | ---: | ---: |
| Interrumpido | Instantáneo + recovery corto | Instantáneo + recovery corto |
| Empujado | `0.20–0.40 s` | `0.20–0.60 s` |
| Derribado | `1.00–1.40 s` | `1.50–2.50 s` |
| Aturdido | `0.50–0.90 s` | `1.00–2.00 s` |
| Quemado | `3–5 s` | `4–8 s` |
| Ralentizado | `2–4 s` | `3–6 s` |
| Vulnerable | Raro o no aplicable | `3–6 s` |
| Expuesto | No aplicable | `4–8 s` |

## Daño, críticos y puntos débiles

- El daño parte del poder de arma, coeficiente de acción, escalado con uno o dos atributos y modificadores de build.
- La defensa reduce mediante `K / (K + Defensa)` y nunca mediante resta directa. `K = 100` como valor inicial de prototipo.
- Después se aplican afinidad y, cuando corresponda, un único multiplicador crítico.
- El daño válido mínimo es 1.
- El cálculo interno usa decimales y el daño mostrado se redondea al entero más cercano.
- La probabilidad crítica depende de la build, utiliza `×1.50` como multiplicador base, tiene límite inicial de `50%` y daño crítico máximo inicial `×2.00`.
- Golpear un punto débil garantiza crítico, pero no se acumula con un crítico aleatorio.
- Los puntos débiles pueden ser permanentes, temporales o condicionales y requieren comunicación visual.
- Los golpes normales por detrás no tienen bonus; las ejecuciones por espalda son acciones contextuales.

## Bestiario e información descubierta

- El jugador no conoce todas las afinidades desde el inicio.
- El combate muestra feedback inmediato con `Eficaz`, `Resistido` o daño normal sin mensaje especial.
- El bestiario registra información mediante evidencia repetida.
- Puede registrar debilidad, resistencia, puntos débiles descubiertos, estados efectivos y drops conocidos.
- Los jefes pueden revelar información por fases.
- Se consulta fuera de combate o desde pausa.
- Inicialmente muestra categorías, no números internos exactos.
- La información avanzada puede desbloquearse más adelante.

## Reasignación de controles

- Todos los controles serán reasignables.
- Presets iniciales: teclado/ratón, mando Xbox y accesibilidad/simple.
- Si un input ya está usado, el sistema avisa y permite reemplazar o cancelar.
- Se permiten duplicados solo si no comparten contexto.
- Movimiento, cámara, ataque primario, esquiva, interactuar y pausa no pueden quedar sin asignar.
- Debe existir restaurar valores por defecto.
- Los prompts de UI deben actualizarse según input activo.

Las armas a distancia tienen acción primaria y secundaria, normalmente disparo y apuntado o función alternativa. Las armas melee utilizan repertorios contextuales que pueden incluir cadena ligera, ataque pesado o cargado, ataque tras esquiva, ataque en carrera o aéreo y acción defensiva/técnica.

## Contenido confirmado

| Categoría | Cantidad |
| --- | ---: |
| Enemigos estándar | 6 |
| Variantes élite | 2 |
| Jefes intermedios | 2 |
| Jefe final | 1 |
| Armas | 6 |
| Habilidades | 8 |
| Conjuntos de armadura | 4 |
| Piezas de armadura | 12 |
| Familias de nivel especial | 4 |

## Pendiente de diseño detallado

- Ordenación, filtros y UI detallada de mochila.
- Costes y requisitos de ampliaciones permanentes de mochila.
- Curvas de experiencia, nivel máximo y límites de especialización.
- Costes de reasignación de atributos.
- Costes concretos de sockets, retirada de gemas y catálogo de gemas.
- Reglas de generación de rareza y sockets por profundidad.
- Coeficientes concretos por arma, acción, habilidad y enemigo.
- Valores finales tras playtesting de stamina, energía, cooldowns, invulnerabilidad, estados, defensa y críticos.
- Curvas exactas de escalado por atributos.
- Catálogo definitivo de habilidades, armas, munición, estados aplicados y mejoras temporales.
- Detalle de fabricación de munición y costes de materiales.
- Reglas avanzadas de información desbloqueable en bestiario.
- Excepciones futuras a la pérdida total de equipo.
