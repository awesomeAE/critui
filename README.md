# CritUI

React components for game interfaces. shadcn-compatible, MIT licensed, copied into your project as source.

Live previews and docs: [critui.com](https://critui.com)

## Install

Your project needs [shadcn/ui](https://ui.shadcn.com/docs/installation) set up. Then add any component by URL:

```bash
npx shadcn@latest add https://critui.com/r/player-card.json
```

The Tactical theme (charcoal surfaces, solid borders, one accent) is optional:

```bash
npx shadcn@latest add https://critui.com/r/tactical.json
```

## Components

| Component | Install name |
| --- | --- |
| Player Card | `player-card` |
| Server Card | `server-card` |
| Online Status Badge | `online-status-badge` |
| XP Bar | `xp-bar` |
| Rank Badge | `rank-badge` |
| Achievement Toast | `achievement-toast` |
| Health Meter | `health-meter` |
| Cooldown Indicator | `cooldown-indicator` |
| Keybind Hint | `keybind-hint` |
| Item Slot | `item-slot` |
| Rarity Badge | `rarity-badge` |
| Item Tooltip | `item-tooltip` |

Every component takes its data and callbacks through props, has no framework imports and works in Vite as well as Next.js. Colours come from your shadcn theme tokens.

## Pro

Complete screens (party lobby, server browser, player progression) are available at [critui.com/pro](https://critui.com/pro).

## License

MIT, see [LICENSE](LICENSE).
