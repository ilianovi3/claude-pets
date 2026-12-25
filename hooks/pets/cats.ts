import type { Pet } from './pet'

/** The faces of the cats of `whole.ts`, close: the same colours, tall eyes, a blush and a mouth of three pixels. */
export const maineCoon: Pet = {
  colors: {
    A: '#5E5856', B: '#8F8986', C: '#BBB5B0', W: '#F6F1EB', I: '#EDA9A6', K: '#1D191A', H: '#F0A9A6', N: '#C77F80', P: '#E8798A',
  },
  face: [
    '..C...........C.',
    '..AA.........AA.',
    '..AIA.......AIA.',
    '..AIIA.....AIIA.',
    '..ABBBAABAABBBA.',
    '..ABCBBABABBCBA.',
    '..ABKKCCBCCKKBA.',
    '..ACKKCWWWCKKCA.',
    '.CACKKWWWWWKKCAC',
    '..AHHHWWNWWHHHA.',
    '.CACWWWNWNWWWCAC',
    '..AACWWWWWWWCAA.',
    '...AACWWWWWCAA..',
    '.....AAAAAAA....',
  ],
  left: { 6: '..AKKCCCBCKKBBA.', 7: '..AKKCCWWWKKCCA.', 8: '.CAKKWWWWWKKCCAC' },
  right: { 6: '..ABBKKCBCCCKKA.', 7: '..ACCKKWWWCCKKA.', 8: '.CACCKKWWWWWKKAC' },
  shut: { 6: '..ABBCCCBCCCBBA.', 7: '..ACCCCWWWCCCCA.', 8: '.CACKKKWWWKKKCAC' },
  glad: { 6: '..ABBCCCBCCCBBA.', 8: '.CAKCCKWWWKCCKAC', 10: '.CACWWWNPNWWWCAC', 11: '..AACWWWPWWWCAA.' },
  work: [
    {},
    { 0: '..............C.', 1: '.CAA.........AA.' },
    {},
    { 10: '.CACWWWNPNWWWCAC', 11: '..AACWWWPWWWCAA.' },
  ],
}

export const ragdoll: Pet = {
  colors: {
    A: '#6B5046', B: '#9C7B69', C: '#D8C6B4', W: '#FBF4EA', I: '#EDA9A6', K: '#2B62B4', H: '#F3B5AE', N: '#D08684', P: '#E8798A',
  },
  face: [
    '..A...........A.',
    '..AA.........AA.',
    '..AIA.......AIA.',
    '..AIIA.....AIIA.',
    '..ABBBBWWWBBBBA.',
    '..ABBBBWWWBBBBA.',
    '..ABKKBWWWBKKBA.',
    '..CBKKBWWWBKKBC.',
    '..CBKKWWWWWKKBC.',
    '..CHHHWWNWWHHHC.',
    '..CWWWWNWNWWWWC.',
    '..CCWWWWWWWWWCC.',
    '...CCWWWWWWWCC..',
    '.....CCCCCCC....',
  ],
  left: { 6: '..AKKBBWWWKKBBA.', 7: '..CKKBBWWWKKBBC.', 8: '..CKKWWWWWKKBBC.' },
  right: { 6: '..ABBKKWWWBBKKA.', 7: '..CBBKKWWWBBKKC.', 8: '..CBBKKWWWWWKKC.' },
  shut: { 6: '..ABBBBWWWBBBBA.', 7: '..CBBBBWWWBBBBC.', 8: '..CBKKKWWWKKKBC.' },
  glad: { 6: '..ABBBBWWWBBBBA.', 8: '..CKBBKWWWKBBKC.', 10: '..CWWWWNPNWWWWC.', 11: '..CCWWWWPWWWWCC.' },
  work: [
    {},
    { 0: '..............A.', 1: '.AAA.........AA.' },
    {},
    { 10: '..CWWWWNPNWWWWC.', 11: '..CCWWWWPWWWWCC.' },
  ],
}

export const persian: Pet = {
  colors: {
    A: '#C4702F', B: '#EE9F58', C: '#F8C48D', W: '#FFF1DC', I: '#F2A9A0', K: '#241A18', H: '#F4A79B', N: '#CF7F6C', P: '#E8798A',
  },
  face: [
    '................',
    '..AA.........AA.',
    '..AIA.......AIA.',
    '..AIBAAAAAAABIA.',
    '..ABBBABABABBBA.',
    '..ABBBABABABBBA.',
    '..ABKKBBBBBKKBA.',
    '..ABKKCWWWCKKBA.',
    '.CACKKWWWWWKKCAC',
    '..CHHHWWNWWHHHC.',
    '.CCWWWWNWNWWWWCC',
    '..CCWWWWWWWWWCC.',
    '...CCWWWWWWWCC..',
    '.....CCCCCCC....',
  ],
  left: { 6: '..AKKBBBBBKKBBA.', 7: '..AKKCCWWWKKBBA.', 8: '.CAKKWWWWWKKCCAC' },
  right: { 6: '..ABBKKBBBBBKKA.', 7: '..ABBKKWWWCCKKA.', 8: '.CACCKKWWWWWKKAC' },
  shut: { 6: '..ABBBBBBBBBBBA.', 7: '..ABBCCWWWCCBBA.', 8: '.CACKKKWWWKKKCAC' },
  glad: { 6: '..ABBBBBBBBBBBA.', 8: '.CAKCCKWWWKCCKAC', 10: '.CCWWWWNPNWWWWCC', 11: '..CCWWWWPWWWWCC.' },
  work: [
    {},
    { 1: '.............AA.', 2: '.AAIA.......AIA.' },
    {},
    { 10: '.CCWWWWNPNWWWWCC', 11: '..CCWWWWPWWWWCC.' },
  ],
}

