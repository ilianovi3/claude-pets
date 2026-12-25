import type { Pet } from './pet'

/** While Claude works it drinks through its trunk, and then there is a fountain. */
export const elephant: Pet = {
  colors: {
    G: '#9DAFC0', D: '#7B8DA0', L: '#B7C6D3', I: '#EBBBC0', H: '#EDA6AC', W: '#FBF5E6', K: '#1C1A1E', B: '#4FB4F2',
  },
  face: [
    '......D..D......',
    '.....GGGGGG.....',
    '.GGGGGGGGGGGGGG.',
    'GGIIGGGGGGGGIIGG',
    'GIIIGGGGGGGGIIIG',
    'GIIGGGGGGGGGGIIG',
    'GIIGKKGGGGKKGIIG',
    'GIIGKKGGGGKKGIIG',
    'GGIHHGLLLLGHHIGG',
    '.GGIGGLLLLGGIGG.',
    '..GG.WDDDDW.GG..',
    '.....WLLLLW.....',
    '......DDDD......',
    '.......LL.......',
  ],
  left: { 6: 'GIIKKGGGGKKGGIIG', 7: 'GIIKKGGGGKKGGIIG' },
  right: { 6: 'GIIGGKKGGGGKKIIG', 7: 'GIIGGKKGGGGKKIIG' },
  shut: { 6: 'GIIGGGGGGGGGGIIG', 7: 'GIIKKKGGGGKKKIIG' },
  // The trunk goes up.
  glad: {
    6: 'GIIGKGGGGGGKGIIG', 7: 'GIIKGKGGGGKGKIIG', 8: 'GGIHHGLLLLGHDDGG', 9: '.GGIGGLLLLGGLLG.', 10: '..GG.WDDDDW.DD..', 11: '.....WLLLLLLLL..',
    12: '.......DDDDDD...', 13: '................',
  },
  work: [
    { 13: '...BBBBLLBBBB...' },
    { 12: '......DBBD......', 13: '....BBBLLBBB....' },
    { 11: '.....WLBBLW.....', 12: '......DBBD......', 13: '.....BBLLBB.....' },
    { 9: '.GGIGGLBBLGGIGG.', 10: '..GG.WDBBDW.GG..', 11: '.....WLBBLW.....' },
    {
      3: 'GGIIGGGGGGGGIBGG', 4: 'GIIIGGGGGGGGBBIG', 5: 'GIIGGGGGGGGGGBBG', 8: 'GGIHHGLLLLGHDDGG', 9: '.GGIGGLLLLGGLLG.', 10: '..GG.WDDDDW.DD..',
      11: '.....WLLLLLLLL..', 12: '.......DDDDDD...', 13: '................',
    },
    {
      0: '......D..D.B..B.', 1: '.....GGGGGG.BB..', 2: '.GGGGGGGGGGGBBG.', 3: 'GGIIGGGGGGGGBBGG', 4: 'GIIIGGGGGGGGBBIG', 5: 'GIIGGGGGGGGGGBBG',
      8: 'GGIHHGLLLLGHDDGG', 9: '.GGIGGLLLLGGLLG.', 10: '..GG.WDDDDW.DD..', 11: '.....WLLLLLLLL..', 12: '.......DDDDDD...', 13: '................',
    },
    {
      0: '...B..BB.BB.B..B', 1: '.B...GGGGGGB..B.', 2: '.GGGGGGGGGGGBGB.', 3: 'GGIIGGGGGGGGBBGG', 4: 'GIIIGGGGGGGGIBIG', 8: 'GGIHHGLLLLGHDDGG',
      9: '.GGIGGLLLLGGLLG.', 10: '..GG.WDDDDW.DD..', 11: '.....WLLLLLLLL..', 12: '.......DDDDDD...', 13: '................',
    },
    { 0: '.B....D..D....B.', 1: '...B.GGGGGG.B...', 9: 'BGGIGGLLLLGGIGG.', 11: '..B..WLLLLW...B.' },
  ],
}
