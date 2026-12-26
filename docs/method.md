# How to draw a pet

A pet is 14 rows of 16 letters. Each letter is a colour, a dot is nothing. In a terminal, two pixels one above the other share a cell: the character `▄` has one colour in its lower half and lets the background show in the upper one. That makes the pixels almost square, so people see a drawing and not a set of characters.

Every pet is drawn twice: **whole**, from the ears to the paws, and its **face** alone. A person picks the view in the menu with the space bar. Start with the whole one: it is the view people get first.

**All pets are drawn in one style.** A new one has to look as if it always lived here:

- the same grid, the same size of head, the eyes in the same place: 1×2 pixels in a whole pet, 2×3 in a face, tall, dark, with no light in them;
- flat colours, three tones of coat, a darker rim in place of an outline, no gradients and no single stray pixels;
- a small nose and mouth close under the eyes, a blush or a tongue for sweetness;
- the same moods in the same poses: a look aside, a dash for a blink, `^` for joy.

Before you call it done, draw it beside a cat and a dog: `python tools/draw.py both.png foxWhole persianWhole redWhole`. If it stands out by its eyes, its size or its detail, mend the new one, not the old ones. A thing that breaks a rule for its story, as the ghost that fades does, keeps all the others.

## 1. Look at a real one

If Claude draws the pet for you, send it two or three pictures before it starts, from Pinterest for example. Pixel art works best: it already shows what such an animal keeps at this size. Say what you like in each one: the pose, the eyes, the colours.

The pictures are there to learn from. The drawing itself is made anew, since this repository is public and the art in them belongs to somebody.

Open two or three photographs and write down five marks that tell the breed from across a room. For a shiba:

- a wide head, the ears far apart;
- pale cheeks;
- pale dots over the eyes;
- a black nose;
- a smile with the tongue out.

If a mark does not fit into 16 pixels, take another one. The first shiba here was drawn from memory with `( o o )` and `(Y)`, and it could have been any animal. With a photograph it took two tries.

## 2. Pick the colours

Five to eight are enough: the coat, its shade or pattern, a pale one, the inside of an ear, a dark one for the eyes and the nose, the tongue.

- Make a black coat dark grey, about `#403C3C`. Real black disappears on a dark terminal.
- Make a white coat slightly warm, about `#EDE9E3`, or it melts into a light terminal.
- A dog's eyes, nose and mouth are nearly black, `#151210`; for a cat keep that for the eyes alone. They are the darkest thing in the drawing, which keeps the face readable when it is small.

## 3. Draw it whole

The head takes the upper nine rows and is large, as a kitten's; the body gets the five that are left. A figure with true proportions turns into a blot at 16 pixels.

| Rows | What goes there |
| --- | --- |
| 0–2 | ears or a hat |
| 3–4 | forehead, stripes, brows |
| 5–6 | eyes, 1×2 pixels in the 6th and the 12th column |
| 7–8 | blush, nose, mouth |
| 9–11 | chest and sides |
| 12–13 | paws |

- The head is 11 pixels wide, in columns 3 to 13 counted from zero. The number is odd, so the nose is one pixel in column 8 and the paws stand on both sides of it.
- The tail has columns 0 to 3 and rows 7 to 13. Draw it three times, up, level and low, and it wags.
- Three tones of coat: dark round the edge, a middle one, a pale one beside the bib. The dark one still has to be seen on a black terminal, so don't draw a black outline.
- A blush of two pixels under each eye makes a pet sweet. Leave it out for a dog: its black nose of three pixels does the work.
- One mark carries the kind: the hare's tall ears, the lop's hanging ones and its white tail, the elephant's trunk and pink ears, the snowman's arms of twigs.
- Nothing has to be missing, only hinted. A tail can be two pixels and a tooth one.

The cats came from one drawing: change the ears, the stripes and the colours, and it is another cat. A coat alone is a pet made from another one:

```ts
export const blackWhole: Pet = {
  ...redWhole,
  colors: { O: '#45403F', S: '#625B5A' /* every letter of the drawing */ },
}
```

## 4. Draw the face

An order that works, rows counted from zero:

| Rows | What goes there |
| --- | --- |
| 0–3 | ears and the top of the head |
| 4–5 | forehead, stripes, brows |
| 6–7 | eyes, 2×2 pixels, or 3×3 down to row 8 |
| 8–9 | nose |
| 10–11 | mouth |
| 12–13 | chin, narrower than the head |

The ears of a hare or a rabbit take five rows, so everything else moves down.

What these pets taught:

- The face is symmetrical. The middle runs between the 8th and the 9th letter, so a nose is 2 or 4 pixels wide.
- Leave a row of coat between an eye and a pale brow. Without it the pet looks angry.
- Don't let the nose meet the mouth at its full width, or both become one black patch. A smile is two corners and two short dashes, like the letter `w`.
- Put a pale rim around eyes on a dark coat, or nobody will see them.
- Turn the corners of a wide mouth down and the pet is displeased. The first Persian here was.

