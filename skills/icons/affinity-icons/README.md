# affinity-icons

Español · [English](README.en.md)

Skill para que un agente cree una librería de iconos profesional en Affinity: definir el estilo, dibujar, exportar, limpiar los SVG y revisar el conjunto. Sirve para cualquier estilo visual, porque el estilo se define en cada proyecto.

Usa el formato común `SKILL.md`, así que la misma carpeta sirve para Claude Code, Gemini CLI y Antigravity.

## Requisitos

- Affinity abierto, con su servidor MCP conectado al agente
- Node 18.3 o superior

Está probada en Windows.

## Instalar

```bash
pnpm dlx skills add shouydev/shouy-skills --skill affinity-icons
```

## Usar

Pídelo con tus palabras: "crea una librería de iconos en Affinity" o "exporta y limpia los iconos de esta categoría".

Los scripts de limpieza y muestra también funcionan solos:

```
node scripts/normalize-svg.mjs exportados icons --canvas 24
node scripts/preview.mjs icons preview.html 16,24,48
```

## Contenido

La skill está escrita en inglés, pero puedes pedirle los iconos en español.

- `SKILL.md`: forma de trabajar, revisión, nombres y categorías
- `references/affinity-mcp.md`: lo aprendido al usar el MCP de Affinity
- `scripts/draw-pixels.js`: dibuja iconos pixel en Affinity a partir de texto
- `scripts/normalize-svg.mjs`: limpia los SVG exportados, sin dependencias
- `scripts/preview.mjs`: muestra todos los iconos en claro y oscuro
