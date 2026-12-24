# Workflow agéntico para desarrollo de features en solitario

Este documento describe el diseño del flujo de trabajo con agentes para desarrollar features en este portafolio: un ciclo corto, con gates humanos, verificación automática y mejora continua del propio sistema.

## Diagrama del workflow

```mermaid
flowchart TD
    A["Idea de feature"] --> B["1. Especificar<br/>Humano + Agente en modo plan"]
    B --> C{"Gate 1<br/>¿Spec aprobada?"}
    C -- "No: aclarar alcance" --> B
    C -- "Sí" --> D["2. Planear<br/>Agente propone plan de tareas"]
    D --> E{"Gate 2<br/>¿Plan aprobado?"}
    E -- "No: ajustar plan" --> D
    E -- "Sí" --> F["3. Implementar<br/>Agente · slices pequeños y verificables"]
    F --> G["4. Verificar<br/>build · lint · tests · revisión visual"]
    G --> H{"¿Todo verde?"}
    H -- "No: corregir" --> F
    H -- "Sí" --> I["5. Revisar<br/>Subagente revisor con contexto limpio"]
    I --> J{"¿Cambios solicitados?"}
    J -- "Sí" --> F
    J -- "No" --> K{"Gate 3<br/>¿Aprueba humano?"}
    K -- "No" --> F
    K -- "Sí" --> L["Merge y deploy"]
    L --> M["Retro corta"]
    M --> N["Actualizar AGENTS.md<br/>skills y comandos"]
    N -. "Mejora continua" .-> B
```

## Cómo leerlo

### Fases

1. **Especificar**: se define el problema, el criterio de aceptación verificable, lo que queda fuera de alcance y los riesgos. El agente ayuda a detectar huecos, pero la decisión es humana.
2. **Planear**: el agente propone una lista de tareas pequeñas y los archivos que tocará. Se aprueba antes de escribir código.
3. **Implementar**: el agente trabaja en slices verticales, cada uno con un cambio coherente, reversible y verificable.
4. **Verificar**: se ejecuta `npm run verify` (build de producción) y, si hay UI, se revisa visualmente en el navegador. El agente itera hasta que todo esté en verde.
5. **Revisar**: un subagente distinto, con contexto limpio, revisa el diff contra la spec y busca regresiones, deuda o riesgos.
6. **Cerrar**: merge, deploy y una retro corta para convertir aprendizajes en reglas del repo.

### Gates humanos

| Gate   | Qué decide el humano                          |
| ------ | --------------------------------------------- |
| Gate 1 | La spec refleja lo que realmente se quiere    |
| Gate 2 | El plan es el camino más simple y seguro      |
| Gate 3 | El resultado final es aceptable para publicar |

### Responsabilidades

| Rol                                  | Responsabilidad                                                     |
| ------------------------------------ | ------------------------------------------------------------------- |
| Humano                               | Definir intención, aprobar gates, revisar resultado final           |
| Agente implementador                 | Planear, codificar, ejecutar checks y corregir                      |
| Subagente revisor                    | Auditar el diff con contexto independiente                          |
| Repo (`AGENTS.md`, skills, comandos) | Guardar convenciones, automatizar el ciclo y evitar repetir errores |

## Principios

- **Sin spec aprobada no se implementa**: si falta información, el agente pregunta antes de inventar.
- **Slices pequeños**: cambios fáciles de revisar y revertir.
- **Verificación empírica**: tests y build para lógica; navegador o capturas para UI.
- **Contexto limpio**: una sesión por feature y un revisor independiente del implementador.
- **El workflow se mejora solo**: cada fricción de la retro se convierte en una regla, un check o un comando.

## Puesta en marcha incremental

1. **Base**: `AGENTS.md`, scripts de verificación y plantilla de feature.
2. **Práctica**: aplicar el ciclo completo en 2–3 features pequeñas y ajustar el proceso.
3. **Automatización**: comandos/skills para `/spec`, `/verify` y `/review`, más CI en GitHub.

## Compartir en GitHub

GitHub renderiza los bloques `mermaid` directamente en los archivos Markdown. Al hacer commit y push de este documento, el diagrama se verá en la vista del archivo sin herramientas externas.
