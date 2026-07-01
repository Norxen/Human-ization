# Combate y controles

[Índice](../README.md) · [Diseño consolidado](estado-del-diseno.md) · [Decisiones](../decisiones/registro.md) · [English version](../../../en/project/design/combat-and-controls.md)

**Estado:** especificación inicial con valores de prototipo. Las reglas estructurales están confirmadas; los números deben validarse mediante playtesting antes de considerarse balance final.

## Principios

- Combate de acción rápido, sin consumo de stamina para ataques, sprint o salto.
- Esquiva universal y defensas adicionales determinadas por el arma.
- Configuraciones mixtas con melee, rango, habilidades, armadura y gemas.
- Paridad funcional entre teclado/ratón y mando Xbox.
- Las ventanas de acción pertenecen a datos configurables, no a condiciones dispersas en componentes.

## Equipamiento de combate

- El jugador dispone de 2 espacios de arma intercambiables.
- Cada espacio admite armas melee o a distancia.
- Solo un arma está activa y cambiarla sustituye su repertorio completo.
- El jugador equipa 3 habilidades de un catálogo inicial de 8.
- Las habilidades se preseleccionan antes de la run y pueden cambiarse gratuitamente en checkpoints.
- La armadura tiene 3 piezas: cabeza, torso y piernas.
- La Edad de Piedra contiene 4 conjuntos, 12 piezas en total.
- Las piezas pueden mezclarse, mejorarse y equipar gemas.

### Cambio de equipo

Durante exploración está permitido:

- Cambiar armas equipadas.
- Cambiar armadura.
- Cambiar gemas si el sistema está disponible desde inventario.
- Cambiar consumibles rápidos.
- Reorganizar la mochila.

Durante combate está permitido:

- Cambiar entre las 2 armas ya equipadas.
- Cambiar el consumible rápido seleccionado.
- Usar consumibles rápidos.
- Abrir el menú de pausa.

Durante combate no está permitido:

- Cambiar armadura.
- Cambiar gemas.
- Cambiar habilidades activas.
- Cambiar las armas asignadas a los 2 espacios.
- Reorganizar libremente la mochila.
- Modificar la build.

En checkpoint está permitido:

- Cambiar gratuitamente las 3 habilidades activas.
- Gestionar inventario.
- Depositar materiales y moneda.
- Cambiar equipo.
- Mejorar o equipar gemas si el sistema está disponible.

El estado `en combate` empieza cuando un enemigo detecta o agrede al jugador, cuando el jugador daña a un enemigo o cuando alerta enemigos. Termina cuando no hay enemigos activos cerca, no existe daño reciente causado o recibido y pasan `6 s` fuera de amenaza.

### Habilidades durante la run

- El jugador entra a la run con 3 habilidades elegidas entre las desbloqueadas en su perfil.
- Solo puede cambiar esas 3 habilidades activas en checkpoints.
- Cambiarlas en checkpoint es gratuito.
- Durante la run puede encontrar mejoras temporales para sus habilidades activas.
- Las mejoras temporales pueden reducir coste, reducir cooldown, aumentar daño, aumentar duración, añadir estado, modificar área o añadir una carga extra.
- Las mejoras temporales se pierden al terminar la run.
- El progreso permanente desbloquea nuevas habilidades o mejoras fuera de run.
- La primera versión no convierte directamente mejoras temporales de run en permanentes.

## Acciones de arma

Las armas a distancia ofrecen una acción primaria y una secundaria, normalmente disparar y apuntar, aunque una definición puede proporcionar una función alternativa.

Las armas melee utilizan un repertorio contextual que puede incluir:

- Cadena de ataques ligeros.
- Ataque pesado o cargado.
- Ataque después de esquiva.
- Ataque en carrera o aéreo.
- Acción defensiva o técnica.
- Variantes según pulsación, pulsación mantenida y estado del personaje.

La esquiva es universal. Bloqueo y parry solo existen cuando el arma activa los proporciona.

