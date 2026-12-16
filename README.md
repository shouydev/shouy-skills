# shouy-skills

Español · [English](README.en.md)

[![skills.sh](https://skills.sh/b/shouydev/shouy-skills)](https://skills.sh/shouydev/shouy-skills)

Mi colección personal de skills para agentes de IA. Aquí guardo las que creo y las que encuentro por internet y uso de verdad. Las que dejan de servirme, se van.

Todas usan el formato `SKILL.md`, así que funcionan en Claude Code, Gemini CLI, Antigravity y otros agentes compatibles.

## Skills

### Iconos (`icons`)

| Skill | Para qué sirve | Origen |
| --- | --- | --- |
| [affinity-icons](skills/icons/affinity-icons/) | Crear librerías de iconos en Affinity, en cualquier estilo, y exportarlas a SVG limpio | Propia |
| [pixel-outline-icons](skills/icons/pixel-outline-icons/) | Dibujar iconos pixel de contorno en 11×11 y exportarlos a SVG | Propia |

## Instalar

Toda la colección:

```bash
pnpm dlx skills add shouydev/shouy-skills
```

Solo una skill:

```bash
pnpm dlx skills add shouydev/shouy-skills --skill pixel-outline-icons
```

Ver las disponibles sin instalar:

```bash
pnpm dlx skills add shouydev/shouy-skills --list
```

Actualizar las instaladas:

```bash
pnpm dlx skills update
```

## Estructura

```
skills/
└── <categoría>/
    └── <skill>/
        ├── SKILL.md       obligatorio
        ├── scripts/       opcional
        ├── references/    opcional
        └── SOURCE.md      solo si es de otra persona
```

Las categorías se crean cuando hay una primera skill que guardar en ellas, por ejemplo `icons` o `web-design`.

## Agregar una skill

1. Ponla en `skills/<categoría>/<nombre>/`. La carpeta se llama igual que el `name` de su `SKILL.md`.
2. Agrégala a la tabla de este README y a la de `README.en.md`.
3. Si es de otra persona, lee todo su contenido antes de instalarla, conserva su licencia y crea un `SOURCE.md` con el enlace original, el autor, la licencia, la fecha y lo que cambiaste.

Para descartar una skill, borra su carpeta y su fila. El historial de Git la conserva.

## Licencia

Las skills propias usan la licencia [MIT](LICENSE). Las de otras personas conservan la suya, indicada en su carpeta.
