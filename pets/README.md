# Claude Pets

Animated pixel pets for Claude Code. A pet lives in your terminal, right beside the prompt. It watches the work, cheers when it is done and falls asleep after a quiet minute. Click it to pet it.

There are more than 25: Claude in eleven styles, dogs, cats, foxes and stranger company. Most have a scene of their own, such as a beaver that carries its stick through the picture and goes back for another.

## Start

```
/plugin install pets --marketplace iliabuilds/claude-pets
```

1. The pets show up only in the fullscreen layout of Claude Code. Type `/tui fullscreen` to turn it on.
2. Type `/pet` and press Enter. Left and right go through the animals, up and down change the style, Enter takes the pet. The last card is "no pet".

You start with Claude, which changes its style every five minutes.

## Commands

| Command | What it does |
| --- | --- |
| `/pet` | opens the menu |
| `/pet petryk` | takes a pet by its name |
| `/pet persian face` | the face alone; `whole` brings the rest back |
| `/pet shuffle any 10` | another pet every ten minutes |
| `/pet next` | the next pet of the shuffle right away |
| `/pet shuffle off` | keeps the pet you took |
| `/pet fav persian` | marks a favourite for the shuffle |
| `/pet off` | hides the pets |

## What it runs and keeps

The plugin is a mod: it draws beside the prompt and adds the `/pet` command. It makes no model calls, so it uses no tokens. It doesn't use the network or read your files and messages. It knows only whether Claude is working. It stores the pet you chose, your favourites and the shuffle.

It needs a terminal with 24-bit colour and Unicode block characters.

## More

Pictures of every pet, questions and the way to ask Claude for a new one are in the [repository](https://github.com/iliabuilds/claude-pets). If a pet looks broken in your terminal, [open an issue](https://github.com/iliabuilds/claude-pets/issues).

An unofficial project. Claude and Claude Code belong to Anthropic, and the Claude drawn here is fan art. MIT license.
