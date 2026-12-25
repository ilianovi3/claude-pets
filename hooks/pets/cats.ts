import type { Pet } from './pet'

/** Cats that sit whole: while Claude works the tail swings and the paws knead. The breeds are the first three of the Cat Fanciers' Association's list for 2026. */
export const maineCoon: Pet = {
  colors: {
    A: '#5E5856', B: '#8F8986', C: '#BBB5B0', W: '#F6F1EB', I: '#EDA9A6', K: '#1D191A', H: '#F0A9A6', N: '#C77F80', P: '#E8798A',
  },
  face: [
    '....C.......C...',
    '....AA.....AA...',
    '....AIA...AIA...',
    '....ABBABABBA...',
    '...ABBCBABCBBA..',
    '...ABKCCBCCKBA..',
    '..CACKWWWWWKCAC.',
    '...AHHWWNWWHHA..',
    '..CACWWNWNWWCAC.',
    '.AA.ACWWWWWCA...',
    'ACCA.CWWWWWC....',
    'AABA.ACWWWCAA...',
    'ABBAABWWAWWBBA..',
    '.AAAAAWWAWWAAA..',
  ],
  left: { 5: '...AKBCCBCKBBA..', 6: '..CAKCWWWWKCCAC.' },
  right: { 5: '...ABBKCBCCBKA..', 6: '..CACCKWWWWCKAC.' },
  shut: { 5: '...ABBCCBCCBBA..', 6: '..CACKKWWWKKCAC.' },
  glad: { 6: '..CAKCKWWWKCKAC.', 7: '.AAAHHWWNWWHHA..', 8: 'ACCACWWNPNWWCAC.', 9: 'AABAACWWWWWCA...', 10: 'ABBA.CWWWWWC....', 11: '.ABA.ACWWWCAA...', 12: '.ABAABWWAWWBBA..', 13: '..AAAAWWAWWAAA..' },
  work: [
    {},
    { 7: '.AAAHHWWNWWHHA..', 8: 'ACCACWWNWNWWCAC.', 9: 'AABAACWWWWWCA...', 10: 'ABBA.CWWWWWC....', 11: '.ABA.ACWWWCAA...', 12: '.ABAABWWAWWBBA..', 13: '..AAAAAAAWWAAA..' },
    { 7: '.AAAHHWWNWWHHA..', 8: 'ACCACWWNWNWWCAC.', 9: 'AABAACWWWWWCA...', 10: 'ABBA.CWWWWWC....', 11: '.ABA.ACWWWCAA...', 12: '.ABAABWWAWWBBA..', 13: '..AAAAWWAWWAAA..' },
    { 13: '.AAAAAWWAAAAAA..' },
    { 9: '....ACWWWWWCA...', 10: '.....CWWWWWC....', 11: '.AA..ACWWWCAA...', 12: 'ACABABWWAWWBBA..', 13: 'AAAAAAWWAWWAAA..' },
    { 9: '....ACWWWWWCA...', 10: '.....CWWWWWC....', 11: '.AA..ACWWWCAA...', 12: 'ACABABWWAWWBBA..', 13: 'AAAAAAAAAWWAAA..' },
  ],
}

