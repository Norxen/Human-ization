# Visión y roadmap

[Inicio](../../../README.md) · [Índice del proyecto](README.md) · [Arquitectura técnica](arquitectura-tecnica.md) · [Hitos](hitos-de-desarrollo.md) · [English version](../../en/project/vision-and-roadmap.md)

## Visión del juego

Human-ization es un roguelike de acción 3D en tercera persona para un jugador. Cada expedición atraviesa una secuencia de entornos naturales generados proceduralmente. El jugador comienza con una armadura y un conjunto de armas, obtiene equipo y mejoras mediante botín y recompensas de elección, y decide cuánto riesgo asumir antes de alcanzar el siguiente checkpoint.

El combate tendrá un ritmo rápido y permitirá crear configuraciones distintas combinando armas cuerpo a cuerpo, armas a distancia, habilidades, armaduras y efectos. La primera plataforma será Windows PC, con paridad funcional entre teclado y ratón y mando.

## Estructura de campaña

La campaña se divide en edades. Cada edad define su ambientación, reglas de generación, enemigos, recursos, dificultad, recompensas y eventos especiales.

### Primera entrega: Edad de Piedra

- Contiene 50 niveles.
- Los niveles normales duran aproximadamente entre 4 y 7 minutos.
- Los niveles 9, 19, 29, 39 y 49 utilizan reglas especiales generadas proceduralmente.
- Los niveles 10, 20, 30, 40 y 50 desbloquean checkpoints permanentes.
- El nivel 50 es el final de la edad y tiene una receta de generación propia.
- No se permite volver a niveles ya completados dentro de una expedición.
- Al iniciar una expedición, el jugador puede elegir cualquiera de los checkpoints desbloqueados.

Los niveles especiales se construyen a partir de cuatro familias iniciales:

1. Caza de jefe.
2. Supervivencia.
3. Desafío de élites.
4. Anomalía de objetivos.

El final del nivel 50 no cuenta como una quinta familia reutilizable: es una experiencia diferenciada que cierra la Edad de Piedra.

### Edades posteriores

La segunda edad prevista son las minas de la Edad de Acero. Una familia de biomas de llanuras se abordará posteriormente. Ambas reutilizarán los contratos del generador, objetivos, encuentros y progresión, pero aportarán reglas y contenido propios. No forman parte de la primera entrega.

## Bucle de juego

1. Preparar equipamiento inicial y seleccionar un checkpoint desbloqueado en el hub.
2. Generar el siguiente nivel a partir de la edad, profundidad, semilla y reglas especiales.
3. Explorar la ruta crítica y sus ramificaciones opcionales.
4. Completar objetivos de combate, recolección o activación.
5. Obtener botín, materiales y elecciones que modifican la configuración de la expedición.
6. Activar la salida y avanzar al siguiente nivel.
7. Al alcanzar un checkpoint, desbloquearlo, decidir qué materiales depositar y elegir entre continuar con la configuración actual o extraer al hub.
8. Tras morir, volver al hub, aplicar las reglas de retención de cada recurso y comenzar desde un checkpoint desbloqueado.

## Progresión y guardado

La progresión se divide en dos capas:

- **Progreso permanente:** checkpoints, materiales depositados, recetas, instalaciones del hub, contenido desbloqueado y ajustes.
- **Estado de expedición:** nivel actual, semilla, vida, configuración, inventario temporal, objetivos y cambios realizados en el nivel activo.

Al morir se conserva un 3% de materiales apilables y moneda por cada piso completado desde el último checkpoint, hasta un máximo normal de 27%. El abandono voluntario fuera de checkpoint pierde todo lo transportado. Los materiales permanentes pueden emplearse para desbloquear recetas y contenido, fabricar equipo inicial y mejorar instalaciones del hub.

Los checkpoints se desbloquean automáticamente, pero el jugador decide qué recursos deposita. Puede continuar inmediatamente con su configuración actual o extraer al hub depositando el 100% de lo transportado. Una expedición nueva desde ese checkpoint utiliza un paquete inicial equilibrado para su profundidad.