## Targeting

- Melee utiliza asistencia direccional suave.
- El apuntado a distancia utiliza retícula explícita.
- El lock-on duro es opcional y funciona como toggle.
- El objetivo puede cambiarse con el stick derecho o movimiento lateral equivalente del ratón.
- El lock termina por muerte, distancia máxima o pérdida de visibilidad durante un margen configurable.
- Al apuntar a distancia, la retícula tiene prioridad. Si existe lock, comienza centrada en el objetivo y permite corrección manual.
- En mando existe asistencia configurable `Desactivada`, `Baja` o `Normal`.
- La asistencia aplica ralentización ligera sobre objetivo y magnetismo moderado al iniciar un disparo.
- Nunca selecciona objetivos fuera de pantalla o sin visibilidad.
- El ratón no utiliza asistencia de apuntado.

## Recursos

### Stamina

- Se utiliza exclusivamente para esquivar.
- Stamina máxima base: `100`.
- Coste base de esquiva: `35`.
- Permite 2 esquivas seguras desde stamina completa.
- La tercera esquiva requiere haber recuperado al menos `5` de stamina.
- La stamina se consume al iniciar la esquiva.
- Si no hay stamina suficiente, la esquiva no se ejecuta.
- La stamina no se regenera durante la esquiva.
- Tras esquivar, existe un retraso antes de recuperar stamina.
- Retraso base de recuperación: `0.6 s`.
- Regeneración base tras el retraso: `30 stamina/s`.
- Atributos, equipo y gemas pueden modificar sus parámetros.
- Sprint, salto y ataques no consumen stamina.

### Energía

- Las 3 habilidades activas consumen una reserva compartida de energía.
- Energía máxima base: `100`.
- Regeneración pasiva base: `5 energía/s`.
- Cada habilidad tiene coste propio y cooldown individual.
- Una habilidad exige energía suficiente y cooldown disponible.
- Concentración modifica energía máxima, regeneración de energía, potencia o duración de habilidades y eficacia de estados aplicados por habilidades.
- Equipo, gemas y modificadores de run pueden aumentar regeneración, reducir costes, aumentar energía máxima o mejorar cooldowns.
- La recuperación de energía no depende de golpear enemigos como regla base.
- Algunas armas, gemas o habilidades pueden recuperar energía al impactar, matar o exponer enemigos como efecto especial.

Costes y cooldowns base de habilidades:

| Categoría | Coste | Cooldown |
| --- | ---: | ---: |
| Ligera | `25` | `6–8 s` |
| Media | `40` | `10–14 s` |
| Fuerte | `60` | `18–25 s` |

### Munición

- Las armas a distancia consumen munición transportada.
- Cada arma declara los tipos de proyectil compatibles y su comportamiento de carga.
- Arcos, hondas y futuras armas pueden usar ciclos de preparación diferentes.
- La munición ocupa pilas de inventario y sigue las reglas de depósito, muerte y abandono de los materiales apilables.
- No existe recarga tipo shooter moderno para las armas físicas iniciales.
- Las armas ranged físicas preparan cada disparo.
- Si una acción se cancela antes del punto de disparo o lanzamiento, no consume munición.
- La recarga manual solo aparece cuando una definición futura de arma la requiera explícitamente.

Munición inicial de prototipo:

| Munición | Tamaño de pila | Uso |
| --- | ---: | --- |
| Piedras pequeñas | `50` | Honda; bajo daño, muy común. |
| Flechas simples | `30` | Arco; daño fiable. |
| Proyectiles pesados | `10` | Jabalinas o lanzamientos pesados; daño alto o ruptura. |
| Proyectiles incendiarios | `8` | Fuego o estado; raros. |

Obtención durante la run:

- Loot directo en niveles, cofres, campamentos, cadáveres y recompensas.
- Recursos del entorno.
- Fabricación rápida fuera de combate o en checkpoint.
- Aparición de munición común ligeramente adaptada a builds ranged, sin garantizar recursos infinitos.

