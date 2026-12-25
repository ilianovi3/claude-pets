import type { Pet } from './pet'

/** The first three of the Cat Fanciers' Association's list for 2026: Maine Coon, Ragdoll, Persian. */
export const maineCoon: Pet = {
  colors: {
    L: '#B4B0AC', D: '#77706D', F: '#F6F2EC', I: '#E9BDB2', E: '#9CC45E', K: '#2B2324', W: '#FFFFFF', N: '#E58F92', T: '#A07C78', H: '#F3CFC6',
    P: '#EE8896',
  },
  face: [
    '..D..........D..',
    '..LL........LL..',
    '.LIL........LIL.',
    '.LIIL......LIIL.',
    '.LIILLDLLDLLIIL.',
    '.LLLLLDLLDLLLLL.',
    'DLLKWKLLLLKWKLLD',
    '.LLKKKLLLLKKKLL.',
    'DLLKEKLFFLKEKLLD',
    '.LFFFFFNNFFFFFL.',
    '.FFHFTFTTFTFHFF.',
    '..FFFFTFFTFFFF..',
    '...FFFFFFFFFF...',
    '.....FFFFFF.....',
  ],
  left: { 6: 'DLLWKKLLLLWKKLLD', 8: 'DLLEKKLFFLEKKLLD' },
  right: { 6: 'DLLKKWLLLLKKWLLD', 8: 'DLLKKELFFLKKELLD' },
  shut: { 6: 'DLLLLLLLLLLLLLLD', 7: '.LLKLKLLLLKLKLL.', 8: 'DLLLKLLFFLLKLLLD' },
  glad: { 6: 'DLLLLLLLLLLLLLLD', 7: '.LLLKLLLLLLKLLL.', 8: 'DLLKLKLFFLKLKLLD', 11: '..FFFFTPPTFFFF..' },
  work: [{}, {}, { 11: '..FFFFTPPTFFFF..' }],
}

export const ragdoll: Pet = {
  colors: {
    C: '#F5EEE4', M: '#A58A79', A: '#7A6054', I: '#E9BDB2', B: '#62AEF2', K: '#2B2324', W: '#FFFFFF', N: '#E58F92', T: '#A07C78', H: '#F3CFC6',
    P: '#EE8896',
  },
  face: [
    '..A..........A..',
    '..AA........AA..',
    '.AIA........AIA.',
    '.AIIA......AIIA.',
    '.AIIMMCCCCMMIIA.',
    '.AMMMMCCCCMMMMA.',
    'CMMKWKMCCMKWKMMC',
    '.MMKKKMCCMKKKMM.',
    'CCMKBKMCCMKBKMCC',
    '.CCMMCCNNCCMMCC.',
    '.CCHCTCTTCTCHCC.',
    '..CCCCTCCTCCCC..',
    '...CCCCCCCCCC...',
    '.....CCCCCC.....',
  ],
  left: { 6: 'CMMWKKMCCMWKKMMC', 8: 'CCMBKKMCCMBKKMCC' },
  right: { 6: 'CMMKKWMCCMKKWMMC', 8: 'CCMKKBMCCMKKBMCC' },
  shut: { 6: 'CMMMMMMCCMMMMMMC', 7: '.MMKMKMCCMKMKMM.', 8: 'CCMMKMMCCMMKMMCC' },
  glad: { 6: 'CMMMMMMCCMMMMMMC', 7: '.MMMKMMCCMMKMMM.', 8: 'CCMKMKMCCMKMKMCC', 11: '..CCCCTPPTCCCC..' },
  work: [{}, {}, { 11: '..CCCCTPPTCCCC..' }],
}

export const persian: Pet = {
  colors: {
    O: '#EDBB82', L: '#FCEBD3', D: '#DDA063', I: '#F2C3B4', E: '#E88F2E', K: '#2B2324', W: '#FFFFFF', N: '#E07F80', T: '#A97B62', H: '#F7C8B4',
    P: '#EE8896',
  },
  face: [
    '................',
    '................',
    '..O..........O..',
    '.OIO.OOOOOO.OIO.',
    '.OOOOOODDOOOOOO.',
    'OOOOOOODDOOOOOOO',
    'OOOKWKOOOOKWKOOO',
    'OOOKKKOOOOKKKOOO',
    'OOLKEKLNNLKEKLOO',
    'OLLLLTLTTLTLLLLO',
    'OLLHLLTLLTLLHLLO',
    'OLLLLLLLLLLLLLLO',
    '.OLLLLLLLLLLLLO.',
    '..OOLLOOOOLLOO..',
  ],
  left: { 6: 'OOOWKKOOOOWKKOOO', 8: 'OOLEKKLNNLEKKLOO' },
  right: { 6: 'OOOKKWOOOOKKWOOO', 8: 'OOLKKELNNLKKELOO' },
  shut: { 6: 'OOOOOOOOOOOOOOOO', 7: 'OOOKOKOOOOKOKOOO', 8: 'OOLLKLLNNLLKLLOO' },
  glad: { 6: 'OOOOOOOOOOOOOOOO', 7: 'OOOOKOOOOOOKOOOO', 8: 'OOLKLKLNNLKLKLOO', 10: 'OLLHLLTPPTLLHLLO' },
  work: [{}, {}, { 10: 'OLLHLLTPPTLLHLLO' }],
}
