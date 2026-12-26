import type { Pet } from './pet'

/** The elephant, close: it draws the pool up its trunk and lets it out as a fountain. */
export const elephant: Pet = {
  colors: {
    G: '#9DAFC0', D: '#7B8DA0', L: '#B7C6D3', I: '#EBBBC0', H: '#EDA6AC', W: '#FBF5E6', K: '#1C1A1E', B: '#4FB4F2',
  },
  face: [
    '.....GGGGGGG....',
    '...GGGGGGGGGGG..',
    '.GGGGGGGGGGGGGGG',
    '.GIGGGGGGGGGGGIG',
    '.GIGGGGGGGGGGGIG',
    '.GIGGGGGGGGGGGIG',
    '.GIGKKGGGGGKKGIG',
    '.GIGKKGGGGGKKGIG',
    '.GIGKKGLLLGKKGIG',
    '..GHHHGDDDGHHHG.',
    '...GGGWLLLWGGG..',
    '....GGWDDDWGG...',
    '......GLLLG.....',
    '.......DDD......',
  ],
  left: { 6: '.GIKKGGGGGKKGGIG', 7: '.GIKKGGGGGKKGGIG', 8: '.GIKKGGLLLKKGGIG' },
  right: { 6: '.GIGGKKGGGGGKKIG', 7: '.GIGGKKGGGGGKKIG', 8: '.GIGGKKLLLGGKKIG' },
  shut: { 6: '.GIGGGGGGGGGGGIG', 7: '.GIGGGGGGGGGGGIG', 8: '.GIGKKKLLLKKKGIG' },
  glad: { 6: '.GIGGGGGGGGGGGIG', 8: '.GIKGGKLLLKGGKIG', 9: '..GHHHGLLLGHHDD.', 10: '...GGGWDLDLDLDL.', 11: '....GGWGGGWGG...', 12: '......GGGGG.....', 13: '................' },
  work: [
    { 13: '.....BBBBBBB....' },
    { 12: '......GLBLG.....', 13: '.....BBBBBBB....' },
    { 11: '....GGWDBDWGG...', 13: '.....BBBBBBB....' },
    { 9: '..GHHHGDBDGHHHG.', 10: '...GGGWLBLWGGG..' },
    { 4: '.GIGGGGGGGGGGBIB', 5: '.GIGGGGGGGGGGGBG', 9: '..GHHHGLLLGHHDD.', 10: '...GGGWDLDLDLDL.', 11: '....GGWGGGWGG...', 12: '......GGGGG.....', 13: '................' },
    { 0: '.....GGGGGGG.B..', 1: '...GGGGGGGGGGB.B', 2: '.GGGGGGGGGGGBGBG', 4: '.GIGGGGGGGGGGBIB', 5: '.GIGGGGGGGGGGGBG', 9: '..GHHHGLLLGHHDD.', 10: '...GGGWDLDLDLDL.', 11: '....GGWGGGWGG...', 12: '......GGGGG.....', 13: '................' },
    { 0: '..B..GGGGGGG.B.B', 1: '.B.GGGGGGGGGGG.B', 2: '.GGGGGGGGGGGBGGB', 9: '..GHHHGLLLGHHDD.', 10: '...GGGWDLDLDLDL.', 11: '....GGWGGGWGG...', 12: '......GGGGG.....', 13: '................' },
    { 0: '.B...GGGGGGG...B', 11: 'B...GGWDDDWGG..B', 13: '..B....DDD...B..' },
  ],
}
