# Inventario y equipamiento

[Índice](../README.md) · [Diseño consolidado](estado-del-diseno.md) · [Decisiones](../decisiones/registro.md) · [Diagrama de inventario y drops](../diagramas/inventario-y-drops.puml) · [English version](../../../en/project/design/inventory-and-equipment.md)

**Estado:** especificación inicial. Las reglas estructurales están confirmadas; valores concretos de costes, catálogos y balance quedan pendientes de prototipo.

## Principios

- El inventario debe crear decisiones de riesgo/recompensa sin usar un sistema de peso.
- La mochila tiene límite real por espacios.
- El equipo equipado no ocupa mochila.
- Los objetos clave, de misión o de trama quedan fuera del sistema de mochila.
- El suelo puede usarse como buffer temporal, pero no como almacén infinito.
- Las gemas y sockets deben aumentar poder a cambio de poner más valor en riesgo durante la run.

## Clasificación de objetos

| Categoría | Ocupa mochila | Se puede soltar | En riesgo durante run | Notas |
| --- | ---: | ---: | ---: | --- |
| Arma equipada | No | No directamente | Sí | Se pierde si la regla de finalización lo indica. |
| Arma no equipada | Sí | Sí | Sí | Ocupa 1 slot. |
| Armadura equipada | No | No directamente | Sí | Cabeza, torso y piernas. |
| Armadura no equipada | Sí | Sí | Sí | Ocupa 1 slot por pieza. |
| Gema instalada | No | No directamente | Sí | Queda ligada al objeto donde está instalada. |
| Gema suelta | Sí | Sí | Sí | Puede apilar si es genérica. |
| Consumible | Sí | Sí | Sí | Puede asignarse a acceso rápido. |
| Munición | Sí | Sí | Sí | Se apila y puede fabricarse o recuperarse parcialmente. |
| Material | Sí | Sí | Sí | Se apila y puede depositarse en checkpoints. |
| Moneda normal | No | No manualmente | Sí | Se transporta y deposita, pero no ocupa slot. |
| Objeto clave/misión/trama | No | No | Según misión | Lo controla el sistema de misión. |

## Mochila

- La mochila usa espacios, no peso.
- Armas, piezas de armadura, gemas sueltas, consumibles, munición y materiales ocupan mochila.
- El equipo equipado no ocupa mochila.
- Las gemas instaladas no ocupan mochila porque quedan asociadas a su arma o pieza.
- La moneda normal no ocupa slot, aunque sigue siendo recurso transportado y en riesgo.
- Los objetos clave, de misión o de trama no ocupan mochila, no pueden soltarse, destruirse, venderse ni depositarse como material.

Capacidad inicial propuesta:

- Mochila base: `20 slots`.
- Ampliaciones permanentes posibles: incrementos de `+4 slots`.
- Capacidad máxima inicial propuesta: `32 slots`.

Los valores de capacidad pueden ajustarse tras prototipo, pero la existencia de una limitación real de espacios queda confirmada.

## Pilas

| Categoría | Tamaño de pila inicial |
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

Si un objeto apilable cabe total o parcialmente en una pila existente, se añade lo que quepa. Si queda sobrante, el sobrante necesita otra pila o permanece como loot pendiente.

## Recogida con mochila llena

Cuando el jugador intenta recoger un objeto:

1. Si es objeto clave, misión o trama, entra en el inventario de misión y no usa mochila.
2. Si es moneda normal, se añade a recursos transportados y no usa mochila.
3. Si es apilable y cabe en una pila existente, se añade total o parcialmente.
4. Si requiere un slot nuevo y hay espacio, se recoge.
5. Si no hay espacio, aparece aviso de mochila llena.

Con mochila llena, el jugador puede:

- equipar un objeto;
- consumir un objeto;
- soltar un objeto;
- destruir o abandonar un objeto;
- cancelar y dejar el loot en suelo o contenedor.

El loot no desaparece automáticamente por no recogerse. Si el jugador avanza de nivel sin recogerlo, se pierde.

## Objetos soltados

- El jugador puede soltar objetos normales durante una run.
- El límite se mide por slots soltados, no por unidades internas.
- Una pila de munición cuenta como 1 slot soltado.
- Una pila de consumibles cuenta como 1 slot soltado.
- Un arma cuenta como 1 slot soltado.
- Una pieza de armadura cuenta como 1 slot soltado.
- Una pila de materiales cuenta como 1 slot soltado.
- Una gema o pila de gemas cuenta como 1 slot soltado.

Límite técnico:

- Máximo `100 slots soltados` por nivel activo.
- Si se supera el límite, los drops funcionan como cola FIFO.
- Al entrar un nuevo drop por encima de `100`, se elimina automáticamente el drop más antiguo del nivel.
- El objetivo de esta regla es evitar sobrecarga de GameObjects y uso del suelo como almacén infinito.

Persistencia:

- Al avanzar de nivel, los objetos soltados no recuperados se pierden.
- Al morir o abandonar, los objetos soltados no recuperados se pierden.
- En `Guardar y salir`, los drops del nivel activo deben guardarse dentro del estado de expedición.

El flujo completo se mantiene en [Inventario y drops](../diagramas/inventario-y-drops.puml).

## Rareza del equipo

Rarezas iniciales:

