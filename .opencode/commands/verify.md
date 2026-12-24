---
description: Ejecutar la verificación del repo y revisar el resultado
---

Verifica los cambios actuales:

$ARGUMENTS

Pasos:

1. Ejecuta `npm run verify` (build de producción).
2. Revisa el diff (`git diff`) y confirma que cumple la spec y las reglas de `AGENTS.md`.
3. Si hay cambios de UI, comprueba desktop y mobile y revisa el copy EN/ES.
4. Si algo falla, corrige y vuelve a ejecutar la verificación.
5. Reporta: comandos ejecutados, resultado y cualquier riesgo pendiente.
