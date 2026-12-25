import type { Pet } from './pet'

/** While Claude works it snows: a drift grows on the hat, and then it is shaken off. */
export const snowman: Pet = {
  colors: {
    S: '#EAF3FA', B: '#BFD3E4', H: '#4B566B', R: '#D9474F', D: '#A93540', O: '#F08A2C', C: '#C96A1B', P: '#F4BEC4', K: '#1C1A1E', F: '#A9D5F2',
  },
  face: [
    '................',
    '....HHHHHHHH....',
    '....HHHHHHHH....',
    '....RRRRRRRR....',
    '..HHHHHHHHHHHH..',
    '...SSSSSSSSSS...',
    '..SSKKSSSSKKSS..',
    '..SSKKSSSSKKSS..',
    '..SPPSSOOOCPPS..',
    '..SSKSSSSSSKSS..',
    '...SSKSKKSKSS...',
    '..RRRRRRRRRRRR..',
    '..SSSSSKKSRRSS..',
    '..BSSSSSSSDDSB..',
  ],
  left: { 6: '..SKKSSSSKKSSS..', 7: '..SKKSSSSKKSSS..' },
  right: { 6: '..SSSKKSSSSKKS..', 7: '..SSSKKSSSSKKS..' },
  shut: { 6: '..SSSSSSSSSSSS..', 7: '..SKKKSSSSKKKS..' },
  // The hat is raised.
  glad: { 0: '....HHHHHHHH....', 1: '....HHHHHHHH....', 2: '....RRRRRRRR....', 3: '..HHHHHHHHHHHH..', 4: '.....SSSSSS.....', 6: '..SSKSSSSSSKSS..', 7: '..SKSKSSSSKSKS..' },
  work: [
    { 0: '..F.........F...', 1: '....HHHHHHHH...F', 2: 'F...HHHHHHHH....', 5: '...SSSSSSSSSSF..', 9: '.FSSKSSSSSSKSS..', 12: '..SSSSSKKSRRSSF.' },
    { 2: '..F.HHHHHHHHF...', 3: '....RRRRRRRR...F', 4: 'F.HHHHHHHHHHHH..', 9: '..SSKSSSSSSKSSF.', 11: '.FRRRRRRRRRRRR..' },
    { 0: '..............F.', 1: '...FHHHHHHHH....', 5: '...SSSSSSSSSS..F', 11: '..RRRRRRRRRRRRF.', 13: '.FBSSSSSSSDDSB..' },
    { 0: '......SSSS......', 2: '....HHHHHHHH..F.', 3: '...FRRRRRRRR....', 8: 'F.SPPSSOOOCPPS..', 13: '..BSSSSSSSDDSBF.' },
    { 0: '......SSSS......', 1: '.F..HHHHHHHH....', 4: '..HHHHHHHHHHHHF.', 9: '..SSKSSSSSSKSS.F', 10: 'F..SSKSKKSKSS...' },
    { 0: '....SSSSSSSS....', 1: '....HHHHHHHH..F.', 3: '.F..RRRRRRRR....', 10: '..FSSKSKKSKSS...', 11: '..RRRRRRRRRRRR.F', 12: 'F.SSSSSKKSRRSS..' },
    { 0: '....SSSSSSSS....', 1: '....HHHHHHHH.F..', 3: '....RRRRRRRR..F.', 5: '.F.SSSSSSSSSS...', 8: '..SPPSSOOOCPPSF.', 13: '..BSSSSSSSDDSB.F' },
    { 0: '..F.HHHHHHHH.F..', 1: 'F...HHHHHHHH...F', 2: '...FRRRRRRRRF...', 3: '.FHHHHHHHHHHHHF.', 4: '.....SSSSSS.....', 8: 'F.SPPSSOOOCPPS..', 9: '..SSKSSSSSSKSS.F' },
  ],
}