| Rareza | Uso |
| --- | --- |
| Común | Equipo base o frecuente, bajo potencial de sockets. |
| Mejorado | Mejor versión con mejores stats o potencial moderado. |
| Raro | Bonus más específico, suele traer sockets o mejor máximo. |
| Único | Pieza diseñada manualmente, puede romper tendencias normales. |

La rareza no impone una tabla rígida de sockets. Funciona como tendencia de generación y como señal de potencial.

## Sockets

Los sockets son una propiedad individual del objeto, no de su rol.

Esto significa:

- una pieza de cabeza no tiene siempre menos sockets que un torso;
- una pieza concreta puede tener más potencial si su diseño lo justifica;
- armas y armaduras pueden tener sockets;
- los objetos únicos pueden tener configuraciones manuales especiales.

Cada arma o pieza con sockets define un perfil equivalente a:

```text
SocketProfile
- socketsIniciales
- socketsMaximos
- socketsActuales
- permiteGemas
- costeAñadirSocket
- costeRetirarGema
- categoriasPermitidas opcional
```

La primera versión no usa colores de socket ni compatibilidades estrictas por tipo, salvo que una pieza única lo justifique explícitamente.

### Sockets y rareza

La rareza influye como tendencia:

| Rareza | Tendencia de sockets |
| --- | --- |
| Común | 0 sockets iniciales, máximo bajo. |
| Mejorado | Puede traer 1 socket o buen potencial. |
| Raro | Suele traer socket y mejor máximo. |
| Único | Configuración manual, puede romper reglas normales. |

Ejemplos de autoría:

| Objeto | Rareza | Sockets iniciales | Máximo |
| --- | --- | ---: | ---: |
| Máscara de Hueso | Común | 0 | 1 |
| Máscara Ritual | Rara | 1 | 2 |
| Casco del Primer Cazador | Única | 2 | 3 |
| Piel Ligera de Corredor | Mejorada | 1 | 1 |
| Coraza de Uro | Rara | 1 | 3 |
| Grebas de Tendón | Rara | 1 | 2 |
| Hacha de Sílex | Común | 0 | 1 |
| Lanza Ceremonial | Única | 2 | 3 |

Como criterio de balance para la primera versión, una build normal debería moverse alrededor de `3–5 sockets` equipados y una build muy optimizada alrededor de `6–8 sockets`. No es un límite visible rígido, sino un presupuesto interno de diseño.

## Añadir sockets

- Se pueden añadir sockets a un arma o pieza si no alcanzó su máximo.
- Solo se añaden en hub o checkpoint.
- No se añaden durante combate ni exploración normal.
- Añadir sockets cuesta moneda y/o materiales.
- El coste es progresivo y depende del objeto, rareza, socket añadido y nivel/profundidad del contenido.
- Si se pierde el objeto, se pierden los sockets añadidos.

Esta regla permite invertir en una pieza buena aunque no haya aparecido con todos sus sockets desde el loot.

## Gemas

Las gemas son un recurso de alto valor y alto riesgo.

Estados posibles:

| Estado | Riesgo | Uso |
| --- | --- | --- |
| Depositada en hub/checkpoint | Segura | Recurso permanente para futuras builds. |
| En mochila durante run | En riesgo | Puede instalarse, transportarse o depositarse. |
| Instalada en arma o armadura | En riesgo alto | Da poder inmediato, ligada al objeto. |
| Perdida por muerte/abandono | Desaparece según reglas de run | Castigo de riesgo. |

Reglas:

- Insertar gema tiene coste bajo o puede ser gratuito.
- Retirar gema tiene coste.
- Insertar y retirar gemas solo se permite en hub o checkpoint.
- Durante combate o exploración normal no se cambian gemas.
- Retirar una gema no la destruye.
- Si se pierde el objeto con una gema instalada, se pierden objeto y gema.
- Las gemas depositadas son seguras.
- Las gemas encontradas durante una run son temporales hasta depositarlas o extraerlas.

Esta estructura fuerza una decisión clara:

```text
usar la gema ahora para ganar poder
vs.
intentar llegar al checkpoint para asegurarla
```

## Riesgo y recompensa

El jugador debe decidir qué hacer con una gema o pieza valiosa:

- guardarla hasta checkpoint para asegurarla;
- instalarla ahora para sobrevivir mejor;
- mantenerla en mochila esperando una pieza mejor;
- invertir materiales en añadir sockets;
- continuar la run arriesgando objeto, sockets y gemas;
- extraer para convertir ese valor en progreso seguro.

Más poder inmediato implica más valor transportado y, por tanto, más riesgo.

## Checkpoint como estación de decisiones

En checkpoint el jugador puede:

- depositar materiales, moneda y gemas sueltas;
- reconstruir gratuitamente sus 3 habilidades activas;
- cambiar equipo;
- gestionar mochila;
- insertar gemas;
- retirar gemas pagando coste;
- añadir sockets pagando coste;
- fabricar munición o consumibles si el sistema está disponible;
- continuar la run arriesgando lo transportado;
- extraer al hub y asegurar lo transportado.

## Pendiente

- Costes concretos de añadir sockets y retirar gemas.
- Catálogo inicial de gemas.
- Efectos concretos de cada tipo/calidad de gema.
- Reglas de generación de rareza y sockets por profundidad.
- Capacidad final de mochila tras playtesting.
- UI exacta de comparación, ordenación, filtros y acciones rápidas.
- Fabricación detallada de munición, consumibles y mejoras.
