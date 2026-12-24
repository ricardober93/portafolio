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
    M --> N["Actualizar AGENTS.md<br/>skills, comandos y hooks"]
    N -. "Mejora continua" .-> B
```

## Triggers en GitHub

El mismo workflow se puede disparar desde eventos de GitHub. La idea es separar **revisión** (PR) de **desarrollo** (Issue) y dejar el gate humano donde corresponda.

```mermaid
flowchart TD
    PR["PR abierta / actualizada"] --> PR_REVIEW["Agente revisor<br/>contexto limpio · comenta hallazgos"]
    PR --> CI["CI<br/>npm run verify"]

    ISSUE["Issue creada"] --> DEV["Agente de desarrollo"]
    DEV --> SPEC["1. Spec"]
    SPEC --> G1{"Gate 1<br/>aprobación humana"}
    G1 -- "Aprobada" --> PLAN["2. Plan"]
    PLAN --> G2{"Gate 2<br/>aprobación humana"}
    G2 -- "Aprobado" --> IMPL["3. Implementar"]
    IMPL --> VERIFY["4. Verificar<br/>npm run verify"]
    VERIFY --> REVIEW["5. Review independiente"]
    REVIEW --> PR2["Abrir PR"]
    PR2 --> PR
```

### PR abierta o actualizada → agente revisor

- Evento: `pull_request` con `types: [opened, synchronize, reopened, ready_for_review]`.
- Acción: un agente con contexto limpio revisa el diff contra `AGENTS.md` y la spec, y deja comentarios en la PR.
- En paralelo, CI ejecuta `npm run verify` (`astro build`).
- No hace falta dar permisos de escritura al agente para revisar; con `issues: write` puede comentar.
- En PRs desde forks, GitHub no expone secrets al runner; para revisar contribuciones externas se puede pedir revisión manual con `/oc`.

### Issue creada → workflow de desarrollo

- Evento: `issues` con `types: [opened]` (o `labeled` si prefieres un disparo manual con label `agent:build`).
- Acción: el agente ejecuta el ciclo completo: **spec → plan → implementar → verificar → review → abrir PR**.
- Para mantener control, hay dos variantes:
  - **Con gates humanos (recomendada)**: al abrir la issue el agente publica spec y plan como comentario; una persona aprueba con un label/comentario y recién ahí se implementa.
  - **Automática**: el agente completa todo el ciclo y abre una PR para revisión humana final (útil en issues pequeñas o de confianza).
- El PR resultante vuelve a disparar el agente revisor y el CI, cerrando el loop.

### Disparos manuales y bajo demanda

- `issue_comment` / `pull_request_review_comment`: mencionar `/oc` o `/opencode` en un comentario para pedir una acción puntual.
- `workflow_dispatch`: lanzar el agente manualmente desde la pestaña Actions.
- `schedule`: tareas periódicas (por ejemplo, triage o mantenimiento).

### Ejemplo de workflow para PR

```yaml
name: agent-pr-review

on:
  pull_request:
    types: [opened, synchronize, reopened, ready_for_review]

jobs:
  review:
    runs-on: ubuntu-latest
    permissions:
      contents: read
      pull-requests: read
      issues: write
    steps:
      - uses: actions/checkout@v6
      - uses: anomalyco/opencode/github@latest
        env:
          ANTHROPIC_API_KEY: ${{ secrets.ANTHROPIC_API_KEY }}
          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
        with:
          model: anthropic/claude-sonnet-5-5
          use_github_token: true
          prompt: |
            Review this pull request against AGENTS.md and docs/agentic-workflow.md.
            Focus on bugs, regressions, missing EN/ES copy and accessibility issues.
            Leave prioritized findings with file and line references.
```

### Ejemplo de workflow para Issue

```yaml
name: agent-feature-workflow

on:
  issues:
    types: [opened]

jobs:
  develop:
    if: github.event.issue.pull_request == null
    runs-on: ubuntu-latest
    permissions:
      contents: write
      pull-requests: write
      issues: write
    steps:
      - uses: actions/checkout@v6
      - run: |
          git config --global user.name "github-actions[bot]"
          git config --global user.email "41898282+github-actions[bot]@users.noreply.github.com"
      - uses: anomalyco/opencode/github@latest
        env:
          ANTHROPIC_API_KEY: ${{ secrets.ANTHROPIC_API_KEY }}
          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
        with:
          model: anthropic/claude-sonnet-5-5
          use_github_token: true
          prompt: |
            Read this issue and follow docs/agentic-workflow.md:
            1. Write a spec using docs/feature-template.md and comment it on the issue.
            2. Propose a plan of small tasks.
            3. Implement, run `npm run verify`, and self-review.
            4. Open a pull request with the changes and a short summary.
