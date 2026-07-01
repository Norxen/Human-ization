# Human-ization

[English version](README.en.md)

Proyecto de un roguelike de acción 3D en tercera persona, desarrollado con Unity 6 LTS y C#. El jugador recorrerá entornos naturales generados proceduralmente, construirá su equipamiento durante cada expedición y conservará progreso permanente mediante checkpoints, materiales y desbloqueos.

## Estado

El proyecto se encuentra en preproducción. Este repositorio contiene actualmente la documentación de desarrollo; todavía no se ha creado el proyecto de Unity.

## Primera entrega jugable

La primera entrega cubrirá la **Edad de Piedra** completa:

- 50 niveles generados proceduralmente.
- Checkpoints en los niveles 10, 20, 30, 40 y 50.
- Niveles especiales en 9, 19, 29, 39 y 49.
- Un final específico en el nivel 50.
- Combate rápido con armas cuerpo a cuerpo, armas a distancia y habilidades.
- Progresión temporal durante la expedición y progreso permanente desde el hub.
- Compatibilidad con teclado y ratón y con mando en Windows PC.

## Documentación

- [Raíz de documentación del proyecto](docs/es/proyecto/README.md): índice del esquema documental y estado consolidado de las decisiones.
- [Visión y roadmap](docs/es/proyecto/vision-y-roadmap.md): concepto, alcance, contenido y orden general de desarrollo.
- [Arquitectura técnica](docs/es/proyecto/arquitectura-tecnica.md): sistemas, contratos, datos, guardado, generación procedural y requisitos técnicos.
- [Hitos de desarrollo](docs/es/proyecto/hitos-de-desarrollo.md): checklist ejecutable, dependencias y criterios de finalización.

## Visualizador Markdown

El proyecto incluye una aplicación Angular sencilla en [`viewer`](viewer/) para navegar la documentación en español e inglés.

```powershell
cd viewer
npm.cmd install
npm.cmd start
```

Antes de servir o compilar, la app sincroniza automáticamente `docs/` dentro de sus assets públicos.

Build de producción:

```powershell
cd viewer
npm.cmd run build
```

## GitHub Pages

El repositorio incluye un workflow en [`.github/workflows/pages.yml`](.github/workflows/pages.yml). Para publicar:

1. Crea el repositorio en GitHub.
2. Añade el remoto.
3. Haz commit y push a `main`.
4. En GitHub, configura Pages con **GitHub Actions** como fuente.

El workflow construye `viewer` y publica el visualizador con la documentación sincronizada.

## Principios del proyecto

- Priorizar un bucle jugable completo antes de sustituir los recursos provisionales.
- Mantener la configuración del contenido separada de la lógica de ejecución.
- Medir el rendimiento antes de introducir optimizaciones complejas.
- Diseñar sistemas comprobables, reproducibles y ampliables a nuevas edades.
- Preparar límites compatibles con un cooperativo futuro sin implementar red en la primera entrega.

## Decisiones pendientes principales

La especificación inicial de combate y controles ya contiene reglas y valores de prototipo. Antes de convertirlos en balance final deben validarse mediante playtesting. Las principales cuestiones abiertas pasan a ser generación procedural detallada, persistencia, progresión/economía, inventario/equipamiento, niveles/objetivos y catálogos concretos de contenido.
