<h1><img src="docs/title.png" alt="Claude Pets: animated pixel pets for Claude Code" width="100%"></h1>

**Claude Pets** is a plugin for [Claude Code](https://code.claude.com/docs) that puts an animated pixel pet in your terminal, right beside the prompt. A shiba, a cat, a fox, a rabbit, Petryk the hare, a capybara, a beaver, a hyrax, an elephant, a snowman, a ghost or Claude itself watches the work, cheers when it is done and falls asleep after a quiet minute. Click it to pet it.

```
/plugin install pets --marketplace iliabuilds/claude-pets
```

The pets show up only in the fullscreen layout of Claude Code. Type `/tui fullscreen` to turn it on, then `/pet` to pick one.

![Petryk the hare eats a cabbage beside the prompt while Claude mends a test](docs/working.gif)

Want another animal? Ask Claude to draw it and open a pull request. [Here's how](#ask-claude-for-a-pet-recommended).

## The pets: Claude, dogs, cats, foxes, rabbits, a capybara, a beaver, a hyrax, an elephant, a snowman and a ghost

![Every pet at its work: eleven Claudes, three dogs, six cats, two foxes, a rabbit, Petryk, a capybara, a beaver, a hyrax, an elephant, a snowman and a ghost](docs/library.gif)

`/pet` opens the menu, a card for each kind: Claude, Dog, Cat, Fox, Rabbit, Capybara, Beaver, Hyrax, Elephant, Snowman, Ghost. Left and right go through the kinds, up and down change the style on the card, Enter takes the pet, Esc leaves. The line under the cards has the rest, by key or by mouse: the space bar shows the pets whole or their faces alone, `F` marks a favourite, `S` opens the shuffle. The last card is "no pet". The choice is kept for your next sessions.

![Type /pet and press Enter: left and right pick a pet, up and down change its style, Enter takes it](docs/menu.gif)

A name works too, with a view after it or without: `/pet petryk`, `/pet persian face`, `/pet whole`, `/pet off`.

| Pet, whole | While Claude works |
| --- | --- |
| Claude | types with both arms |
| Cowboy Claude | swings a lasso and catches a cactus |
| Angler Claude | waits for a bite, then pulls out a fish |
| Lifter Claude | does a bench press |
| Builder Claude | makes a snowman, from the first ball to the hat |
| Snowball Claude | makes a snowball and throws it at a fir |
| Space Claude | drifts among the stars |
| Blaster Claude | shoots an asteroid with a laser, the recoil carries it up |
| Beach Claude | sips on a lounger under an umbrella, until the tide comes for its feet |
| Detective Claude | follows the prints with a lens and finds a bug |
| Laptop Claude | types in headphones, meets an error, gets a green tick |
| Red shiba, black shiba, Dalmatian | wags its tail, tongue out |
| Maine Coon, Ragdoll, Persian, black, smoke and lilac cats | sits, swings its tail, kneads with its paws |
| Red fox, arctic fox | swings a large tail, flicks an ear, tongue out |
| Lop rabbit | twitches its nose, then its tail |
| Petryk the hare | eats a cabbage, then the next one |
| Capybara | sits in a hot spring; a maple leaf lands on its head, and it sinks to its eyes |
| Beaver | brings a stick from the right, sits down with it, carries it off to the left and goes back for another |
| Awawa the hyrax | sits on a stump, looks left and right and shouts awawa |
| Elephant | drinks through its trunk, then makes a fountain |
| Snowman | gets snowed on, then throws its arms up and the drift off its hat |
| Ghost | floats, fades until only its eyes are left, comes back with a boo |

The faces do smaller things: a tongue, a nose, an ear, and Petryk still eats.

## Shuffle and favourites

You start with Claude, and every five minutes the pet changes to another style of its kind. `/pet shuffle off` keeps the one you took. In the menu, `F` marks the pet on the card as a favourite, and `S` opens the shuffle:

- left and right pick what the pet changes to by itself: nothing, any pet, another style of the same pet, or a favourite;
- up and down change the wait by five minutes, down from one minute makes it random, 1 to 60 minutes thrown anew each time;
- digits set any number of minutes, `7.5` too;
- `V` turns the view switch on: with each wait the whole pet and its face take turns, even when the pet stays the same.

The same by command:

```
/pet fav persian
/pet shuffle any 10
/pet shuffle styles 2.5
/pet shuffle fav random views
/pet shuffle views on
/pet shuffle off
```

`/pet next` changes the pet right away. It takes another one from the set your shuffle uses, and the wait starts over.

The shuffle changes the pet of the session it runs in. A new session starts with the pet you took last.

## Install the plugin

At the prompt of Claude Code in a terminal:

```
/plugin install pets --marketplace iliabuilds/claude-pets
```

Answer `y` to add the marketplace, then pick where the pets should live: every project or only this one. Then type `/pet`.

To get new pets later, run both lines in a shell and start Claude Code again:

```sh
claude plugin marketplace update claude-pets
claude plugin update pets@claude-pets
```

To remove them: `claude plugin uninstall pets@claude-pets`.

No pet in sight? Turn on the fullscreen layout with `/tui fullscreen`. Made on Claude Code 2.1.354 and tried on 2.1.358; earlier versions may not show them.

## Questions

**Do the pets use tokens?** No. They make no model calls, so they cost nothing from your limit.

**What do they see?** Whether Claude is working, and nothing of what you write. They don't use the network, and the only things they store are the pet you chose, your favourites and the shuffle.

**Which terminals work?** One with 24-bit colour and Unicode block characters. The pets were drawn in Warp. The Terminal app of macOS places half blocks lower than others, so it gets a drawing of its own. If a pet looks broken in yours, please open an issue.

**The pet is not there.** Turn on the fullscreen layout with `/tui fullscreen`, then type `/pet`. In a window of fewer than about 80 columns there is no room for one: make it wider and the pet comes back.

**Is it the same as `/buddy`?** No, `/buddy` is Claude Code's own companion. These pets are separate: `/pet off` hides them.

## Contributing

New pets are welcome, and so are fixes. For a terminal where a pet looks broken, open an issue with a screenshot and the terminal's name.

### Ask Claude for a pet (recommended)

You don't have to draw or write code. Claude draws the pet, you say what you like.

1. Make your own copy of the repository and start Claude Code in it. This needs the [GitHub CLI](https://cli.github.com), signed in with `gh auth login`, and [uv](https://docs.astral.sh/uv/) for the pictures.

   ```sh
   gh repo fork iliabuilds/claude-pets --clone
   cd claude-pets
   claude --plugin-dir pets
   ```

2. Ask for the pet. A name is enough:

   ```
   Add a red panda.
   ```

   You can add two things:

   - **A scene**, what the pet does while Claude works: "it climbs a bamboo, takes a bite and slides down". Without one Claude makes it up.
   - **Pictures**, two or three, dragged into the terminal. This helps the most. Pixel art from Pinterest works best. Say what you like in each: the pose, the eyes, the colours. Claude learns from them and draws its own.

   A scene is best told step by step, with where it starts, what happens and how it comes round again. This is what you could write for two of the pets that are here already:

   | What to write | What it does |
   | --- | --- |
   | Add a beaver.<br><br>Scene:<br>1. The picture is empty.<br>2. The beaver walks in from the right with a stick in its teeth.<br>3. It sits down facing us and holds the stick in its mouth.<br>4. It walks off to the left.<br>5. It comes back from the left without the stick and walks out to the right.<br>6. Again from the start: it comes in with a new stick. | ![The beaver brings a stick, sits with it, carries it off and comes back for another](docs/scene-beaver.gif) |
   | Add a style for Claude: a cowboy with a hat and a lasso.<br><br>Scene: it swings the lasso over its head, throws it at a cactus, catches it and tosses its hat for joy. | ![Cowboy Claude swings a lasso, catches a cactus and tosses its hat](docs/scene-cowboy.gif) |

   One line works too: "Add a penguin that slides on its belly".

3. Claude shows you a picture of every pose. Ask for changes in plain words, such as "bigger ears" or "slower tail". Then run `/pet` in the same session and take your pet: it is already there, and each change shows up by itself.

4. When you like it, say:

   ```
   Open a pull request.
   ```

   A pull request is how your pet gets from your copy into this one. Claude runs the checks, sends the pet to your copy on GitHub, opens the request and gives you the link. Drag the picture of the poses into it there, so everyone can see your pet. After the merge everybody gets your pet with the next update.

### Draw it yourself

1. Fork the repository, clone your fork and make a branch.
2. Draw the pet. [docs/method.md](docs/method.md) goes from a photograph to a finished one and names the four files to change.
3. Look at every pose, large and at the terminal's size. This needs [uv](https://docs.astral.sh/uv/):

   ```sh
   uv run --no-project --with pillow python tools/draw.py fox.png fox
   ```

4. Try it in a real terminal, then run the checks:

   ```sh
   claude --plugin-dir pets
   claude plugin test pets
   claude plugin validate pets
   ```

   Keep that session open while you draw: it picks up every saved edit, so there is no need to start Claude Code again. Each new start in which you only run `/pet` stays in the Claude desktop app as an empty "Untitled" chat.

5. Leave the library GIF alone: GitHub draws it again with your pet after the merge. Add a line to `CHANGELOG.md` and open a pull request with the picture from step 3 and a screenshot of the terminal.

### What every pull request keeps

- The drawing is new, yours or Claude's. Pictures are for looking at: don't trace somebody's pixel art or commit the pictures.
- Everything in the repository is in English.
- Pets make no model calls, don't use the network and read none of your files.

Contributions come under the [MIT license](LICENSE), as the rest of the project.

## About

An unofficial project. Claude and Claude Code belong to Anthropic, and the Claude drawn here is fan art. [MIT](LICENSE)
