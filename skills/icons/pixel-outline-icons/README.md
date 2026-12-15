# pixel-outline-icons

Español · [English](README.en.md)

Skill para que un agente dibuje iconos pixel de contorno: retícula de 11×11, trazo de 1 píxel, formas gorditas y minimalistas, un solo color. Incluye 21 iconos base y un script que valida, muestra y exporta a SVG.

Usa el formato común `SKILL.md`, así que la misma carpeta sirve para Claude Code, Gemini CLI y Antigravity.

## Instalar

Desde la raíz de [shouy-skills](../../../README.md):

```
pnpm dlx skills add ./ --skill pixel-outline-icons -g -a claude-code -a gemini-cli -a antigravity
```

## Usar

Pídelo con tus palabras: "hazme un icono pixel de un trofeo" o "agrega un candado a mi set de iconos".

El script también funciona solo, con Node 18 o superior:

```
node scripts/pixel-icons.mjs check   icons
node scripts/pixel-icons.mjs preview icons --out preview.html
node scripts/pixel-icons.mjs build   icons --out svg
```

## Contenido

La skill está escrita en inglés, pero puedes pedirle los iconos en español.

- `SKILL.md`: reglas del estilo y forma de trabajar
- `icons/`: iconos base en texto
- `scripts/pixel-icons.mjs`: validar, muestra y exportar, sin dependencias
- `references/web-usage.md`: tamaños y píxeles iguales en cualquier pantalla
