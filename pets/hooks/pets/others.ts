import type { Pet } from './pet'

/** A ginger lop: the ears hang to the chin, and fly up when it is glad. */
export const rabbit: Pet = {
  colors: {
    O: '#DB954F', H: '#E8B06F', E: '#A8744C', D: '#7C5238', L: '#F2D2A3', W: '#FFFAF0', N: '#E58F92', T: '#9A6240', K: '#1E1512', B: '#EFA583', P: '#E8798A',
  },
  face: [
    '................',
    '....EHHHHHHHE...',
    '..EEHHHHHHHHHEE.',
    '.EEDOOOOOOOOODEE',
    '.EDOOOOOOOOOOODE',
    '.EDOKKOOOOOKKODE',
    '.EDOKKOOOOOKKODE',
    '.EDOKKOLLLOKKODE',
    '.EDBBBLLNLLBBBDE',
    '.EDLLLLTWTLLLLDE',
    '.EDLLLLLWLLLLLDE',
    '.EE.LLLLLLLLL.EE',
    '..E..LLLLLLL..E.',
    '................',
  ],
  left: { 5: '.EDKKOOOOOKKOODE', 6: '.EDKKOOOOOKKOODE', 7: '.EDKKOOLLLKKOODE' },
  right: { 5: '.EDOOKKOOOOOKKDE', 6: '.EDOOKKOOOOOKKDE', 7: '.EDOOKKLLLOOKKDE' },
  shut: { 5: '.EDOOOOOOOOOOODE', 6: '.EDOOOOOOOOOOODE', 7: '.EDOKKKLLLKKKODE' },
  glad: { 0: '.EE...........EE', 1: '.EDEHHHHHHHHHEDE', 2: '...EHHHHHHHHHE..', 3: '...OOOOOOOOOOO..', 4: '...OOOOOOOOOOO..', 5: '...OOOOOOOOOOO..', 6: '...OKKOOOOOKKO..', 7: '...KOOKLLLKOOK..', 8: '...BBBLLNLLBBB..', 9: '...LLLLTPTLLLL..', 10: '...LLLLLPLLLLL..', 11: '....LLLLLLLLL...', 12: '.....LLLLLLL....' },
  work: [
    {},
    { 8: '.EDBBBLNNNLBBBDE', 9: '.EDLLLTLWLTLLLDE' },
    {},
    { 12: 'EE...LLLLLLL..E.' },
  ],
}

/** Patrick, the hare: a cabbage goes while Claude works, and then there is another. */
export const patrick: Pet = {
  colors: {
    H: '#B8875A', D: '#8A5F3A', B: '#3A302B', I: '#E0B9A0', F: '#F0E3D0', E: '#E8B33C', K: '#151210', N: '#6B4030', P: '#E8798A', G: '#7CB342', Y: '#C5E17A', V: '#4E8B2C',
  },
  face: [
    '...BB.......BB..',
    '...HI.......IH..',
    '...HI.......IH..',
    '...HII.....IIH..',
    '..HHHHHHHHHHHHH.',
    '..HHHHDHHHDHHHH.',
    '..HEKKHHHHHKKEH.',
    '..HEKKHHHHHKKEH.',
    '..FEKKFFFFFKKEF.',
    '..FFFFFFNFFFFFF.',
    '..FFFFFKFKFFFFF.',
    '..HFFFFFFFFFFFH.',
    '...HFFFFFFFFFH..',
    '.....HHHHHHH....',
  ],
  left: { 6: '..HKKHHHHHKKEEH.', 7: '..HKKHHHHHKKEEH.', 8: '..FKKFFFFFKKEEF.' },
  right: { 6: '..HEEKKHHHHHKKH.', 7: '..HEEKKHHHHHKKH.', 8: '..FEEKKFFFFFKKF.' },
  shut: { 6: '..HEEHHHHHHHEEH.', 7: '..HEEHHHHHHHEEH.', 8: '..FEKKKFFFKKKEF.' },
  glad: { 6: '..HEEHHHHHHHEEH.', 8: '..FKEEKFFFKEEKF.', 10: '..FFFFFKPKFFFFF.', 11: '..HFFFFFPFFFFFH.' },
  work: [
    { 10: '..FFFFGYGYGFFFF.', 11: '..HFFGYGVGYGFFH.', 12: '...HGGVYVYVGGH..', 13: '....GGGVVVGGG...' },
    { 9: '..FFFFFKNKFFFFF.', 10: '..FFFFGYGYGFFFF.', 11: '..HFFGYGVGYGFFH.', 12: '...HGGVYVYVGGH..', 13: '....GGGVVVGGG...' },
    { 11: '..HFFGYGVGYGFFH.', 12: '...HGGVYVYVGGH..', 13: '....GGGVVVGGG...' },
    { 10: '..FFFFFKKKFFFFF.', 11: '..HFFGYGVGYGFFH.', 12: '...HGGVYVYVGGH..', 13: '....GGGVVVGGG...' },
    { 12: '...HGGVYVYVGGH..', 13: '....GGGVVVGGG...' },
    { 10: '..FFFFFKKKFFFFF.', 13: '....GGGVVVGGG...' },
    { 10: '..FFFFFFKFFFFFF.' },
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