El jugador puede usar `Guardar y salir` desde el menú de pausa. La acción obliga a volver al menú y crea una suspensión de un solo uso, consumida al reanudar. No existe guardar y continuar. El progreso no confirmado se pierde si el juego se cierra inesperadamente.

La experiencia se conserva al 100% al extraer desde checkpoint, al 30% tras muerte o abandono y al 0% ante un cierre inesperado. El crecimiento permanente combina aumentos automáticos por nivel con especialización asignable y modificable mediante moneda del juego.

## Presupuesto de contenido de la Edad de Piedra

| Categoría | Cantidad objetivo |
| --- | ---: |
| Enemigos estándar | 6 |
| Variantes élite | 2 |
| Jefes | 3 |
| Armas | 6 |
| Habilidades | 8 |
| Conjuntos de armadura | 4 |
| Familias de nivel especial | 4 |
| Finales de edad | 1 |

Estas cantidades son límites de producción y criterios de aceptación, no objetivos mínimos ampliables durante el desarrollo de la primera entrega.

## Roadmap de capacidades

### 1. Fundamentos de Unity y C#

- Ciclo de vida de Unity, escenas, prefabs, ScriptableObjects y assembly definitions.
- Separación entre dominio, presentación, configuración y herramientas.
- Pruebas automatizadas, registro estructurado y control de versiones.

### 2. Generación procedural

- Campos de densidad tridimensionales, funciones de distancia, ruido y marching cubes.
- Grafos de rutas, conectividad, clasificación de superficies y validación de semillas.
- Generación de mallas, colliders, navegación y decoración por bioma.
- Perfilado, Jobs/Burst y reutilización de memoria cuando las mediciones lo requieran.

### 3. Movimiento, cámara e input

- Motor cinemático, detección de suelo, pendientes, escalones, salto y retroceso.
- Cámara orbital, colisiones y encuadre contextual con Cinemachine.
- Input System, esquemas equivalentes y reasignación de controles.

### 4. Combate y configuraciones

- Salud, daño, resistencias, estados, hitboxes, proyectiles y reacciones.
- Armas cuerpo a cuerpo y a distancia, habilidades, armaduras y modificadores.
- Animación, telegraphing, recursos de habilidad y reglas de cancelación.

Este bloque parte de la especificación inicial de [Combate y controles](diseno/combate-y-controles.md). Sus valores son de prototipo y deberán validarse mediante playtesting antes de considerarse balance final.

### 5. Objetivos y flujo de niveles

- Condiciones componibles de combate, recolección y activación/defensa.
- Ciclo de vida del nivel, seguimiento en HUD, recompensas, salida y transición.
- Recetas normales, especiales y final de edad.

### 6. Datos, inventario y persistencia

- Definiciones de contenido, tablas de botín e identificadores estables.
- Inventario temporal, materiales permanentes, recetas, fabricación e instalaciones.
- Guardados versionados, escrituras atómicas, copias de seguridad y migraciones.

### 7. IA y encuentros

- Percepción, estados, acciones, navegación, recuperación y límites de grupos.
- Presupuestos de encuentros determinados por profundidad, zona y objetivo.
- Herramientas para visualizar navegación, estados y dificultad.

### 8. Presentación y optimización

- HUD, menús, accesibilidad, audio, VFX, iluminación y postprocesado.
- Pooling, LOD, instancing, carga asíncrona y análisis de CPU, GPU y memoria.
- Sustitución progresiva de placeholders después de estabilizar el bucle jugable.

El orden ejecutable y los criterios de salida están definidos en [Hitos de desarrollo](hitos-de-desarrollo.md).

## Fuera del alcance inicial

- Cooperativo o cualquier otra funcionalidad de red.
- Edad de Acero y llanuras jugables completas.
- Terreno destruible o excavación libre.
- Streaming continuo de mundo sin transiciones.
- Recursos artísticos finales antes de estabilizar sistemas y contenido.