To make a face sweet, as the cats' are:

- Take the head of the whole pet and draw it larger, 13 pixels wide in columns 2 to 14, with the same colours and the same marks. People must see one cat in both views.
- Eyes of 2×3 pixels in one colour, no light in them, and a blush of three pixels under each.
- Nose and mouth stay three pink pixels, one above two, close under the eyes. A black nose makes a cat look like a dog.
- A face that narrows towards the chin, and tall ears.

## 5. Add the looks

A pose lists only the rows that differ from the face:

| Pose | When it shows | What changes |
| --- | --- | --- |
| `left`, `right` | Claude is working | the pupil or its light moves by a pixel |
| `shut` | a blink, sleep | a dash of 3 pixels in place of each eye |
| `glad` | the work is done, the pet was petted | the eyes become `^`, the tongue is out |
| `work` | Claude is working | frames of 0.6 s, round and round |

`work` is where the character lives. The shiba sticks its tongue out, the rabbit's nose twitches, Claude types with both arms, the cats swing their tails and knead, the elephant makes a fountain, and Petryk eats a whole cabbage in six frames and chews for two more.

A pet can also have a story instead of one motion. Cowboy Claude swings a lasso, throws it, catches a cactus and is glad, in eight frames. For that:

- Tell it in one line first, with a beginning and an end: "the float goes under, the rod bends, out comes a fish".
- Make the hero smaller, nine pixels wide, and give the other six columns to the thing it works with.
- Let the eyes follow that thing. Set `isFree: true` and leave `left` and `right` empty: the frames then own every row, and no look or blink is laid over them.
- Look at the still first frame too. It is what people see while Claude waits, so the hat, the rod or the bar has to be in it.

Without `isFree`, keep the rows of the eyes for the eyes: no work frame changes them, and a tail or a raised ear stays below or above. The looks and the work frames then combine by themselves: Petryk eats and looks around at the same time. The tests check it.

## 6. Put it into the project

1. The face goes into a file of `pets/hooks/pets/`, like its neighbours. The whole pet goes into `pets/hooks/pets/whole.ts` under the same name with `Whole` after it:

   ```ts
   export const fox: Pet = {
     colors: { O: '#D9703A', F: '#F5EDE2', K: '#151210', P: '#E8798A' },
     face: [
       // 14 rows of 16 letters
     ],
     left: { 6: '…' },
     right: { 6: '…' },
     shut: { 6: '…', 7: '…' },
     glad: { 6: '…', 7: '…', 11: '…' },
     work: [{}, { 11: '…' }],
   }
   ```

2. Its name goes into `FACES`, into `whole` of `PETS` and into its kind in `KINDS`, all in `pets/hooks/pets/index.ts`. A kind is a card of the menu, the pets in it are its styles. A new kind is a new line there.
3. Its card goes into `pets/hooks/pets/cards.ts`: the name, a line about it, the words `/pet` takes, what it says when the work is done.
4. The same name goes into `pets/types/index.d.ts`.

## 7. Look at it

```sh
uv run --no-project --with pillow python tools/draw.py fox.png foxWhole fox
```

The script draws every pose large and, at the right, the pet at about its size in a terminal, on dark and on light. It stops at a row that is not 16 letters or a letter with no colour, and says which.

![Every pet in every pose](pets.png)

Look at the small ones first. If you can't tell the breed there, go back to step 1 and make one mark stronger. More detail won't help.

## 8. Check it

```sh
claude plugin test pets
claude plugin validate pets
```

The test goes through every pet: the size of its rows, its colours, its words, its card. Then run `claude --plugin-dir pets` and look at the pet in a real terminal. Keep that session open: it picks up every saved edit, and each new start with nothing but `/pet` in it stays in the Claude desktop app as an empty "Untitled" chat.

`tools/media.py` makes the pictures of the README again: the title, the terminal, the shelf of pets.

## How it works

- `pets/hooks/register.tsx`: the place beside the prompt and the `/pet` command. With no room at the side, in a window of fewer than about 80 columns, there is no pet: it would stand on the conversation.
- `pets/hooks/menu.tsx`: the cards, one for each kind.
- `pets/hooks/pet.tsx`: the mood. It depends on the time, on whether Claude is working and on clicks. While the window is not in focus the pet keeps still, and while the window changes its size the pet is not drawn: a terminal that is already narrower would fill a row with its colour.
- `pets/hooks/draw.ts`: turns letters into coloured half blocks. macOS Terminal draws `▀` lower than it should, so the upper pixel is a background there and `▀` is never used.

Drawing never calls `setState`. Claude Code takes a drawing that asks to be drawn again on every call for a loop and removes it, and resizing a window calls it many times in a row.
