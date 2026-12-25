# How to draw a pet

A pet is 14 rows of 16 letters. Each letter is a colour, a dot is nothing. In a terminal, two pixels one above the other share a cell: the character `▄` has one colour in its lower half and lets the background show in the upper one. That makes the pixels almost square, so people see a drawing and not a set of characters.

Draw the face from the front. A whole figure with paws turns into a blot at 16 pixels.

## 1. Look at a real one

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

## 3. Draw the face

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

To make a pet sweet, as the cats are, draw it whole:

- The head takes nine rows, the body five. It is 11 pixels wide, an odd number, so the nose is one pixel and the paws stand on both sides of the middle.
- Eyes of 1×2 pixels, far apart, with a blush of two pixels under each.
- Nose and mouth are three pink pixels, one above two. A black nose makes a cat look like a dog.
- Three tones of coat: dark round the edge, middle, pale beside the bib. The dark one still has to be seen on a black terminal.
- The tail lies in the first four columns, below the rows of the eyes, so it can swing while the eyes look around.

## 4. Add the looks

A pose lists only the rows that differ from the face:

| Pose | When it shows | What changes |
| --- | --- | --- |
| `left`, `right` | Claude is working | the pupil or its light moves by a pixel |
| `shut` | a blink, sleep | a dash of 3 pixels in place of each eye |
| `glad` | the work is done, the pet was petted | the eyes become `^`, the tongue is out |
| `work` | Claude is working | frames of 0.6 s, round and round |

`work` is where the character lives. The shiba sticks its tongue out, the rabbit's nose twitches, Claude types with both arms, the elephant makes a fountain, and Patrick eats a whole cabbage in six frames and chews for two more.

Keep the eyes and the mouth in different rows. The looks and the work frames then combine by themselves: Patrick eats and looks around at the same time.

## 5. Put it into the project

1. The drawing goes into a file of `hooks/pets/`, like its neighbours:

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

2. Its name goes into `PETS` and into its kind in `KINDS`, both in `hooks/pets/index.ts`. A kind is a card of the menu, the pets in it are its styles. A new kind is a new line there.
3. Its card goes into `hooks/pets/cards.ts`: the name, a line about it, the words `/pet` takes, what it says when the work is done, five numbers for fun.
4. The same name goes into `types/index.d.ts`.

## 6. Look at it

```sh
uv run --no-project --with pillow python tools/draw.py fox.png fox
```

The script draws every pose large and, at the right, the pet at about its size in a terminal, on dark and on light. It stops at a row that is not 16 letters or a letter with no colour, and says which.

![Every pet in every pose](pets.png)

Look at the small ones first. If you can't tell the breed there, go back to step 1 and make one mark stronger. More detail won't help.

## 7. Check it

```sh
claude plugin test .
claude plugin validate .
```

The test goes through every pet: the size of its rows, its colours, its words, its card. Then run `claude --plugin-dir .` and look at the pet in a real terminal.

`tools/media.py` makes the pictures of the README again: the title, the terminal, the shelf of pets.

## How it works

- `hooks/register.tsx`: the place beside the prompt and the `/pet` command. With no room at the side the pet stands over the prompt. In a window that has neither the room nor 60 columns there is none.
- `hooks/menu.tsx`: the cards, one for each kind.
- `hooks/pet.tsx`: the mood. It depends on the time, on whether Claude is working and on clicks. While the window is not in focus the pet keeps still.
- `hooks/draw.ts`: turns letters into coloured half blocks. macOS Terminal draws `▀` lower than it should, so the upper pixel is a background there and `▀` is never used.

Drawing never calls `setState`. Claude Code takes a drawing that asks to be drawn again on every call for a loop and removes it, and resizing a window calls it many times in a row.
