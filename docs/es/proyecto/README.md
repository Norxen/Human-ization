# Documentación del proyecto

[Inicio del repositorio](../../../README.md) · [English version](../../en/project/README.md)

Esta carpeta es la raíz del esquema documental de Human-ization. Los documentos generales existentes continúan describiendo la visión, arquitectura e hitos; esta raíz organiza las especificaciones que se desarrollarán por sistema.

## Estado actual

- [Estado consolidado del diseño](diseno/estado-del-diseno.md)
- [Combate y controles](diseno/combate-y-controles.md)
- [Inventario y equipamiento](diseno/inventario-y-equipamiento.md)
- [Criterios técnicos iniciales](tecnica/criterios-iniciales.md)
- [Próximos documentos](desarrollo/proximos-documentos.md)
- [Registro de decisiones](decisiones/registro.md)

## Diagramas

- [Inventario y drops](diagramas/inventario-y-drops.puml)

## Documentos generales

- [Visión y roadmap](vision-y-roadmap.md)
- [Arquitectura técnica](arquitectura-tecnica.md)
- [Hitos de desarrollo](hitos-de-desarrollo.md)

## Esquema previsto

```text
docs/es/proyecto/
├── README.md
├── vision-y-roadmap.md
├── arquitectura-tecnica.md
├── hitos-de-desarrollo.md
├── vision/
├── diseno/
│   ├── estado-del-diseno.md
│   ├── combate-y-controles.md
│   ├── progresion-y-economia.md
│   ├── inventario-y-equipamiento.md
│   └── niveles-y-objetivos.md
├── tecnica/
│   ├── criterios-iniciales.md
│   ├── generacion-procedural.md
│   ├── persistencia.md
│   └── rendimiento.md
├── desarrollo/
│   ├── proximos-documentos.md
│   ├── convenciones.md
│   └── definicion-de-terminado.md
├── pruebas/
├── decisiones/
│   └── registro.md
├── diagramas/
│   └── inventario-y-drops.puml
├── plantillas/
└── assets/
    └── imagenes/
```

Las carpetas y especificaciones se crearán cuando entren en uso. No se mantendrán documentos vacíos ni se duplicarán detalles de implementación que deban vivir junto al código.

## Convenciones

- Contenido en español y rutas en minúsculas, sin espacios ni acentos.
- Markdown compatible con GitHub y enlaces relativos.
- Cada especificación indica estado, decisiones confirmadas y cuestiones pendientes.
- Una decisión confirmada se añade al [registro](decisiones/registro.md).
- Los cambios que invaliden una decisión anterior deben conservar su historial y explicar el reemplazo.