Recuperación parcial:

- Flechas normales: recuperables parcialmente tras combate.
- Jabalinas o proyectiles pesados: recuperables si quedan clavados o accesibles.
- Piedras comunes: normalmente no merece la pena recuperarlas.
- Incendiarias y munición especial: no recuperables.

La munición básica debe ser relativamente abundante. La munición potente o especial debe ser limitada. El objetivo inicial es que ranged físico sea una opción real si el jugador invierte en Destreza/equipo, sin eliminar la relevancia del melee.

## Atributos y estadísticas derivadas

Los cinco atributos principales son:

| Atributo | Función principal | Afecta a |
| --- | --- | --- |
| Vitalidad | Supervivencia física | Vida máxima, curación recibida y resistencia a estados físicos. |
| Fuerza | Potencia física bruta | Armas pesadas, daño de impacto, empuje y ruptura contra enemigos. |
| Destreza | Precisión y agilidad ofensiva | Armas ligeras, armas a distancia, probabilidad crítica y velocidad técnica. |
| Resistencia | Aguante corporal | Stamina de esquiva, recuperación de stamina y resistencia a empujes, derribos e interrupciones. |
| Concentración | Control mental y energético | Energía, habilidades, efectos de estado y resistencia a estados mentales o elementales. |

La Resistencia no representa una barra de postura del jugador. El jugador no tiene postura acumulativa. Su estabilidad se expresa mediante resistencia a desplazamiento, derribo o interrupción causada por ataques concretos.

### Supervivencia

| Estadística | Definición |
| --- | --- |
| Vida máxima | Daño total que puede recibir antes de morir. Escala principalmente con Vitalidad. |
| Defensa física | Reduce daño de Corte, Impacto y Perforación mediante la fórmula de defensa. Proviene de armadura, mejoras, gemas y algunos atributos. |
| Defensa elemental | Reduce daño de Fuego. Proviene de armadura, gemas, consumibles o efectos. |
| Curación recibida | Modificador a curas recibidas. Escala con Vitalidad, equipo y efectos. |

### Estadísticas de recursos

| Estadística | Definición |
| --- | --- |
| Stamina máxima | Recurso usado exclusivamente para esquivar. Escala con Resistencia y equipo. |
| Regeneración de stamina | Velocidad de recuperación tras su retraso. Escala con Resistencia. |
| Coste de esquiva | Coste de ejecutar una esquiva. Puede modificarse con equipo, gemas o efectos. |
| Energía máxima | Recurso compartido por habilidades activas. Escala con Concentración. |
| Regeneración de energía | Recuperación pasiva base de `5 energía/s`, modificable por Concentración, equipo, gemas y efectos especiales. |

### Daño

| Estadística | Definición |
| --- | --- |
| Poder físico | Base ofensiva de armas físicas. Escala con Fuerza y/o Destreza según arma y acción. |
| Poder de habilidad | Base ofensiva o utilitaria de habilidades. Escala con Concentración y, si procede, un atributo secundario. |
| Probabilidad crítica | Probabilidad de aplicar crítico aleatorio. Depende de Destreza, equipo, gemas y efectos. |
| Daño crítico | Multiplicador aplicado por crítico o punto débil. Base confirmada: `×1.50`. |
| Potencia de ruptura | Capacidad de llenar barras de ruptura de enemigos concretos. Depende de Fuerza, arma y acción. |

### Control

| Estadística | Definición |
| --- | --- |
| Resistencia a interrupción | Reduce la probabilidad o severidad de que ciertos golpes cancelen acciones del jugador. No evita daño. |
| Resistencia a empuje | Reduce distancia o intensidad de desplazamientos forzados. |
| Resistencia a derribo | Reduce probabilidad, acumulación o duración de derribos. |
| Resistencia a estados | Reduce duración o acumulación de estados alterados. Inicialmente será una resistencia general; solo se dividirá por familias si el balance lo exige. |

