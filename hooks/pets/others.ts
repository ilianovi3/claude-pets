import type { Pet } from './pet'

export const rabbit: Pet = {
  colors: { G: '#B9B2AC', F: '#F3EFEA', I: '#E8A9A6', N: '#D9777A', K: '#151210', W: '#FFFFFF', P: '#E8798A', T: '#FFFFFF' },
  face: [
    '...GG......GG...',
    '..GIIG....GIIG..',
    '..GIIG....GIIG..',
    '..GIIG....GIIG..',
    '...GGGGGGGGGG...',
    '..GGGGGGGGGGGG..',
    '.GGGGGGGGGGGGGG.',
    '.GGKKGGGGGGKKGG.',
    '.GGKKGGFFGGKKGG.',
    '.GFFFFFNNFFFFFG.',
    '.FFFFFFKKFFFFFF.',
    '.GFFFKKFFKKFFFG.',
    '..GFFFFTTFFFFG..',
    '....FFFFFFFF....',
  ],
  left: { 7: '.GGWKGGGGGGWKGG.' },
  right: { 7: '.GGKWGGGGGGKWGG.' },
  shut: { 7: '.GGGGGGGGGGGGGG.', 8: '.GKKKGGFFGGKKKG.' },
  glad: { 7: '.GGKGGGGGGGGKGG.', 8: '.GKGKGGFFGGKGKG.', 11: '.GFFFKKPPKKFFFG.' },
  // The nose twitches.
  work: [{}, { 8: '.GGKKGGNNGGKKGG.', 9: '.GFFFFFKKFFFFFG.', 10: '.FFFFFFFFFFFFFF.' }],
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

/** Claude: eyes, arms, four legs and a spark over the head while it thinks. */
export const claude: Pet = {
  colors: { C: '#D97757', K: '#1F1A17', S: '#F0B49C' },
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
    { 1: '.......SS.......', 2: '.......SS.......', 13: '...C......C.....' },
    { 0: '......S..S......', 1: '.......SS.......', 2: '.......SS.......', 3: '......S..S......', 13: '.....C......C...' },
  ],
}
