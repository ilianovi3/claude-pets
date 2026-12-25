<h1><img src="docs/title.png" alt="Claude Pets" width="100%"></h1>

Pixel pets that sit beside the prompt of Claude Code. They watch Claude work, cheer when it is done and fall asleep after a quiet minute. Click one to pet it.

![Patrick the hare eats a cabbage beside the prompt while Claude mends a test](docs/working.gif)

## The pets

![Nine pets, each at its work: three dogs, three cats, a rabbit, Patrick and Claude](docs/library.gif)

`/pet` opens the menu, a card for each kind: Dog, Cat, Rabbit, Claude. Left and right go through the kinds, up and down change the style on the card, Enter takes the pet, Esc leaves. The last card is "no pet". The choice is kept for your next sessions.

![The menu that /pet opens](docs/menu.png)

A name works too: `/pet patrick`, `/pet off`.

| Pet | While Claude works |
| --- | --- |
| Red shiba, black shiba, Dalmatian | looks around, tongue out |
| Maine Coon, Ragdoll, Persian | follows with its eyes, blinks, sometimes shows its tongue |
| Rabbit | twitches its nose |
| Patrick the hare | eats a cabbage, then the next one |
| Claude | types with both arms |

The cats are the first three of the [Cat Fanciers' Association's popular breeds for 2026](https://cfa.org/cat-talk/most-popular-breeds-for-2026/).

## Install

At the prompt of Claude Code in a terminal:

```
/plugin install pets --marketplace ilianovi3/claude-pets
```

Answer `y` to add the marketplace, then pick where the pets should live: every project or only this one. Then type `/pet`.

To update or remove them later, run in a shell:

```sh
claude plugin update pets@claude-pets
claude plugin uninstall pets@claude-pets
```

The pets need the fullscreen terminal layout, which `/tui fullscreen` turns on. Made on Claude Code 2.1.354 and tried on 2.1.358; earlier versions may not show them.

They make no model calls, so they cost nothing from your limit. They don't use the network, and the only thing they store is your choice.

## Contributing

New pets are welcome, and so are fixes. For a terminal where a pet looks broken, open an issue with a screenshot and the terminal's name.

To add a pet:

1. Fork the repository, clone your fork and make a branch.
2. Draw the pet. [docs/method.md](docs/method.md) goes from a photograph to a finished one and names the four files to change.
3. Look at every pose, large and at the terminal's size. This needs [uv](https://docs.astral.sh/uv/):

   ```sh
   uv run --no-project --with pillow python tools/draw.py fox.png fox
   ```

4. Try it in a real terminal, then run the checks:

   ```sh
   claude --plugin-dir .
   claude plugin test .
   claude plugin validate .
   ```

5. Add a line to `CHANGELOG.md` and open a pull request with the picture from step 3 and a screenshot of the terminal.

What a pull request should keep:

- The drawing is your own. A photograph is for looking at: don't trace somebody's pixel art or commit the photograph.
- Everything in the repository is in English.
- Pets make no model calls, don't use the network and read none of your files.

Contributions come under the [MIT license](LICENSE), as the rest of the project.

## About

An unofficial project. Claude and Claude Code belong to Anthropic, and the Claude drawn here is fan art. [MIT](LICENSE).
