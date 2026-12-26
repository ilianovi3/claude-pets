import type { PetName } from './index'

export type Card = {
  name: string
  /** One line under the name in the menu. */
  about: string
  /** What `/pet` takes for this one beside its name. */
  words: readonly string[]
  /** Said when the work is done. */
  glad: string
  /** Said while Claude works; most have nothing to say. */
  busy?: string
}

export const CARDS: Record<PetName, Card> = {
  red: { name: 'Red shiba', about: 'watches you type', words: ['shiba', 'red'], glad: 'wow' },
  black: { name: 'Black shiba', about: 'the quiet one', words: ['black'], glad: 'wow' },
  dalmatian: { name: 'Dalmatian', about: 'counts its own spots', words: [], glad: 'woof!' },
  maineCoon: { name: 'Maine Coon', about: 'thinks it is a lion', words: ['mainecoon', 'coon'], glad: 'meow' },
  ragdoll: { name: 'Ragdoll', about: 'goes limp in meetings', words: [], glad: 'purr' },
  persian: { name: 'Persian', about: 'born to be brushed', words: [], glad: 'prrr' },
  blackCat: { name: 'Black cat', about: 'brings good luck only', words: ['blackcat'], glad: 'mrrp' },
  smokeCat: { name: 'Smoke cat', about: 'here, then gone', words: ['smokecat', 'smoke'], glad: 'mew' },
  lilacCat: { name: 'Lilac cat', about: 'knows it is pretty', words: ['lilaccat', 'lilac'], glad: 'mrow' },
  fox: { name: 'Red fox', about: 'knows a shortcut', words: ['fox', 'redfox'], glad: 'yip!' },
  arcticFox: { name: 'Arctic fox', about: 'stays cool under load', words: ['arctic', 'white fox', 'arcticfox'], glad: 'yip!' },
  rabbit: { name: 'Lop rabbit', about: 'all ears, both hang low', words: ['rabbit', 'bunny', 'lop'], glad: 'hop!' },
  // Petryk was Patrick before 2.13.1: the key stays, for people's saved choices are written with it.
  patrick: { name: 'Petryk', about: 'a hare, one more cabbage', words: ['hare'], glad: 'yum', busy: 'crunch' },
  capybara: { name: 'Capybara', about: 'has never been in a rush', words: ['capy', 'onsen'], glad: 'so warm', busy: 'soaking' },
  beaver: { name: 'Beaver', about: 'one more stick', words: ['castor'], glad: 'dam good!' },
  hyrax: { name: 'Awawa the hyrax', about: 'cousin of an elephant', words: ['awawa', 'dassie', 'daman'], glad: 'AWAWAWA!', busy: 'awawa' },
  elephant: { name: 'Elephant', about: 'never forgets a test', words: [], glad: 'toot!', busy: 'splash' },
  snowman: { name: 'Snowman', about: 'afraid of a hot reload', words: [], glad: 'hooray!', busy: 'brrr' },
  ghost: { name: 'Ghost', about: 'haunts dead code', words: ['boo'], glad: 'boo!', busy: 'ooooh' },
  claude: { name: 'Claude', about: 'yes, that one', words: [], glad: 'done' },
  cowboy: { name: 'Cowboy Claude', about: 'ropes bugs, not cattle', words: ['cowboy'], glad: 'yee-haw!' },
  angler: { name: 'Angler Claude', about: 'waits for the build', words: ['angler', 'fishing'], glad: 'got one!', busy: 'shh' },
  lifter: { name: 'Lifter Claude', about: 'does the heavy lifting', words: ['lifter', 'gym'], glad: 'new record!', busy: 'one more' },
  builder: { name: 'Builder Claude', about: 'ships a snowman a day', words: ['builder'], glad: 'ta-da!' },
  thrower: { name: 'Snowball Claude', about: 'never misses the fir', words: ['snowball', 'thrower'], glad: 'gotcha!' },
  astronaut: { name: 'Space Claude', about: 'lost all its weight', words: ['space', 'astronaut'], glad: 'wheee!', busy: 'floating' },
  blaster: { name: 'Blaster Claude', about: 'asteroids and bugs only', words: ['blaster', 'laser'], glad: 'pew pew!' },
  beach: { name: 'Beach Claude', about: 'out of office, almost', words: ['beach', 'vacation'], glad: 'ahhh!', busy: 'aloha' },
  detective: { name: 'Detective Claude', about: 'follows the stack trace', words: ['detective', 'sherlock', 'sleuth'], glad: 'found it!', busy: 'hmm' },
  coder: { name: 'Laptop Claude', about: 'works on its machine', words: ['laptop', 'coder', 'developer'], glad: 'it builds!', busy: 'tap tap' },
}

/** The pet a person means by a word, or nothing. */
export function petOf(text: string): PetName | 'off' | undefined {
  const word = text.trim().toLowerCase()
  if (['off', 'none', 'no pet'].includes(word)) return 'off'

  return (Object.keys(CARDS) as PetName[]).find(x => [x.toLowerCase(), CARDS[x].name.toLowerCase(), ...CARDS[x].words].includes(word))
}