export const ragdoll: Pet = {
  colors: {
    A: '#6B5046', B: '#9C7B69', C: '#D8C6B4', W: '#FBF4EA', I: '#EDA9A6', K: '#2B62B4', H: '#F3B5AE', N: '#D08684', P: '#E8798A',
  },
  face: [
    '................',
    '....A.......A...',
    '....AA.....AA...',
    '....AIA...AIA...',
    '...ABBBWWWBBBA..',
    '...ABKBWWWBKBA..',
    '...CBKWWWWWKBC..',
    '...CHHWWNWWHHC..',
    '....CWWNWNWWC...',
    '.AA..CWWWWWC....',
    'ABA..CWWWWWC....',
    'AAA.CWWWWWWWC...',
    'AAAACCWWCWWCC...',
    '.AAACCWWCWWCC...',
  ],
  left: { 5: '...AKBBWWWKBBA..', 6: '...CKBWWWWKBBC..' },
  right: { 5: '...ABBKWWWBBKA..', 6: '...CBBKWWWWBKC..' },
  shut: { 5: '...ABBBWWWBBBA..', 6: '...CBKKWWWKKBC..' },
  glad: { 6: '...CKBKWWWKBKC..', 7: '.A.CHHWWNWWHHC..', 8: 'ABA.CWWNPNWWC...', 9: 'ABA..CWWWWWC....', 10: 'AAA..CWWWWWC....', 11: '.AAACWWWWWWWC...', 12: '..AACCWWCWWCC...', 13: '...ACCWWCWWCC...' },
  work: [
    {},
    { 7: '.A.CHHWWNWWHHC..', 8: 'ABA.CWWNWNWWC...', 9: 'ABA..CWWWWWC....', 10: 'AAA..CWWWWWC....', 11: '.AAACWWWWWWWC...', 12: '..AACCWWCWWCC...', 13: '...ACCCCCWWCC...' },
    { 7: '.A.CHHWWNWWHHC..', 8: 'ABA.CWWNWNWWC...', 9: 'ABA..CWWWWWC....', 10: 'AAA..CWWWWWC....', 11: '.AAACWWWWWWWC...', 12: '..AACCWWCWWCC...', 13: '...ACCWWCWWCC...' },
    { 13: '.AAACCWWCCCCC...' },
    { 9: '.....CWWWWWC....', 10: '.....CWWWWWC....', 11: 'AA..CWWWWWWWC...', 12: 'ABAACCWWCWWCC...' },
    { 9: '.....CWWWWWC....', 10: '.....CWWWWWC....', 11: 'AA..CWWWWWWWC...', 12: 'ABAACCWWCWWCC...', 13: '.AAACCCCCWWCC...' },
  ],
}

export const persian: Pet = {
  colors: {
    A: '#C4702F', B: '#EE9F58', C: '#F8C48D', W: '#FFF1DC', I: '#F2A9A0', K: '#241A18', H: '#F4A79B', N: '#CF7F6C', P: '#E8798A',
  },
  face: [
    '................',
    '....A.......A...',
    '...AIA.....AIA..',
    '...ABBAAAAABBA..',
    '...ABBABABABBA..',
    '...ABKBBBBBKBA..',
    '...ACKCWWWCKCA..',
    '..CCHHWWNWWHHCC.',
    '...CCWWNWNWWCC..',
    '.AA..CWWWWWC....',
    'ACCA.CWWWWWC....',
    'ABBA.BCWWWCB....',
    'ABBAABWWAWWBA...',
    '.AAAAAWWAWWAA...',
  ],
  left: { 5: '...AKBBBBBKBBA..', 6: '...AKCCWWWKCCA..' },
  right: { 5: '...ABBKBBBBBKA..', 6: '...ACCKWWWCCKA..' },
  shut: { 5: '...ABBBBBBBBBA..', 6: '...ACKKWWWKKCA..' },
  glad: { 6: '...AKCKWWWKCKA..', 7: '.ACCHHWWNWWHHCC.', 8: 'ACACCWWNPNWWCC..', 9: 'ABA..CWWWWWC....', 10: 'ABBA.CWWWWWC....', 11: '.ABA.BCWWWCB....', 12: '.ABAABWWAWWBA...', 13: '..AAAAWWAWWAA...' },
  work: [
    {},
    { 7: '.ACCHHWWNWWHHCC.', 8: 'ACACCWWNWNWWCC..', 9: 'ABA..CWWWWWC....', 10: 'ABBA.CWWWWWC....', 11: '.ABA.BCWWWCB....', 12: '.ABAABWWAWWBA...', 13: '..AAAAAAAWWAA...' },
    { 7: '.ACCHHWWNWWHHCC.', 8: 'ACACCWWNWNWWCC..', 9: 'ABA..CWWWWWC....', 10: 'ABBA.CWWWWWC....', 11: '.ABA.BCWWWCB....', 12: '.ABAABWWAWWBA...', 13: '..AAAAWWAWWAA...' },
    { 13: '.AAAAAWWAAAAA...' },
    { 9: '.....CWWWWWC....', 10: '.....CWWWWWC....', 11: '.AA..BCWWWCB....', 12: 'ACBAABWWAWWBA...', 13: 'AAAAAAWWAWWAA...' },
    { 9: '.....CWWWWWC....', 10: '.....CWWWWWC....', 11: '.AA..BCWWWCB....', 12: 'ACBAABWWAWWBA...', 13: 'AAAAAAAAAWWAA...' },
  ],
}