```

> Para activarlos necesitas guardar la API key del proveedor en `Settings → Secrets and variables → Actions` y decidir si usas la GitHub App de OpenCode (OIDC) o `use_github_token: true` con `GITHUB_TOKEN`. Los ejemplos son plantillas: no se ejecutan hasta agregar el workflow y el secret.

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

## Hooks: que el workflow se mejore solo

Además de los triggers de GitHub, los agentes pueden ejecutar **hooks** en el entorno local. Un hook es una acción automática que se dispara en un momento del ciclo de vida del agente (al iniciar sesión, después de editar un archivo o al terminar una tarea). Sirven para convertir la retro en algo automático y para que las reglas del repo se apliquen sin depender de la memoria.

```mermaid
flowchart LR
    S["SessionStart"] --> C["Cargar AGENTS.md<br/>y plantilla de feature"]
    P["PostToolUse<br/>después de editar"] --> V["Check rápido / formato"]
    E["Stop<br/>fin de tarea"] --> R["Retro: actualizar<br/>AGENTS.md · skills · comandos · hooks"]
    R -. "Mejora continua" .-> S
```

### Hooks en Claude Code y/o Codex

- **Claude Code**: configurar hooks en `.claude/settings.json` (o settings del proyecto) para eventos como `SessionStart`, `PostToolUse` y `Stop`.
- **Codex**: usar los hooks/notificaciones equivalentes de su configuración para ejecutar acciones al cerrar una tarea o después de una edición.
- **Misma idea en ambos**: el hook no reemplaza el juicio humano; automatiza checks y captura fricción para que la retro tenga material concreto.

| Hook | Cuándo se dispara | Qué hace en este repo |
| --- | --- | --- |
| `SessionStart` | Al abrir una sesión de agente | Recuerda cargar `AGENTS.md`, `docs/feature-template.md` y los comandos `/spec`, `/plan`, `/verify`, `/review`. |
| `PostToolUse` | Después de editar archivos | Ejecuta un check rápido o formato; si falla, el agente corrige antes de seguir. |
| `Stop` | Al terminar una tarea | Ejecuta `npm run verify`, resume el resultado y sugiere actualizar `AGENTS.md`, skills, comandos o hooks si hubo fricción. |

Ejemplo mínimo de hook de Claude Code para verificar al terminar una tarea:

```json
{
  "hooks": {
    "Stop": [
      {
        "hooks": [
          {
            "type": "command",
            "command": "npm run verify"
          }
        ]
      }
    ]
  }
}
```

El objetivo es cerrar el círculo: **trigger de GitHub → agente → verificación → review → retro → actualizar reglas y hooks**. Así el workflow no solo se ejecuta: aprende de cada feature.

## Principios

- **Sin spec aprobada no se implementa**: si falta información, el agente pregunta antes de inventar.
- **Slices pequeños**: cambios fáciles de revisar y revertir.
- **Verificación empírica**: tests y build para lógica; navegador o capturas para UI.
- **Contexto limpio**: una sesión por feature y un revisor independiente del implementador.
- **El workflow se mejora solo**: cada fricción de la retro se convierte en una regla, un check o un comando.

## Puesta en marcha incremental

1. **Base**: `AGENTS.md`, scripts de verificación y plantilla de feature.
2. **Práctica**: aplicar el ciclo completo en 2–3 features pequeñas y ajustar el proceso.
3. **Automatización**: comandos/skills para `/spec`, `/verify` y `/review`, CI en GitHub.
4. **Triggers**: activar el agente revisor en `pull_request` y el flujo de desarrollo en `issues` con un secret configurado.
5. **Hooks**: agregar hooks de Claude Code y/o Codex para cargar contexto, verificar al editar y disparar la retro al cerrar cada tarea.

## Compartir en GitHub

GitHub renderiza los bloques `mermaid` directamente en los archivos Markdown. Al hacer commit y push de este documento, el diagrama se verá en la vista del archivo sin herramientas externas.
