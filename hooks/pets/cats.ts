import type { Pet } from './pet'

/** The first three of the Cat Fanciers' Association's list for 2026: Maine Coon, Ragdoll, Persian. */
export const maineCoon: Pet = {
  colors: {
    L: '#B4B0AC', D: '#77706D', F: '#F6F2EC', I: '#E9BDB2', E: '#9CC45E', K: '#2B2324', N: '#E58F92', T: '#A07C78', H: '#F3CFC6',
    P: '#EE8896',
  },
  face: [
    '..D..........D..',
    '..LL........LL..',
    '.LIL........LIL.',
    '.LIIL......LIIL.',
    '.LIILLDLLDLLIIL.',
    '.LLLLLDLLDLLLLL.',
    'DLLLELLLLLLELLLD',
    '.LLEKELLLLEKELL.',
    'DLLEKELFFLEKELLD',
    '.LFFFFFNNFFFFFL.',
    '.FFHFTFTTFTFHFF.',
    '..FFFFTFFTFFFF..',
    '...FFFFFFFFFF...',
    '.....FFFFFF.....',
  ],
  left: { 7: '.LLKEELLLLKEELL.', 8: 'DLLKEELFFLKEELLD' },
  right: { 7: '.LLEEKLLLLEEKLL.', 8: 'DLLEEKLFFLEEKLLD' },
  shut: { 6: 'DLLLLLLLLLLLLLLD', 7: '.LLKLKLLLLKLKLL.', 8: 'DLLLKLLFFLLKLLLD' },
  glad: { 6: 'DLLLLLLLLLLLLLLD', 7: '.LLLKLLLLLLKLLL.', 8: 'DLLKLKLFFLKLKLLD', 11: '..FFFFTPPTFFFF..' },
  work: [{}, {}, { 11: '..FFFFTPPTFFFF..' }],
}

export const ragdoll: Pet = {
  colors: {
    C: '#F5EEE4', M: '#A58A79', A: '#7A6054', I: '#E9BDB2', B: '#62AEF2', K: '#2B2324', N: '#E58F92', T: '#A07C78', H: '#F3CFC6',
    P: '#EE8896',
  },
  face: [
    '..A..........A..',
    '..AA........AA..',
    '.AIA........AIA.',
    '.AIIA......AIIA.',
    '.AIIMMCCCCMMIIA.',
    '.AMMMMCCCCMMMMA.',
    'CMMMBMMCCMMBMMMC',
    '.MMBKBMCCMBKBMM.',
    'CCMBKBMCCMBKBMCC',
    '.CCMMCCNNCCMMCC.',
    '.CCHCTCTTCTCHCC.',
    '..CCCCTCCTCCCC..',
    '...CCCCCCCCCC...',
    '.....CCCCCC.....',
  ],
  left: { 7: '.MMKBBMCCMKBBMM.', 8: 'CCMKBBMCCMKBBMCC' },
  right: { 7: '.MMBBKMCCMBBKMM.', 8: 'CCMBBKMCCMBBKMCC' },
  shut: { 6: 'CMMMMMMCCMMMMMMC', 7: '.MMKMKMCCMKMKMM.', 8: 'CCMMKMMCCMMKMMCC' },
  glad: { 6: 'CMMMMMMCCMMMMMMC', 7: '.MMMKMMCCMMKMMM.', 8: 'CCMKMKMCCMKMKMCC', 11: '..CCCCTPPTCCCC..' },
  work: [{}, {}, { 11: '..CCCCTPPTCCCC..' }],
}

export const persian: Pet = {
  colors: {
    O: '#EDB276', L: '#FDEFDB', D: '#D9965A', I: '#F4C2B4', E: '#35A28F', K: '#2B2324', N: '#E58F92', T: '#B0806A', H: '#F8CBBB',
    P: '#EE8896',
  },
  face: [
    '..O..........O..',
    '..OO........OO..',
    '.OIO........OIO.',
    '.OIIO.OOOO.OIIO.',
    '.OIOOODOODOOOIO.',
    '.OOOOODOODOOOOO.',
    '.OOOEOOOOOOEOOO.',
    '.OOEKEOLLOEKEOO.',
    '.OLEKELNNLEKELO.',
    '.LLLLTLTTLTLLLL.',
    '.LLHLLTLLTLLHLL.',
    '..LLLLLLLLLLLL..',
    '...LLLLLLLLLL...',
    '.....LLLLLL.....',
  ],
  left: { 7: '.OOKEEOLLOKEEOO.', 8: '.OLKEELNNLKEELO.' },
  right: { 7: '.OOEEKOLLOEEKOO.', 8: '.OLEEKLNNLEEKLO.' },
  shut: { 6: '.OOOOOOOOOOOOOO.', 7: '.OOKOKOLLOKOKOO.', 8: '.OLLKLLNNLLKLLO.' },
  glad: { 6: '.OOOOOOOOOOOOOO.', 7: '.OOOKOOLLOOKOOO.', 8: '.OLKLKLNNLKLKLO.', 10: '.LLHLLTPPTLLHLL.' },
  work: [{}, {}, { 10: '.LLHLLTPPTLLHLL.' }],
}

export const blackCat: Pet = {
  ...persian,
  colors: {
    O: '#3A3A44', L: '#4B4B57', D: '#5A5A67', I: '#B06C70', E: '#F0BC46', K: '#141217', N: '#C08084', T: '#8E6A72', H: '#7D545B',
    P: '#E8798A',
  },
}

export const smokeCat: Pet = {
  ...maineCoon,
  colors: {
    L: '#6C6C74', D: '#4B4B52', F: '#A9A9B1', I: '#D79295', E: '#C9D3DA', K: '#17161A', N: '#D7878B', T: '#5A5057', H: '#C79A9F',
    P: '#E8798A',
  },
}

export const lilacCat: Pet = {
  ...persian,
  colors: {
    O: '#B7A2AC', L: '#F6E7E8', D: '#8D7883', I: '#F0A9B4', E: '#8C6FB0', K: '#221A1F', N: '#E58F9C', T: '#A07884', H: '#F5C0C8',
    P: '#EE8896',
  },
}
