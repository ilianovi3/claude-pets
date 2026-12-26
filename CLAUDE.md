# claude-pets

- **The library GIF (library.gif in docs) shows every pet as it is now.** When a pet is added or an old one changes, the GIF is drawn again and pushed in the same go: `uv run --no-project --with pillow python tools/media.py library`. `.github/workflows/library.yml` does it on `main` when that was forgotten, so pull before the next commit.
- The other pictures are made by hand when they no longer match: `tools/draw.py` with pets.png in docs as its target, `tools/media.py title working menu scenes icon social`. `scenes` are the beaver and the cowboy of "Contributing". `menu` draws the menu GIF and its still picture after `hooks/menu.tsx`: when the menu changes, both change with it.
- **No path to a picture of the repository in backticks or a code block** in a text file: the plugin directory may send the plugin to a manual review for it. Name the picture in words, or show it as an image.
- **All pets are drawn in one style**: the list is at the top of [docs/method.md](docs/method.md). A new pet is looked at beside a cat and a dog before it is pushed.
- A new pet goes through [docs/method.md](docs/method.md). A change a person sees raises the version in `.claude-plugin/plugin.json` and gets a line in `CHANGELOG.md`.
- **Every new version is a GitHub release**, made right after its commit is pushed: `gh release create vX.Y.Z --target <commit> --title "X.Y.Z: <what is new>" --notes-file <file>`, with the changelog's lines and the library GIF linked at the tag. A pet that an open issue asked for closes that issue.
- **When a contributor asks for a pet** (`origin` is a fork; the README sends people here with no more than "Add a red panda."):
  1. No pictures came with the request: ask once for two or three, pixel art from Pinterest best. They may say no; go on then. No scene: tell your own in one line before you draw.
  2. Make a branch and go through the whole of [docs/method.md](docs/method.md): the whole pet and its face, the four files, beside a cat and a dog. The pictures are for looking: never trace them, never commit them.
  3. Show the poses drawn by `tools/draw.py`, say where the picture lies, and ask what to change. A session started with `--plugin-dir .` picks up every edit: tell them to look with `/pet`.
  4. When they ask for the pull request: both checks green, one line under "Unreleased" in `CHANGELOG.md`, no new version, no new library GIF (GitHub draws it after the merge). Commit the named files, push to their fork, `gh pr create --repo ilianovi3/claude-pets`. In its text: who the pet is, its scene in one line, and a request to drag the poses' picture into the page, since `gh` can't attach one. Give them the link.
- Everything in the repository is in English. Checks: `claude plugin test .` and `claude plugin validate .`.
