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

Answer `y` to add the marketplace, then pick where the pets should live: every project or only this one.

The pets need the fullscreen terminal layout, which `/tui fullscreen` turns on. Made on Claude Code 2.1.354 and tried on 2.1.358; earlier versions may not show them.

They make no model calls, so they cost nothing from your limit. They don't use the network, and the only thing they store is your choice.

## Draw your own

[docs/method.md](docs/method.md) goes from a photograph to a finished pet, with the tricks that worked here and the mistakes already made.

## About

An unofficial project. Claude and Claude Code belong to Anthropic, and the Claude drawn here is fan art. [MIT](LICENSE).
