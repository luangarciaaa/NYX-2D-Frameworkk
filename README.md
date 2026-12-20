[README.md](https://github.com/user-attachments/files/36624823/README.md)
# 2D Motion Lab

A small, standalone browser experiment for learning how basic platformer movement responds to changes in physics parameters.

I started this project while exploring game development independently. My background is in civil engineering, and I wanted a simple way to experiment with movement without rebuilding a complete game every time.

This public lab is separate from my original game project, NYX. It contains a newly written generic movement example, not the NYX engine or its assets.

## Features

- Horizontal acceleration and friction
- Adjustable gravity, speed and jump strength
- Double jump and flat-ground collision
- Live parameter controls and movement telemetry

## Run locally

With Python 3 installed, run `python -m http.server 8000` from the repository root and open http://localhost:8000 in a desktop browser. No build step or external libraries are required.

Use A/D or the arrow keys to move and Space to jump. Click outside the sliders before using keyboard controls.

## Tests

With Node.js 20 or newer, run `node --test tests/physics.test.mjs`.

## Status and roadmap

This is an early experiment, not a production-ready engine. It currently supports flat-ground collision only. Future work may include platform collisions, fixed-step simulation and additional tests. No adoption or download metrics are claimed.

## License

MIT, if approved by the repository owner before publication. Only the files in this standalone repository are intended for release. The NYX game, its code, characters, artwork, audio and other proprietary materials are not included.
