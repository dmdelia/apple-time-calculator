# Time Calculator

A calculator made for time, with a liquid glass look inspired by iOS. Add, subtract, multiply and divide hours, minutes and seconds, or find the span between two clock times, even past midnight.

## Features

- **Smart input:** `20:00 + 6:30` gives 02:30 the next day. The second value is read as a length.
- **Live result:** the answer updates while you type.
- **Live Now:** `20:00 − Now` keeps counting down.
- **Advanced mode:** dates, time zones, weeks, months and brackets.
- **Conversions:** every length also appears in hours, minutes and seconds. Tap one to copy it.
- **History:** tap a past result to use it again.
- **Light and dark mode:** follows your device.
- **Home Screen app:** opens full screen with its own icon on iPhone.

## Examples

| Input | Result |
| --- | --- |
| `22:30 → 6:45` | 8h 15m |
| `20:00 + 6:30` | 02:30, next day |
| `9:00 → 17:30 − 0:45` | 7h 45m |
| `9 → 17 × 5` | 40h |
| `1h 30m ÷ 4` | 22m 30s |
| `7h ÷ 30m` | 14 |
| `22:30 + 90` | 00:00, next day |

A plain number added to or taken from a time counts as minutes. `→` is worked out first, then `×` and `÷`, then `+` and `−`.

### Advanced mode

| Input | Result |
| --- | --- |
| `18.12.2026 + 45` | 01.02.2027 |
| `18.12.2026 → 24.12.2026` | 6d |
| `31.01.2027 + 1 mo` | 28.02.2027 |
| `31.12.2026 − Now` | Live countdown |
| `20:00 → Tokyo` (from Berlin) | 04:00, next day |
| `(1h + 30m) × 2` | 3h |
| `7h 45m × (200)` | 1'550 |

A number in brackets stays a plain number. Times combined with it count as decimal hours, and the result is a plain number too.

## Keyboard shortcuts

| Key | Action |
| --- | --- |
| `h` `m` `s` | Hours, minutes, seconds |
| `d` | Days |
| `:` | Clock time |
| `>` or `→` | Until |
| `n` | Current time |
| `Enter` | Equals |
| `Backspace` | Delete the last entry |
| `Esc` | Clear all |
| `Cmd/Ctrl + C` | Copy the result |

## Run locally

Requires Node.js 20 or newer. There are no packages to install.

```bash
git clone https://github.com/dmdelia/apple-time-calculator.git
cd apple-time-calculator
npm start
```

Then open http://localhost:3000.

## Deploy on Railway

1. In Railway, create a new project from this GitHub repository.
2. Wait for the deploy to finish.
3. Generate a domain in the service's networking settings.

No environment variables are needed. Railway sets `PORT`, and `/health` is used as the health check.

## Project structure

```
├── server.js                  Small Node server, no dependencies
├── package.json
├── railway.json               Start command and health check
└── public/
    ├── index.html             The whole calculator: layout, styles and logic
    ├── sw.js                  Offline support
    ├── manifest.webmanifest   Home Screen app settings
    ├── favicon.svg            Browser tab icon, plus PNG icons for phones
    └── inter.woff2            Font for non-Apple devices
```

## Privacy

Calculations and history stay in your browser. Nothing is sent to a server, and there is no tracking.

## Good to know

- Clock times use the 24-hour format.
- History does not sync between devices.

## Credits

The [Inter](https://rsms.me/inter/) typeface is licensed under the SIL Open Font License 1.1.

This is an independent project and is not affiliated with or endorsed by Apple Inc.
