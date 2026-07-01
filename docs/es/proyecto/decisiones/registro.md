# Registro de decisiones

[Índice](../README.md) · [Diseño consolidado](../diseno/estado-del-diseno.md) · [English version](../../../en/project/decisions/decision-log.md)

| ID | Decisión | Estado |
| --- | --- | --- |
| D-001 | Primera entrega single-player; multijugador y Remote Play Together posteriores | Confirmada |
| D-002 | Semilla de run basada en timestamp UTC local y almacenada con versión del generador | Confirmada |
| D-003 | Guardado dentro de run únicamente mediante `Guardar y salir`, de un solo uso | Confirmada |
| D-004 | Checkpoint desbloqueado automáticamente, depósito parcial decidido por el jugador | Confirmada |
| D-005 | Abandono fuera de checkpoint pierde todo lo transportado | Confirmada |
| D-006 | Muerte retiene 3% de materiales y moneda por piso desde checkpoint | Confirmada |
| D-007 | Experiencia: 100% en checkpoint, 30% por muerte/abandono y 0% por cierre inesperado | Confirmada |
| D-008 | Crecimiento automático más especialización transparente y reasignable con coste | Confirmada |
| D-009 | Cinco atributos: Vitalidad, Fuerza, Destreza, Resistencia y Concentración | Confirmada |
| D-010 | Dos armas, tres habilidades activas y armadura en tres piezas | Confirmada |
| D-011 | Inventario por espacios, limitado y sin peso | Confirmada |
| D-012 | Stamina exclusiva de esquiva; energía compartida para habilidades | Confirmada |
| D-013 | Targeting melee suave, apuntado a distancia y lock-on duro opcional | Confirmada |
| D-014 | Cuatro familias especiales distribuidas sin repetición consecutiva | Confirmada |
| D-015 | Dos jefes intermedios y un jefe final único | Confirmada |
| D-016 | `Q/E/C` para habilidades, `F` para interactuar y `R` para recarga opcional | Confirmada |
| D-017 | Cruceta derecha/rueda para armas; `Tab` reservado a información multijugador futura | Confirmada |
| D-018 | Armas a distancia con munición apilable transportada y recarga definida por arma | Confirmada |
| D-019 | Cinco accesos rápidos; cruceta abajo/`Z` seleccionan y `RB`/`X` usan | Confirmada |
| D-020 | Consumibles descontados mediante commit idempotente en el timing de animación | Confirmada |
| D-021 | Invulnerabilidad de esquiva aplicada únicamente a fuentes marcadas como esquivables | Confirmada |
| D-022 | Clic/trigger principal y secundario; clic central/R3 para lock-on | Confirmada |
| D-023 | Aim assist configurable en mando y desactivado para ratón | Confirmada |
| D-024 | Esquiva relativa a cámara o lock-on; atraviesa enemigos y colisiona con estáticos | Confirmada |
| D-025 | Movimiento de ataques por ventanas y datos del motor, sin root motion bruto | Confirmada |
| D-026 | Hitboxes por timing, un impacto por acción/objetivo y detección continua de proyectiles | Confirmada |
| D-027 | Corte, impacto, perforación y fuego con afinidad individual y perfil mecánico sustitutivo | Confirmada |
| D-028 | Daño por poder, acción, atributos y build; defensa mediante curva `K / (K + Defensa)` | Confirmada |
| D-029 | Crítico base ×1.50; punto débil garantiza crítico sin acumulación | Confirmada |
| D-030 | Puntos débiles permanentes, temporales o condicionales con feedback y accesibilidad | Confirmada |
| D-031 | Ataque por espalda contextual; golpear normalmente por detrás no concede bonus | Confirmada |
| D-032 | El jugador no tiene barra de postura; las interrupciones se resuelven como estados o efectos concretos de acción | Confirmada |
| D-033 | Estados base: Interrumpido, Empujado, Derribado, Aturdido, Quemado, Ralentizado, Vulnerable y Expuesto | Confirmada |
| D-034 | Estadísticas derivadas agrupadas en supervivencia, recursos, daño y control | Confirmada |
| D-035 | Stamina base 100, coste de esquiva 35, retraso 0.6 s y regeneración 30/s | Confirmada |
| D-036 | Energía base 100, regeneración pasiva 5/s y habilidades por coste/cooldown ligero, medio o fuerte | Confirmada |
| D-037 | Esquiva base de 0.65 s con invulnerabilidad de 0.08 s a 0.32 s | Confirmada |
| D-038 | Movimiento de acciones por preparación, impacto y recuperación; ligeros corrigen más y pesados comprometen más | Confirmada |
| D-039 | Valores iniciales de estados definidos como rangos de prototipo revisables por playtesting | Confirmada |
| D-040 | Defensa con K inicial 100, redondeo a entero mostrado, crítico máximo inicial 50% y daño crítico máximo ×2.00 | Confirmada |
| D-041 | En combate solo se permite alternar armas equipadas, cambiar/usar consumibles rápidos y pausar | Confirmada |
| D-042 | Ranged físico inicial prepara cada disparo; no usa recarga tipo shooter moderno | Confirmada |
| D-043 | Munición como recurso apilable obtenido por loot, entorno, recompensas, fabricación y recuperación parcial | Confirmada |
| D-044 | Bestiario con descubrimiento progresivo por evidencia y feedback `Eficaz`/`Resistido` | Confirmada |
| D-045 | Controles reasignables con presets, aviso de conflictos, acciones críticas obligatorias y prompts dinámicos | Confirmada |
| D-046 | Mejoras de habilidades durante run son temporales; el progreso permanente desbloquea fuera de run | Confirmada |
| D-047 | Mochila por slots: base 20, ampliaciones de +4 y máximo inicial propuesto 32 | Confirmada |
| D-048 | Objetos clave, misión o trama no ocupan mochila y no pueden soltarse, destruirse, venderse ni depositarse manualmente | Confirmada |
| D-049 | Objetos normales soltados usan límite técnico de 100 slots por nivel activo con cola FIFO | Confirmada |
| D-050 | Tamaños de pila iniciales definidos para materiales, munición, consumibles y gemas genéricas | Confirmada |
| D-051 | Moneda normal no ocupa slot de mochila, no se suelta manualmente y sigue en riesgo durante la run | Confirmada |
| D-052 | Sockets como propiedad individual de cada arma o pieza, no determinada rígidamente por rol de equipo | Confirmada |
| D-053 | Rareza influye en sockets como tendencia; los objetos únicos pueden tener configuración manual | Confirmada |
| D-054 | Se pueden añadir sockets en hub/checkpoint pagando coste si el objeto no alcanzó su máximo | Confirmada |
| D-055 | Gemas instaladas quedan ligadas al objeto; perder el objeto implica perder gemas y sockets añadidos | Confirmada |
| D-056 | Insertar/retirar gemas solo en hub/checkpoint; retirar cuesta y no destruye la gema | Confirmada |

Cuando una decisión cambie, se añadirá una nueva entrada que indique qué ID reemplaza. No se borrará el historial.
