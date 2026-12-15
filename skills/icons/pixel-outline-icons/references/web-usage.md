# Using the icons on the web

## SVG format

```html
<svg viewBox="0 0 11 11" width="22" height="22" fill="currentColor" shape-rendering="crispEdges" aria-hidden="true">
  <path d="M1 2h9v1h-9z"/>
</svg>
```

Each horizontal run of pixels is `M{x} {y}h{length}v1h-{length}z`. The color comes from the surrounding text, so it follows the theme and hover states on its own.

## Size

What decides whether an icon looks thick is the size of **each pixel in the drawing**, not of the whole icon.

| Drawing pixel | Icon | Use |
| --- | --- | --- |
| 2 px | 22 px | inside buttons; this is the minimum |
| 2.5 px | 27 px | usual size |
| 4 px | 44 px | hero |

Below 2 px the icon looks thin.

## Even pixels

On a screen scaled to 125% or 150%, a fixed CSS size splits the pixels unevenly and some come out larger than others. Make each drawing pixel cover a whole number of screen pixels:

```js
const iconSize = (px) => {
  const dpr = window.devicePixelRatio || 1;
  return (11 * Math.max(1, Math.round(px * dpr))) / dpr; // width and height in CSS px
};
```

Recalculate on `resize`, which also fires on zoom. In React or Next, do it in an effect: `window` does not exist on the server. Without JavaScript, use 22, 33 or 44 px.

## Accessibility

If the icon sits next to text, use `aria-hidden="true"`. If it is alone in a button, put the `aria-label` on the button.