export const blackCat: Pet = {
  colors: {
    A: '#5A5A66', B: '#33333C', C: '#41414B', W: '#4D4D58', I: '#B06C70', K: '#F0BC46', H: '#8E5A60', N: '#C08084', P: '#E8798A',
  },
  face: [
    '..A...........A.',
    '..AA.........AA.',
    '..AIA.......AIA.',
    '..AIIA.....AIIA.',
    '..ABBBAAAAABBBA.',
    '..ABBBBBBBBBBBA.',
    '..ABKKBBBBBKKBA.',
    '..ABKKBBBBBKKBA.',
    '..ABKKCCCCCKKBA.',
    '..AHHHCCNCCHHHA.',
    '..ACCCCNCNCCCCA.',
    '..AACCCCCCCCCAA.',
    '...AACCCCCCCAA..',
    '.....AAAAAAA....',
  ],
  left: { 6: '..AKKBBBBBKKBBA.', 7: '..AKKBBBBBKKBBA.', 8: '..AKKCCCCCKKBBA.' },
  right: { 6: '..ABBKKBBBBBKKA.', 7: '..ABBKKBBBBBKKA.', 8: '..ABBKKCCCCCKKA.' },
  shut: { 6: '..ABBBBBBBBBBBA.', 7: '..ABBBBBBBBBBBA.', 8: '..ABKKKCCCKKKBA.' },
  glad: { 6: '..ABBBBBBBBBBBA.', 8: '..AKBBKCCCKBBKA.', 10: '..ACCCCNPNCCCCA.', 11: '..AACCCCPCCCCAA.' },
  work: [
    {},
    { 0: '..............A.', 1: '.AAA.........AA.' },
    {},
    { 10: '..ACCCCNPNCCCCA.', 11: '..AACCCCPCCCCAA.' },
  ],
}

export const smokeCat: Pet = {
  colors: {
    A: '#4B4B52', B: '#6C6C74', C: '#8B8B93', W: '#B4B4BB', I: '#D79295', K: '#17161A', H: '#D59497', N: '#8F5559', P: '#E8798A',
  },
  face: [
    '..A...........A.',
    '..AA.........AA.',
    '..AIA.......AIA.',
    '..AIIA.....AIIA.',
    '..ABBBAABAABBBA.',
    '..ABBBBABABBBBA.',
    '..ABKKBBBBBKKBA.',
    '..ACKKCWWWCKKCA.',
    '.AACKKWWWWWKKCAA',
    '..AHHHWWNWWHHHA.',
    '.AACWWWNWNWWWCAA',
    '..AACWWWWWWWCAA.',
    '...AACWWWWWCAA..',
    '.....AAAAAAA....',
  ],
  left: { 6: '..AKKBBBBBKKBBA.', 7: '..AKKCCWWWKKCCA.', 8: '.AAKKWWWWWKKCCAA' },
  right: { 6: '..ABBKKBBBBBKKA.', 7: '..ACCKKWWWCCKKA.', 8: '.AACCKKWWWWWKKAA' },
  shut: { 6: '..ABBBBBBBBBBBA.', 7: '..ACCCCWWWCCCCA.', 8: '.AACKKKWWWKKKCAA' },
  glad: { 6: '..ABBBBBBBBBBBA.', 8: '.AAKCCKWWWKCCKAA', 10: '.AACWWWNPNWWWCAA', 11: '..AACWWWPWWWCAA.' },
  work: [
    {},
    { 0: '..............A.', 1: '.AAA.........AA.' },
    {},
    { 10: '.AACWWWNPNWWWCAA', 11: '..AACWWWPWWWCAA.' },
  ],
}

export const lilacCat: Pet = {
  colors: {
    A: '#75626B', B: '#A08C96', C: '#CBB7BE', W: '#F6E7E8', I: '#F0A9B4', K: '#221A1F', H: '#F2A6B2', N: '#B97683', P: '#E8798A',
  },
  face: [
    '................',
    '..AA.........AA.',
    '..AIA.......AIA.',
    '..ACIA.....AICA.',
    '..ACBBAAAAABBCA.',
    '..ABCBBABABBCBA.',
    '..ABKKCCBCCKKBA.',
    '..ACKKWWWWWKKCA.',
    '..ACKKWWWWWKKCA.',
    '..AHHHWWNWWHHHA.',
    '..ACWWWNWNWWWCA.',
    '..CCWWWWWWWWWCC.',
    '...CCWWWWWWWCC..',
    '.....CCCCCCC....',
  ],
  left: { 6: '..AKKCCCBCKKBBA.', 7: '..AKKWWWWWKKCCA.', 8: '..AKKWWWWWKKCCA.' },
  right: { 6: '..ABBKKCBCCCKKA.', 7: '..ACCKKWWWWWKKA.', 8: '..ACCKKWWWWWKKA.' },
  shut: { 6: '..ABBCCCBCCCBBA.', 7: '..ACCWWWWWWWCCA.', 8: '..ACKKKWWWKKKCA.' },
  glad: { 6: '..ABBCCCBCCCBBA.', 8: '..AKCCKWWWKCCKA.', 10: '..ACWWWNPNWWWCA.', 11: '..CCWWWWPWWWWCC.' },
  work: [
    {},
    { 1: '.............AA.', 2: '.AAIA.......AIA.' },
    {},
    { 10: '..ACWWWNPNWWWCA.', 11: '..CCWWWWPWWWWCC.' },
  ],
}
