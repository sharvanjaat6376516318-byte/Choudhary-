# Royal Ludo

Two-browser-tab Ludo-style game:

- `player/index.html` — 4-player game
- `admin/index.html` — game control dashboard

Open `player/index.html` and `admin/index.html` using a local server. Keep both tabs open; they synchronize through browser `localStorage`.

```bash
python3 -m http.server 8080
```

Then visit:

- http://localhost:8080/player/index.html
- http://localhost:8080/admin/index.html
