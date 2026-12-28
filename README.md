# ed-docs

An offline-first writing workspace for people who like simple documents and explicit commands: Markdown in the browser, with ed/vi habits — `i`, `a`, `Esc`, `:w`, and the occasional `?`.

![ed-docs TUI](docs/screenshots/tui.png)

*The ed-inspired editor, local run.*

No Google Docs, no Microsoft 365, no Notion clone. No account, no server, no cloud sync, no collaboration. Your text lives only in this browser; `:w` writes to `localStorage`, and exporting `.md` is your backup.

**What you need:** Node.js 20+ and npm.

**Run it (one command):**

```bash
git clone https://github.com/danielrosemann/ed-docs.git && cd ed-docs/web && npm install && npm run dev
# open the local URL Vite prints
```

**What actually runs today:** a focused single-user editor. The service worker caches the app shell after the first load, then reading and writing work fully offline. Browser storage is local to your browser profile and device — clearing site data deletes documents, so export regularly.

## Start here (beginners)

1. Create a document with **New document** in the library.
2. Press `i` to insert at the cursor, `Esc` to return to normal mode.
3. Type `:w` and Enter to save. `:wq` saves and returns to the library.

## Editor reference

- Modes: `i` insert · `a` append at line end · `o` open line below · `Esc` normal mode
- Navigation: arrow keys or `h j k l` · `x` deletes a character
- Commands (`:` + Enter): `w` write · `q` quit to library · `wq` write and quit · `new [title]` · `e <title>` open by title · `help`
- Ex commands: addresses (`:3`, `:1,5p`, `:%d`), substitute (`:s/old/new/g`, `:%s/old/new/gc`), search (`/pattern`, `n`/`N`), `yy p P`, `u`, `Ctrl-r`, `.`, `q:` tape
- View and fun: `:preview`, `:history`, `:restore N`, `:golf`, `:gloom` / `:candle`, `:achievements`, `:set sound|nosound|clerk=off|mild|full|gloom`
- Import/export: `Export .md` downloads a Markdown copy, `Import .md` adds one; full backup export/restore lives in the library and never silently overwrites — differing docs land beside as conflict copies.
- Snapshots are written on every `:w` (max 20 per doc); undo is per open doc (max 100).

## Build

```bash
cd web && npm run typecheck && npm run build && npm run preview
```

No `.env` needed; everything is local. No compiled artifacts in the repo.

## Troubleshooting

- **Documents gone:** site data cleared means `localStorage` is gone — export `.md` regularly.
- **Offline does not work:** load once online so the service worker can cache.
- **Build errors:** Node >= 20? Run `npm install` again.
- **Keyboard dead:** is the editor focused? Press `Esc`, then `i` again.

## History

It starts in 2013 with `Add Upstream ED` by gregnietsky, then lay dormant for years. In May 2026 it was modernised with Codex into a React TUI, and on 2026-10-11 rebranded `Synapse` → `ed-docs` with the original GNU GPL licence restored. Long-term goal: about 80% feature parity with Word Online / Google Docs, with funny ed/vi quirks — sync and collaboration stay optional, local docs must always work offline.

## Licence

GNU GPLv3, see [LICENSE](LICENSE).

## Resources

- [Security policy](SECURITY.md) · [Contributing](CONTRIBUTING.md)
- [Code of conduct](CODE_OF_CONDUCT.md) · [Changelog](CHANGELOG.md)
- [Cheat sheet](cheat-sheet.md)
