# Portada compartida y formación AWS

## Especificación aprobada

La portada destaca solo KAMPEÓN. Quien evalúa el trabajo de Ricardo debería poder descubrir también la IA aplicada en TIMÓN y consultar su formación en AWS.

### Criterios de aceptación

- [x] En / y /es/ se conservan el nombre, el rol y los enlaces principales. El espacio visual ofrece dos diapositivas manuales, con KAMPEÓN al inicio y TIMÓN como segunda opción. Ambos nombres permanecen visibles.
- [x] Cada diapositiva muestra su imagen, una frase y un enlace al destino actual. Se puede cambiar con teclado y controles táctiles, con foco visible y selección anunciada. Sin rotación automática. Ambos destinos son accesibles sin JavaScript.
- [x] La presentación de TIMÓN distingue la gestión de citas, ventas y caja del piloto de IA con revisión humana. El resumen de proyectos mantiene esa distinción.
- [x] Tras la experiencia, una sección compacta muestra la insignia AWS Cloud Quest Cloud Practitioner y ocho certificados de finalización de AWS Training & Certification. Cada curso enlaza al PDF correcto e indica la fecha y el idioma. Se conservan los títulos oficiales y se traducen los textos de interfaz.
- [x] Los grupos cubren IA aplicada (fundamentos, casos de uso, IA generativa, Bedrock, SimuLearn con AWS Quick), IA responsable y seguridad (dos cursos) y nube (Cloud Practitioner Essentials). SimuLearn corresponde al 25 de diciembre de 2026 y los demás al 28.
- [x] Se conserva el diseño en móvil y escritorio, sin desbordamiento ni cambios en las rutas existentes.

### Copy propuesto para la portada

| Proyecto | ES | EN |
| --- | --- | --- |
| KAMPEÓN | Convoca a tu equipo y revisa quién puede jugar antes de armar la alineación. | Invite your team and see who can play before setting the lineup. |
| TIMÓN | Gestiona citas, ventas y caja en tu salón. En un piloto, un copiloto de IA prepara mensajes para que los revises. | Manage appointments, sales and cash flow at your salon. In a pilot, an AI assistant drafts messages for your review. |

### Alcance y riesgos

La publicación hará públicos los ocho PDF con el nombre del titular. La insignia acredita formación. No se atribuye una certificación profesional ni se anuncia disponibilidad general del copiloto. Quedan fuera el CV, un nuevo caso de estudio, cambios en TIMÓN y el despliegue.

## Plan aprobado

- [x] En una rama de la feature, organizar los archivos en public/aws/ y registrar los cursos y textos bilingües en src/data/work.ts.
- [x] Adaptar la portada y añadir formación en src/components/Portfolio.astro y src/styles/portfolio.css con controles nativos y sin dependencias nuevas.
- [x] Ejecutar npm run verify, revisar ambas portadas en móvil y escritorio, comprobar teclado, enlaces, PDF y rutas, y solicitar revisión independiente del diff contra estos criterios.
