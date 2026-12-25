import type { Pet } from './pet'

/** A ginger lop: the ears hang to the chin, and fly up when it is glad. */
export const rabbit: Pet = {
  colors: {
    O: '#DB954F', H: '#E8B06F', E: '#A8744C', D: '#7C5238', L: '#F2D2A3', W: '#FFFAF0', N: '#E58F92', T: '#9A6240', K: '#1E1512', B: '#EFA583',
    P: '#E8798A',
  },
  face: [
    '................',
    '...EE.HHHH.EE...',
    '..EEEHHHHHHEEE..',
    '.EEDHHHHHHHHDEE.',
    '.EEDOOOOOOOODEE.',
    'EEDOOOOOOOOOODEE',
    'EEDOKKOOOOKKODEE',
    'EEDOKKOOOOKKODEE',
    'EEDOOOLNNLOOODEE',
    'EEDBBTLTTLTBBDEE',
    'EEDLLLTLLTLLLDEE',
    'EEE.LLLWWLLL.EEE',
    '.EE..LLWWLL..EE.',
    '................',
  ],
  left: { 6: 'EEDKKOOOOKKOODEE', 7: 'EEDKKOOOOKKOODEE' },
  right: { 6: 'EEDOOKKOOOOKKDEE', 7: 'EEDOOKKOOOOKKDEE' },
  shut: { 6: 'EEDOOOOOOOOOODEE', 7: 'EEDKKKOOOOKKKDEE' },
  glad: {
    0: 'EE............EE', 1: 'EDE...HHHH...EDE', 2: '.EDEHHHHHHHHEDE.', 3: '..EDHHHHHHHHDE..', 4: '...DOOOOOOOOD...', 5: '...OOOOOOOOOO...',
    6: '...OKOOOOOOKO...', 7: '...KOKOOOOKOK...', 8: '...OOOLNNLOOO...', 9: '...BBTLTTLTBB...', 10: '...LLLTPPTLLL...', 11: '....LLLWWLLL....',
    12: '.....LLWWLL.....',
  },
  // The nose twitches, then the tip of an ear.
  work: [
    {},
    { 8: 'EEDOOONNNNOOODEE', 9: 'EEDBBLTTTTLBBDEE', 10: 'EEDLLTLLLLTLLDEE' },
    {},
    { 10: 'EEDLLLTLLTLLLEE.', 11: 'EEE.LLLWWLLL....', 12: '.EE..LLWWLL.....' },
  ],
}

/** Patrick, the hare: a cabbage goes while Claude works, and then there is another. */
export const patrick: Pet = {
  colors: {
    H: '#B8875A', D: '#8A5F3A', B: '#3A302B', I: '#E0B9A0', F: '#F0E3D0', E: '#E8B33C', K: '#151210', N: '#6B4030', P: '#E8798A',
    G: '#7CB342', Y: '#C5E17A', V: '#4E8B2C',
  },
  face: [
    '...BB......BB...',
    '..HBBH....HBBH..',
    '..HIIH....HIIH..',
    '..HIIH....HIIH..',
    '..HIIH....HIIH..',
    '...HHHHHHHHHH...',
    '..HHHHDHHDHHHH..',
    '..HKEHHHHHHEKH..',
    '..HKEHHHHHHEKH..',
    '..FFFFFNNFFFFF..',
    '..FFFFFKKFFFFF..',
    '..HFFKKFFKKFFH..',
    '...FFFFFFFFFF...',
    '....FFFFFFFF....',
  ],
  left: { 7: '..HKEHHHHHHKEH..', 8: '..HKEHHHHHHKEH..' },
  right: { 7: '..HEKHHHHHHEKH..', 8: '..HEKHHHHHHEKH..' },
  shut: { 7: '..HHHHHHHHHHHH..', 8: '..KKKHHHHHHKKK..' },
  glad: { 7: '..HKHHHHHHHHKH..', 8: '..KHKHHHHHHKHK..', 12: '...FFFFPPFFFF...' },
  work: [
    { 10: '..FFFFGGGGFFFF..', 11: '..HFFGYGGYGFFH..', 12: '...FGYGVVGYGF...', 13: '....GGYVVYGG....' },
    { 10: '..FFFFGGGGFFFF..', 11: '..HFFGYGGYGFFH..', 12: '...FGYGVVGYGF...', 13: '....GGYVVYGG....' },
    { 11: '..HFFGFKKFGFFH..', 12: '...FGYGVVGYGF...', 13: '....GGYVVYGG....' },
    { 11: '..HFFGKKKKGFFH..', 12: '...FGYGVVGYGF...', 13: '....GGYVVYGG....' },
    { 11: '..HFFFKKKKFFFH..', 12: '...FFYFVVFYFF...', 13: '....GGYVVYGG....' },
    { 13: '....FGFVVFGF....' },
    { 11: '..HFFFKKKKFFFH..' },
    {},
  ],
}

