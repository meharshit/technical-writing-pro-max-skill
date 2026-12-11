# UI / design-system docs examples (craft)

Open with `tech-writing-craft.md`. Fictional **ParcelKit Design System** component.

## Component page shape

**Button** — triggers a single primary or secondary action.

### Anatomy
- Label
- Leading icon (optional)
- Loading state

### Do / Don't

| Do | Don't |
| --- | --- |
| One primary button per view | Two competing primaries |
| Use sentence-case labels | ALL CAPS labels |

### States
default · hover · focus · disabled · loading

### Accessibility
Keyboard focus visible; `aria-busy` when loading.

Do not invent tokens — cite the design-token source or TODO.
