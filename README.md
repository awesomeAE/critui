# CritUI

React components for game interfaces. shadcn-compatible, MIT licensed, copied into your project as source.

Live previews and docs: [critui.com](https://critui.com)

## Install

Your project needs [shadcn/ui](https://ui.shadcn.com/docs/installation) set up. Then add any component by URL:

```bash
npx shadcn@latest add https://critui.com/r/player-card.json
```

Or register the namespace once and install by name:

```bash
npx shadcn@latest registry add @critui=https://critui.com/r/{name}.json
npx shadcn@latest add @critui/xp-bar @critui/health-meter
```

## Styles

Every component reads its colours, corners, borders, font and bar fills from CSS variables, so one set of components takes eight looks. Tactical sets your theme's root colours; the other seven apply to everything inside an element with their `data-style` and bring their own Google font.

| Style | Look | Install name |
| --- | --- | --- |
| Tactical | Charcoal surfaces, solid borders, one accent | `tactical` |
| Heist | Open-world crime: black outlines, slanted bars, condensed font | `style-heist` |
| Voxel | Blocky sandbox: square edges, bevels, segmented bars, pixel font | `style-voxel` |
| Storm | Battle royale: slanted bars, drop shadows, glossy fills | `style-storm` |
| Brick | Kids' sandbox: chunky rounded blocks, thick outlines, round font | `style-brick` |
| Rune | Fantasy RPG: gilded double frames, metallic bars, engraved serif | `style-rune` |
| Neon | Cyberpunk: hard angles, glowing edges, scanline bars | `style-neon` |
| Arcade | 8-bit: white pixel frames, offset shadows, chunky segments | `style-arcade` |

```bash
npx shadcn@latest add https://critui.com/r/style-voxel.json
```

```tsx
<main data-style="voxel">…</main>
```

Compare them live at [critui.com/docs/styles](https://critui.com/docs/styles).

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
| Inventory Grid | `inventory-grid` |
| Quest Tracker | `quest-tracker` |
| Ammo Counter | `ammo-counter` |
| Party HUD | `party-hud` |
| Kill Feed | `kill-feed` |
| Scoreboard | `scoreboard` |
| Ping Indicator | `ping-indicator` |
| Loot Pickup | `loot-pickup` |
| Match Banner | `match-banner` |
| Chat Log | `chat-log` |
| Currency Counter | `currency-counter` |
| Boss Health Bar | `boss-health-bar` |
| Stat Bar | `stat-bar` |
| Status Meter | `status-meter` |
| Action Progress | `action-progress` |
| Hotbar | `hotbar` |
| Compass | `compass` |
| Speedometer | `speedometer` |
| Notification Feed | `notification-feed` |
| Leaderboard | `leaderboard` |
| Voice Indicator | `voice-indicator` |

Every component takes its data and callbacks through props, has no framework imports and works in Vite as well as Next.js. Colours come from your shadcn theme tokens.

## Pro

Complete screens (game HUD, inventory, character select, party lobby, server browser, player progression) are available at [critui.com/pro](https://critui.com/pro).

## License

MIT, see [LICENSE](LICENSE).