## Cancelaciones e invulnerabilidad

- Cada acción define ventanas de cancelación y compromiso.
- Los ataques ligeros pueden cancelarse con esquiva durante su recuperación.
- Ataques pesados y habilidades definen sus propias ventanas.
- La esquiva contiene una ventana de invulnerabilidad configurable.
- La invulnerabilidad solo ignora fuentes marcadas como esquivables: ataques, proyectiles y trampas compatibles.
- Caídas, zonas de muerte y daño declarado inevitable ignoran la invulnerabilidad.
- Sin lock-on, la esquiva sigue una dirección relativa a la cámara.
- Con lock-on, delante se acerca al objetivo, atrás se aleja y los laterales orbitan.
- Sin input direccional, la esquiva se aleja del objetivo bloqueado o retrocede respecto al personaje.
- La esquiva consume stamina al comenzar y no se ejecuta sin suficiente recurso.
- Durante su fase activa colisiona con geometría estática, pero ignora la colisión corporal de enemigos.
- Duración total base de esquiva: `0.65 s`.
- Ventana invulnerable base: de `0.08 s` a `0.32 s`.
- Invulnerabilidad total base: `0.24 s`.
- Antes de `0.08 s`, el arranque sigue siendo vulnerable.
- Después de `0.32 s`, el desplazamiento y la recuperación vuelven a ser vulnerables.

Cada ataque divide su control de movimiento en preparación, fase activa y recuperación. La preparación permite orientación parcial, la fase activa limita o bloquea el giro y la recuperación devuelve gradualmente el control. El avance lo dirige el motor mediante datos de la acción, no mediante root motion bruto.

### Movimiento y giro por tipo de acción

| Tipo de acción | Giro en preparación | Giro en impacto | Movimiento |
| --- | --- | --- | --- |
| Ataque ligero | Alto | Bajo/medio | Avance corto. |
| Cadena ligera | Medio | Bajo | Avance corto acumulado. |
| Ataque pesado | Medio | Muy bajo | Avance medio/fuerte. |
| Ataque cargado | Bajo | Casi nulo | Avance fuerte o fijo. |
| Ataque tras esquiva | Alto al inicio | Bajo | Avance direccional. |
| Ataque aéreo | Medio | Bajo | Caída o impulso controlado. |
| Habilidad | Variable | Según definición | Según habilidad. |
| Disparo sin apuntar | Alto | Alto | Movimiento reducido. |
| Disparo apuntando | Alto con retícula | Alto con retícula | Movimiento lento. |

Los ataques ligeros perdonan más corrección. Los ataques pesados y cargados comprometen más al jugador. En ranged, la retícula tiene prioridad sobre la orientación del cuerpo.

## Detección de impactos

- Las hitboxes melee se vinculan a los huesos del arma.
- Los timings de animación activan y desactivan las ventanas de impacto.
- Cada acción tiene un identificador y solo puede golpear una vez a cada objetivo, salvo acciones declaradas multi-hit.
- Los proyectiles utilizan detección continua o barridos para evitar atravesar objetivos rápidos.
- Los eventos de animación señalan timings; el sistema de combate es el único responsable de resolver y aplicar daño.

## Tipos, afinidades y vulnerabilidades

El sistema utiliza cuatro tipos iniciales:

- **Corte**.
- **Impacto**.
- **Perforación**.
- **Fuego**.

Cada acción ofensiva tiene un único tipo principal. La primera entrega no divide un impacto en componentes de varios tipos.

### Perfil de afinidad

Cada enemigo puede declarar:

- Una debilidad como máximo: `×1.25`.
- Una resistencia opcional como máximo: `×0.75`.
- Daño normal para los tipos restantes: `×1.00`.
- Ninguna inmunidad absoluta.

Las afinidades pertenecen al enemigo individual. Las familias sirven como presets de autoría, pero no imponen una tabla global.

### Perfil mecánico temporal

