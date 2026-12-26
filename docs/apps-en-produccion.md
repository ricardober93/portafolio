# Apps en producción

## Especificación aprobada

Quien visita el portafolio puede abrir los productos de Ricardo desde una sección compacta bajo los proyectos destacados.

### Criterios de aceptación

- La portada presenta «Apps en producción» en español y «Live apps» en inglés.
- VERA abre su caso de estudio mientras no exista una URL pública verificada. Si se confirma un acceso público se enlaza directamente.
- TIMÓN abre la aplicación real. KAMPEÓN y Chumo Patines abren sus fichas de Google Play.
- Cada fila incluye nombre, utilidad y destino explícito. Los casos destacados de VERA y KAMPEÓN se conservan. La lista secundaria no repite estas cuatro apps.
- Los enlaces funcionan con teclado y en pantallas móviles. Se mantienen el cambio de idioma y las rutas existentes.

- Nexo figura en «Más proyectos» como orquestador de pagos simulados y enlaza al repositorio público.

### Fuera de alcance

Cambiar la aplicación TIMÓN, publicar accesos de prueba, añadir dependencias o modificar los casos de estudio de otra sesión.

## Plan aprobado

1. Partir de una rama aislada de main y organizar las referencias de las cuatro apps en src/data/work.ts.
2. Añadir la sección a src/components/Portfolio.astro reutilizando las filas y estilos de src/styles/portfolio.css.
3. Ejecutar npm run verify, comprobar los cuatro destinos y revisar ambos idiomas en escritorio y móvil.
4. Revisar el diff de forma independiente y pedir aprobación antes de integrar y desplegar.

## Verificación

La compilación generó 48 páginas. Se probaron las dos portadas a 320, 390 y 1360 px, los destinos y el foco con teclado. El menú permite saltos de línea para mantener el selector de idioma visible en móvil.
