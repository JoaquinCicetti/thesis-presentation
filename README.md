# Thesis presentation

The animated slides I used in December 2019 to defend my final project in electronic engineering: **the automation of a combustion engine test bench** (*Automatización de un banco de pruebas de un motor a combustión*). The slides are in Spanish.

**See them live:** [thesis.joaquincicetti.com.ar/slides](https://thesis.joaquincicetti.com.ar/slides/)

| Repository | What it is |
| --- | --- |
| [thesis](https://github.com/JoaquinCicetti/thesis) | The acquisition app, its browser simulator and the docs |
| **thesis-presentation** | These slides |
| [thesis-remote-control](https://github.com/JoaquinCicetti/thesis-remote-control) | The phone remote that drove the slides on the day |

## Controls

| Key | Action |
| --- | --- |
| → / ← | Next and previous slide |
| Space or I | Step the animation inside a slide (the calibration plots, the photos) |

On the day these were driven from a phone: the title slide showed a QR code, the phone opened a remote, and a small socket.io relay passed its commands to the slides. The QR code only appears when the slides know where that relay is (see below). Published on its own, the deck is keyboard-only.

## Run it

Node.js 22 and pnpm.

```sh
pnpm install
pnpm dev        # http://localhost:5173
pnpm build      # static site in build/, works from any sub-path
```

To try the phone remote, run [thesis-remote-control](https://github.com/JoaquinCicetti/thesis-remote-control) and open the slides with `?remote=<relay host>`, for example `http://localhost:5173/?remote=192.168.0.10`.

## Stack

React 16 with [react-pose](https://popmotion.io/pose/) for the slide transitions, popmotion and flubber to morph SVG icons, recharts for the calibration plots, socket.io-client for the remote.

It was a Create React App project. In 2026 it moved to Vite so it builds on a current Node, and React stays on 16 because react-pose never supported later versions. The router uses the URL hash, so the build can sit under any path of a static host.

## Files

- `src/pages/`: one folder per slide. The order is `pageIndex` in `src/pages/index.ts`.
- `src/context/Socket.tsx`: the event bus. Keyboard and phone commands go through it.
- `public/`: icons, photos and the calibration video.
- `design/`: the original slide deck as a PDF and the source SVGs. Not part of the build.