Enemigos avanzados, élites y jefes pueden sustituir temporalmente su perfil cuando el jugador activa una mecánica visible, como romper armadura, exponer un punto débil, interrumpir un ataque o cambiar una fase.

- Solo existe un perfil activo a la vez.
- El perfil temporal reemplaza al normal; sus multiplicadores no se acumulan.
- Sigue limitado a una debilidad y una resistencia opcional.
- Los enemigos normales no necesitan vulnerabilidades mecánicas.
- Los élites pueden tener una mecánica temporal sencilla.
- Los jefes pueden cambiar perfiles por fases o partes rompibles.

Ejemplo:

| Estado de caballero blindado | Corte | Impacto | Perforación | Fuego |
| --- | ---: | ---: | ---: | ---: |
| Armadura intacta | ×0.75 | ×1.25 | ×1.00 | ×1.00 |
| Armadura rota | ×1.00 | ×1.00 | ×1.25 | ×1.00 |

El feedback utiliza número/color de daño y mensajes breves `Eficaz` o `Resistido`. Los cambios mecánicos requieren señales visuales y sonoras. Un bestiario podrá registrar afinidades descubiertas mediante combate u otras fuentes de información.

### Estados alterados

Los estados alterados son independientes del tipo de daño. Un ataque de corte no causa sangrado automáticamente y uno de fuego no aplica necesariamente quemadura. Cada acción declara explícitamente qué estado puede aplicar, con qué acumulación, duración o condición.

El jugador no tiene barra de postura. Los enemigos pueden interrumpir al jugador mediante efectos concretos de la acción: interrupción, empuje, derribo, aturdimiento o agarre. Algunos enemigos sí pueden tener una barra de ruptura propia.

| Estado | Afecta a | Definición |
| --- | --- | --- |
| Interrumpido | Jugador y enemigos | Cancela la acción actual, pero no inmoviliza necesariamente. |
| Empujado | Jugador y enemigos | Aplica desplazamiento forzado por impacto. |
| Derribado | Jugador y enemigos | Hace caer al objetivo y le obliga a levantarse. |
| Aturdido | Jugador y enemigos | Impide moverse y actuar durante una duración breve. |
| Quemado | Jugador y enemigos | Aplica daño durante tiempo. |
| Ralentizado | Jugador y enemigos | Reduce movimiento y/o velocidad de acción. |
| Vulnerable | Principalmente enemigos | Aumenta el daño recibido durante una ventana concreta. |
| Expuesto | Solo enemigos concretos | Resultado de romper armadura, guardia, concentración, caparazón u otra defensa especial. |

### Reglas de control

- **Interrumpido** cancela la acción actual. Puede cortar ataques, recargas, consumibles antes del commit o habilidades antes de su ejecución.
- **Empujado** desplaza al objetivo. Si la fuerza supera un umbral, también puede causar interrupción.
- **Derribado** se reserva para golpes claros: ataques pesados, trampas, cargas o acciones de jefe. No debe producirse por ataques normales pequeños.
- **Aturdido** debe ser corto y legible cuando afecta al jugador.
- **Quemado** añade presión mediante daño periódico sin bloquear el control.
- **Ralentizado** puede representar barro, redes, heridas, terreno difícil u otros efectos físicos.
- **Vulnerable** procede de una condición visible y no debe acumularse con varias ventanas de daño simultáneas.
- **Expuesto** es el estado interno para enemigos cuya defensa especial ha sido rota. Puede abrir punto débil, aplicar vulnerabilidad, cancelar patrones o cambiar temporalmente su perfil de afinidad.

Los estados iguales no se apilan infinitamente. Reaplicar el mismo estado renueva duración o incrementa acumulación hasta un límite definido por balance. Interrumpido, Empujado, Derribado y Aturdido son estados de control y tendrán prioridad sobre estados puramente numéricos.

### Valores iniciales de estados

Estos valores son rangos de prototipo. Deben revisarse tras playtesting.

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

