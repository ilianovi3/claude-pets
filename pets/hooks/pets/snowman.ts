import type { Pet } from './pet'

/** The snowman, close: the snow piles up on its hat and flies off. */
export const snowman: Pet = {
  colors: {
    S: '#EAF3FA', B: '#BFD3E4', H: '#4B566B', R: '#D9474F', D: '#A93540', O: '#F08A2C', C: '#C96A1B', P: '#F4BEC4', K: '#1C1A1E', F: '#A9D5F2', T: '#9A6B47',
  },
  face: [
    '....HHHHHHHHH...',
    '....HHHHHHHHH...',
    '....RRRRRRRRR...',
    '.HHHHHHHHHHHHHHH',
    '...SSSSSSSSSSS..',
    '..SSSSSSSSSSSSS.',
    '..SSKKSSSSSKKSS.',
    '..SSKKSSSSSKKSS.',
    '..SSKKSSSSSKKSS.',
    '..SPPPSOOCSPPPS.',
    '..SSSSSKKKSSSSS.',
    '...SSSSSSSSSSS..',
    '..RRRRRRRRRRRRR.',
    '...BSSSSSRRSSB..',
  ],
  left: { 6: '..SKKSSSSSKKSSS.', 7: '..SKKSSSSSKKSSS.', 8: '..SKKSSSSSKKSSS.' },
  right: { 6: '..SSSKKSSSSSKKS.', 7: '..SSSKKSSSSSKKS.', 8: '..SSSKKSSSSSKKS.' },
  shut: { 6: '..SSSSSSSSSSSSS.', 7: '..SSSSSSSSSSSSS.', 8: '..SSKKKSSSKKKSS.' },
  glad: { 6: '..SSSSSSSSSSSSS.', 8: '..SKSSKSSSKSSKS.', 11: '...SSSSSKSSSSS..' },
  work: [
    { 0: '..FFHHHHHHHHH...', 1: '....HHHHHHHHHF..', 2: 'F...RRRRRRRRR...', 5: '..SSSSSSSSSSSSSF', 9: '.FSPPPSOOCSPPPS.', 12: '.FRRRRRRRRRRRRR.', 13: '...BSSSSSRRSSBF.' },
    { 2: '..FFRRRRRRRRR...', 4: 'F..SSSSSSSSSSS..', 11: '.F.SSSSSSSSSSS..' },
    { 0: '.F..HHHHHHHHH...', 1: '....HHHHHHHHH.F.', 4: '..FSSSSSSSSSSS..', 9: '..SPPPSOOCSPPPSF', 13: '.F.BSSSSSRRSSB..' },
    { 0: '....SSSHHHHHH.F.', 2: '.F..RRRRRRRRR...', 11: '...SSSSSSSSSSS.F' },
    { 0: '....SSSHHHHHH...', 1: '.F..HHHHHHHHH...', 2: '....RRRRRRRRR.F.', 4: '.F.SSSSSSSSSSS..', 10: 'F.SSSSSKKKSSSSS.', 13: '...BSSSSSRRSSB.F' },
    { 0: '....SSSSSSSSS...', 4: '...SSSSSSSSSSSF.', 12: 'F.RRRRRRRRRRRRR.' },
    { 0: '....SSSSSSSSS...', 1: '....HHHHHHHHH..F', 5: '.FSSSSSSSSSSSSS.' },
    { 0: '..FFHHHHHHHHH.F.', 1: '.F..HHHHHHHHHF..', 2: '....RRRRRRRRR..F', 4: 'F..SSSSSSSSSSS..', 5: '..SSSSSSSSSSSSSF' },
  ],
}
