# Menu Suite

A web-based seasonal dinner menu platform with an editorial, luxury hospitality aesthetic.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3001](http://localhost:3001).

## Routes

| Route | Description |
|-------|-------------|
| `/` | Current seasonal menu |
| `/archive` | Browse all published seasons |
| `/archive/[season]` | View a specific season |
| `/about` | Restaurant story & philosophy |
| `/admin` | Season management |
| `/admin/editor?season=slug` | Edit menu courses |

## Admin

Default password: `willow`

Set `ADMIN_PASSWORD` in `.env.local` for production:

```
ADMIN_PASSWORD=your-secure-password
```

## Data

Menu data is stored in `data/menus.json`. The admin panel reads and writes to this file via Server Actions.

Hero images can be uploaded via the editor (saved to `public/uploads/`).

## Design

- **Typography:** Cormorant Garamond (display) + Lora (body)
- **Palette:** Parchment, forest green, sage, gold accents
- **Philosophy:** Editorial restraint — elegance over animation