Contra el jugador, los estados de pérdida de control deben ser más cortos y legibles. Contra enemigos pueden durar más para recompensar ejecución. Jefes y élites pueden reducir la duración de control duro y usar ventanas de exposición propias.

## Cálculo de daño

El cálculo utiliza una secuencia única y observable:

```text
Daño bruto =
Poder del arma
× coeficiente de la acción
× escalado de atributos
× modificadores de build

Daño final =
Daño bruto
× factor de defensa
× afinidad de tipo
× crítico o punto débil
```

Reglas:

- Cada acción escala con uno o dos atributos configurables.
- Los modificadores porcentuales del mismo grupo se suman antes de multiplicarse.
- La defensa usa una curva decreciente, no una resta directa:

```text
Factor de defensa = K / (K + Defensa)
```

- `K = 100` como valor inicial de prototipo.
- Defensa `0` recibe `100%` de daño.
- Defensa `50` recibe aproximadamente `66.7%` de daño.
- Defensa `100` recibe `50%` de daño.
- Defensa `200` recibe aproximadamente `33.3%` de daño.
- La interfaz muestra la reducción efectiva derivada de la defensa.
- Después de la defensa se aplica afinidad `×1.25`, `×1.00` o `×0.75`.
- Un impacto puede aplicar como máximo un multiplicador crítico.
- El daño válido tiene un resultado mínimo de 1.
- El cálculo interno utiliza decimales.
- El daño mostrado se redondea al entero más cercano.
- El daño periódico también aplica mínimo `1` si el efecto se activa.
- El sistema conserva el detalle de cada etapa para depuración y feedback.

Los coeficientes concretos por arma, acción y habilidad permanecen como parámetros de balance.

## Críticos y puntos débiles

### Crítico aleatorio

- La probabilidad crítica es una estadística modificable por build.
- El multiplicador crítico base es `×1.50`.
- La probabilidad crítica máxima inicial es `50%`.
- El daño crítico máximo inicial es `×2.00`.

### Punto débil

Un punto débil es una zona concreta del enemigo con un collider identificable que garantiza un crítico cuando recibe un impacto válido.

Puede ser:

- **Permanente:** siempre disponible, como la cabeza de una criatura.
- **Temporal:** aparece tras exponer una defensa especial, romper armadura o interrumpir una acción.
- **Condicional:** exige un ángulo, estado o clase de ataque determinados.

Ejemplos: cabeza, abdomen expuesto, articulación, grieta de un constructo o núcleo revelado durante una fase.

Crítico aleatorio y punto débil no se acumulan. Si ambos se activan, el impacto aplica una sola vez el multiplicador crítico correspondiente.

### Comunicación

- La geometría, material o animación comunica visualmente la zona.
- La retícula cambia discretamente cuando apunta sobre un punto débil válido.
- Un impacto confirmado utiliza VFX, sonido y presentación de daño diferenciados.
- El bestiario registra los puntos débiles descubiertos.
- Una opción de accesibilidad puede resaltar puntos débiles ya conocidos.
- Por defecto no se muestran iconos flotantes permanentes.

## Bestiario y descubrimiento

- El jugador no conoce todas las afinidades desde el inicio.
- El combate muestra feedback inmediato con `Eficaz`, `Resistido` o daño normal sin mensaje especial.
- El bestiario registra información mediante evidencia repetida.
- Puede registrar debilidad, resistencia, puntos débiles descubiertos, estados efectivos y drops conocidos.
- Los jefes pueden revelar información por fases.
- Se consulta fuera de combate o desde pausa.
- Inicialmente muestra categorías, no números internos exactos.
- La información avanzada puede desbloquearse más adelante.

### Ataques por espalda

- Un golpe normal por detrás no obtiene automáticamente daño adicional.
- El ataque por espalda es una acción contextual contra un objetivo desprevenido, aturdido o expuesto.
- Los jefes pueden impedir ejecuciones contextuales, pero pueden conservar puntos débiles.
- Las condiciones, animaciones y daño de cada ejecución pertenecen a su definición de acción.

