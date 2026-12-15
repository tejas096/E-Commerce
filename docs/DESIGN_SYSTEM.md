# Design System

## Purpose

Provide a neutral, brand-independent visual foundation for configurable storefronts. These are proposed defaults, not existing styles or approved brand choices. Keep brand colors, logo, and typography configurable per business rather than embedding them in feature components.

## Design principles

- Make product discovery, purchase decisions, and checkout clear and low-friction.
- Prefer readable hierarchy, predictable patterns, and restrained decoration.
- Design mobile-first and preserve accessible keyboard and screen-reader behavior.
- Use semantic status colors and text; never communicate state by color alone.
- Keep tenant brand customization separate from functional component styling.

## Tokens

### Neutral palette

| Token | Default | Use |
|---|---|---|
| `color-text` | `#171717` | Primary text |
| `color-text-muted` | `#525252` | Supporting text |
| `color-surface` | `#FFFFFF` | Main surfaces |
| `color-surface-muted` | `#F5F5F5` | Secondary panels |
| `color-border` | `#D4D4D4` | Dividers and control borders |
| `color-brand` | `#262626` | Default brand/action color; configurable |
| `color-brand-contrast` | `#FFFFFF` | Text/icons on brand action |
| `color-focus` | `#1D4ED8` | Visible keyboard focus |
| `color-success` | `#166534` | Success status |
| `color-warning` | `#854D0E` | Warning status |
| `color-danger` | `#B91C1C` | Error/destructive status |

Check text/background contrast for each tenant theme; do not assume custom brand colors pass accessibility contrast.

### Typography

- Default stack: system UI sans-serif; allow a tenant-configured font with a robust fallback.
- Body: 16px / 1.5 line-height.
- Small/meta: 14px / 1.4; do not use below 12px for essential content.
- Heading scale: 32px, 26px, 22px, 18px, 16px with clear semantic heading order.
- Use sentence case and concise control labels.

### Spacing, sizing, and shape

- Spacing scale in 4px units: `4, 8, 12, 16, 24, 32, 48, 64`.
- Content containers: small `640px`, standard `960px`, wide `1200px` max widths; use fluid gutters.
- Breakpoints: `sm 640px`, `md 768px`, `lg 1024px`, `xl 1280px`. Treat these as initial design tokens; verify actual layouts on devices.
- Radius: `4px` for compact controls, `8px` for cards/inputs, `12px` for dialogs/drawers.
- Shadows: subtle one-level card elevation and stronger overlay elevation; prefer borders over heavy shadows.
- Interactive target: aim for 44×44 CSS px where layout permits.

## Components and behavior

| Component | Proposed variants and behavior |
|---|---|
| Buttons | Primary, secondary, outline, quiet, destructive; clear hover/focus/disabled/loading states; prevent repeated submits while pending. |
| Inputs | Text, email, password, search, quantity; visible label, hint/error association, focus ring, disabled/read-only state. |
| Selects | Native accessible select where practical; label, keyboard operation, placeholder and error state. |
| Cards | Consistent border/radius/padding; avoid making non-interactive cards look clickable. |
| Product cards | Stable image area, product name, price, optional compare-at price, availability/badge, accessible link, optional save action. Avoid layout shifts. |
| Badges | Short text labels for status/attributes; include accessible text and never rely on color alone. |
| Modals | Use only for focused decisions; labelled title, focus management, Escape/close behavior, restore focus to trigger. |
| Drawers | Suitable for mobile navigation/cart; trap/restore focus appropriately and expose close control. |
| Navigation | Clear current location, keyboard-accessible menus, responsive collapse, descriptive link labels. |
| Product galleries | Main image plus labelled thumbnails; keyboard-operable selection; preserve aspect ratio and useful alt text. |
| Toasts | Brief non-blocking confirmation; errors remain available long enough and are announced accessibly. |
| Loading skeletons | Match final content geometry; mark loading state; avoid using skeletons as the only feedback for long operations. |
| Empty states | Explain why content is empty and offer a relevant next action (for example, continue shopping). |
| Error states | Explain the issue in plain language and provide retry/recovery where safe; never display fake success. |

## Customization

Expose brand color, logo, and typography through store configuration once the multi-business model is agreed. Use semantic tokens in components so themes can change without rewriting feature code. Do not let a tenant theme remove focus indicators or reduce legibility.