/** Claude, close: its hands type while it works. */
export const claude: Pet = {
  colors: { C: '#D97757', D: '#B65C40', K: '#1F1A17' },
  face: [
    '................',
    '..CCCCCCCCCCCC..',
    '.CCCCCCCCCCCCCC.',
    '.CCCCCCCCCCCCCC.',
    '.CCCKKCCCCKKCCC.',
    '.CCCKKCCCCKKCCC.',
    '.CCCKKCCCCKKCCC.',
    '.CCCKKCCCCKKCCC.',
    '.CCCCCCCCCCCCCC.',
    '.CCCCCCCCCCCCCC.',
    '.CCCCCCCCCCCCCC.',
    '.CCCCCCCCCCCCCC.',
    '.CCDDDCCCCDDDCC.',
    '.CCDDDCCCCDDDCC.',
  ],
  left: { 4: '.CCKKCCCCKKCCCC.', 5: '.CCKKCCCCKKCCCC.', 6: '.CCKKCCCCKKCCCC.', 7: '.CCKKCCCCKKCCCC.' },
  right: { 4: '.CCCCKKCCCCKKCC.', 5: '.CCCCKKCCCCKKCC.', 6: '.CCCCKKCCCCKKCC.', 7: '.CCCCKKCCCCKKCC.' },
  shut: { 4: '.CCCCCCCCCCCCCC.', 5: '.CCCCCCCCCCCCCC.', 6: '.CCCCCCCCCCCCCC.', 7: '.CCKKKKCCKKKKCC.' },
  glad: { 4: '.CCCCCCCCCCCCCC.', 5: '.CCCKKCCCCKKCCC.', 6: '.CCKCCKCCKCCKCC.', 7: '.CCKCCKCCKCCKCC.' },
  work: [
    { 11: '.CCDDDCCCCCCCCC.', 13: '.CCCCCCCCCDDDCC.' },
    { 11: '.CCCCCCCCCDDDCC.', 13: '.CCDDDCCCCCCCCC.' },
  ],
}

/** Claude: eyes, four legs, and arms that type while it works. */
export const claudeWhole: Pet = {
  colors: { C: '#D97757', K: '#1F1A17' },
  face: [
    '................',
    '................',
    '................',
    '................',
    '..CCCCCCCCCCCC..',
    '..CCCCCCCCCCCC..',
    '..CCKCCCCCCKCC..',
    '..CCKCCCCCCKCC..',
    'CCCCCCCCCCCCCCCC',
    'CCCCCCCCCCCCCCCC',
    '..CCCCCCCCCCCC..',
    '..CCCCCCCCCCCC..',
    '...C.C....C.C...',
    '...C.C....C.C...',
  ],
  left: { 6: '..CKCCCCCCKCCC..', 7: '..CKCCCCCCKCCC..' },
  right: { 6: '..CCCKCCCCCCKC..', 7: '..CCCKCCCCCCKC..' },
  shut: { 6: '..CCCCCCCCCCCC..', 7: '..CKKCCCCCCKKC..' },
  // Both arms up.
  glad: { 4: 'C.CCCCCCCCCCCC.C', 5: 'CCCCCCCCCCCCCCCC', 6: '..CCKCCCCCCKCC..', 7: '..CKCKCCCCKCKC..', 8: '..CCCCCCCCCCCC..', 9: '..CCCCCCCCCCCC..' },
  work: [
    { 8: 'CCCCCCCCCCCCCC..', 10: '..CCCCCCCCCCCCCC', 13: '...C......C.....' },
    { 8: '..CCCCCCCCCCCCCC', 10: 'CCCCCCCCCCCCCC..', 13: '.....C......C...' },
  ],
}
