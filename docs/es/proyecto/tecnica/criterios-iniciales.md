# Criterios técnicos iniciales

[Índice](../README.md) · [Diseño consolidado](../diseno/estado-del-diseno.md) · [Arquitectura general](../arquitectura-tecnica.md) · [English version](../../../en/project/technical/initial-criteria.md)

## Autoridad y conectividad

La primera entrega ejecuta todo el gameplay localmente. La creación, guardado y simulación de una run no dependen de servicios remotos.

El backend futuro de cuentas y compras será una frontera separada. El perfil local podrá consultar derechos de contenido, pero un fallo del servicio no debe alterar una run activa.

## Identidad de una run

Cada run almacena:

- Timestamp UTC local de creación, utilizado como semilla raíz.
- Versión del generador.
- Edad y checkpoint inicial.
- Subsemillas derivadas para topología, geometría, objetivos, especiales, encuentros y decoración.

No se promete unicidad matemática global. El requisito es reproducir localmente una run concreta con su timestamp y versión.

## Persistencia

Debe existir separación explícita entre:

- Perfil permanente confirmado.
- Estado de run activo.
- Suspensión de un solo uso creada por `Guardar y salir`.
- Datos pendientes de liquidación: experiencia, moneda, materiales y equipo transportado.

Las liquidaciones de extracción, muerte y abandono son transacciones distintas y deben probarse por separado. Reanudar consume la suspensión; una suspensión no es un slot recargable.

## Preparación para modos futuros

Los mundos multijugador y Remote Play Together quedan fuera de la primera entrega. No se implementarán capas de red anticipadas. Se mantendrán identificadores estables, separación entre reglas y presentación y control explícito de qué jugador origina una acción.
