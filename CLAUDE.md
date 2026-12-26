# claude-pets

- **`docs/library.gif` shows every pet as it is now.** When a pet is added or an old one changes, the GIF is drawn again and pushed in the same go: `uv run --no-project --with pillow python tools/media.py library`. `.github/workflows/library.yml` does it on `main` when that was forgotten, so pull before the next commit.
- The other pictures are made by hand when they no longer match: `tools/draw.py docs/pets.png`, `tools/media.py title working menu icon social`. `menu` draws `docs/menu.gif` and its still `docs/menu.png` after `hooks/menu.tsx`: when the menu changes, both change with it.
- **All pets are drawn in one style**: the list is at the top of [docs/method.md](docs/method.md). A new pet is looked at beside a cat and a dog before it is pushed.
- A new pet goes through [docs/method.md](docs/method.md). A change a person sees raises the version in `.claude-plugin/plugin.json` and gets a line in `CHANGELOG.md`.
- Everything in the repository is in English. Checks: `claude plugin test .` and `claude plugin validate .`.
