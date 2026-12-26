import type { Pet } from './pet'

export const red: Pet = {
  colors: {
    O: '#DB8F49', S: '#B96F33', D: '#7A5548', B: '#F6E7D0', E: '#DB8F49', F: '#F6E7D0', K: '#151210', P: '#E8798A',
  },
  face: [
    '................',
    '..SS.........SS.',
    '..SDS.......SDS.',
    '..SDDS.....SDDS.',
    '..SOOOOOOOOOOOS.',
    '..SOBBOOOOOBBOS.',
    '..OEKKEOOOEKKEO.',
    '..OEKKEOOOEKKEO.',
    '..FEKKEFFFEKKEF.',
    '..FFFFFKKKFFFFF.',
    '..FFFFFFKFFFFFF.',
    '..SFFFFKFKFFFFS.',
    '...SFFFFFFFFFS..',
    '.....SSSSSSS....',
  ],
  left: { 6: '..OKKEEOOOKKEEO.', 7: '..OKKEEOOOKKEEO.', 8: '..FKKEEFFFKKEEF.' },
  right: { 6: '..OEEKKOOOEEKKO.', 7: '..OEEKKOOOEEKKO.', 8: '..FEEKKFFFEEKKF.' },
  shut: { 6: '..OEEEEOOOEEEEO.', 7: '..OEEEEOOOEEEEO.', 8: '..FEKKKFFFKKKEF.' },
  glad: { 6: '..OEEEEOOOEEEEO.', 8: '..FKEEKFFFKEEKF.', 11: '..SFFFFKPKFFFFS.', 12: '...SFFFFPFFFFS..' },
  work: [
    {},
    { 1: '.SSS.........SS.' },
    {},
    { 11: '..SFFFFKPKFFFFS.', 12: '...SFFFFPFFFFS..' },
  ],
}

export const black: Pet = {
  ...red,
  // The coat is lighter than a real one, to be seen on a dark terminal.
  colors: {
    O: '#45403F', S: '#625B5A', D: '#A8938A', B: '#C98A52', E: '#C98A52', F: '#F6E7D0', K: '#151210', P: '#E8798A',
  },
}

export const dalmatian: Pet = {
  colors: {
    W: '#EDE9E3', G: '#BDB6AE', D: '#4A4442', K: '#151210', P: '#E8798A',
  },
  face: [
    '................',
    '....WWWWWWWWW...',
    '..DDWWWWWWDDWDD.',
    '.DDWWWWWWWDDWWDD',
    '.DDWWWWWWWWWWWDD',
    '.DDWWWWWWWWWWWDD',
    '.DDWKKWWWWWKKWDD',
    '.DDWKKWWWWWKKWDD',
    '.DDWKKWWWWWKKWDD',
    '.DDWWWWKKKWWWWDD',
    '..DWWWWWKWWWWWD.',
    '...WDWWKWKWWDW..',
    '...GWWWWWWWWWG..',
    '.....GGGGGGG....',
  ],
  left: { 6: '.DDKKWWWWWKKWWDD', 7: '.DDKKWWWWWKKWWDD', 8: '.DDKKWWWWWKKWWDD' },
  right: { 6: '.DDWWKKWWWWWKKDD', 7: '.DDWWKKWWWWWKKDD', 8: '.DDWWKKWWWWWKKDD' },
  shut: { 6: '.DDWWWWWWWWWWWDD', 7: '.DDWWWWWWWWWWWDD', 8: '.DDWKKKWWWKKKWDD' },
  glad: { 6: '.DDWWWWWWWWWWWDD', 8: '.DDKWWKWWWKWWKDD', 11: '...WDWWKPKWWDW..', 12: '...GWWWWPWWWWG..' },
  work: [
    {},
    {},
    { 11: '...WDWWKPKWWDW..', 12: '...GWWWWPWWWWG..' },
    { 11: '...WDWWKPKWWDW..', 12: '...GWWWWPWWWWG..' },
  ],
}