## Consumibles rápidos

- No existe un frasco de curación gratuito: la curación utiliza consumibles transportados.
- Hay 5 espacios de acceso rápido vinculados a objetos de la mochila.
- Asignar un objeto no lo duplica ni lo retira del inventario.
- Se puede recorrer la selección y usar el consumible activo sin abrir la mochila.
- El uso reproduce una acción con un punto de aplicación dentro de su animación.
- Si la acción se interrumpe antes del punto de aplicación, no se consume el objeto ni se aplica su efecto.
- Un evento de animación solicita el commit; no modifica directamente el inventario.
- El commit es idempotente para evitar consumos dobles.
- Tras el commit puede existir recuperación vulnerable.
- Movimiento, esquiva y cancelación durante el uso se configuran por consumible.

## Controles confirmados

### Teclado y ratón

| Acción | Control |
| --- | --- |
| Movimiento | `W/A/S/D` |
| Cámara | Ratón |
| Ataque primario | Clic izquierdo |
| Acción secundaria/apuntado | Clic derecho |
| Lock-on | Clic central |
| Sprint | `Shift` |
| Salto | `Espacio` |
| Esquiva | `Ctrl` o botón lateral reasignable |
| Habilidades 1–3 | `Q`, `E`, `C` |
| Interactuar | `F` |
| Recargar, si procede | `R` |
| Cambiar arma | Rueda del ratón |
| Cambiar consumible rápido | `Z` |
| Usar consumible rápido | `X` |
| Inventario, equipo y build | `I` |
| Mapa/información de nivel | `M`, si se implementa |
| Pausa | `Esc` |
| Información de jugadores | `Tab`, reservado para multijugador futuro |

### Mando Xbox

| Acción | Control |
| --- | --- |
| Movimiento | Stick izquierdo |
| Cámara | Stick derecho |
| Ataque primario | `RT` |
| Acción secundaria/apuntado | `LT` |
| Lock-on | Pulsar stick derecho |
| Sprint | Pulsar stick izquierdo |
| Salto | `A` |
| Esquiva | `B` |
| Habilidades 1–3 | `LB + A/B/X` |
| Interactuar | `Y` |
| Recargar, si procede | `X` |
| Cambiar arma | Cruceta derecha |
| Cambiar consumible rápido | Cruceta abajo |
| Usar consumible rápido | `RB` |
| Inventario, equipo y build | `View` |
| Pausa | `Menu` |

Las combinaciones modificadas no ejecutan la acción sin modificador: por ejemplo, `LB + B` activa una habilidad y `B` por sí solo esquiva.

### Reasignación de controles

- Todos los controles son reasignables.
- Presets iniciales: teclado/ratón, mando Xbox y accesibilidad/simple.
- Si un input ya está usado, el sistema avisa.
- El jugador puede reemplazar el bind anterior o cancelar.
- Se permiten binds duplicados solo si no comparten contexto.
- Ejemplo válido: `X` para usar consumible y `LB + X` para habilidad en mando.
- Ejemplo inválido: `X` para usar consumible y recargar en el mismo contexto.
- Acciones críticas no pueden quedar sin asignar: movimiento, cámara, ataque primario, esquiva, interactuar y pausa.
- Debe existir restaurar valores por defecto.
- Los prompts de UI deben actualizarse según input activo.

## Pendiente

- Coeficientes concretos por arma, acción, habilidad y enemigo.
- Valores finales tras playtesting de stamina, energía, cooldowns, invulnerabilidad, estados, defensa y críticos.
- Curvas exactas de escalado por atributos.
- Catálogo definitivo de habilidades, armas, munición, estados aplicados y mejoras temporales.
- Detalle de fabricación de munición y costes de materiales.
- Reglas avanzadas de información desbloqueable en bestiario.
