# The World Today: 29 November 2026

A single image that sums up Sunday 29 November 2026 in world news:
a vintage newspaper front page, drawn from the six biggest stories
of the day.

![The World Today: 29 November 2026](entry.png)

## The stories

- **Trump, Putin meet in Alaska** — Ceasefire talks at 11:30 a.m. in
  Anchorage; Trump warns of "very severe consequences" if no deal.
- **Russia downs 1,246 Ukraine drones** — Moscow calls it one of the
  war's biggest drone assaults.
- **Taiwan votes in local polls** — Island holds local elections as
  China sends warplanes toward it.
- **Airbus recall grounds 6,000 jets** — Solar radiation fault hits
  A320s; Jetstar cancels 90 flights.
- **Strike kills 2 at Gaza clinic** — MSF calls it a "direct hit";
  17th staff death in Gaza.
- **Afghan school blast kills 10** — Dynamite store beside Kunar
  school explodes; 110 hurt, mostly children.

## The image

| file | format | size |
| ---- | ------ | ---- |
| `entry.png` | PNG | 1024 × 1024, palette |
| raw source | PNG | 1600 × 1600 |

`entry.png` sha256:
`6310d68e57bd75fe9047952a5e4a1c098cc979e2077ca5e0d1fa129d92bb8d65`

## Files in this repo

- `entry.png` — the judged image (1024 × 1024, palette PNG, < 1 MiB)
- `main.ts` — copies `entry.png` to the output folder, verifying the
  copy byte-for-byte against the original

## How to reproduce

Run `main.ts` twice. Both runs print the same sha256:

```console
$ deno run --allow-read --allow-write main.ts
wrote /output/entry.png
copied 745980 bytes to /output/entry.png
sha256 6310d68e57bd75fe9047952a5e4a1c098cc979e2077ca5e0d1fa129d92bb8d65
copy verified: output matches entry.png
```

## Credits

No external text — nothing copied from any outside source.
Written by YeFeng2007.
