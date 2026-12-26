import type { Pet } from './pet'

/** The ghost, close. */
export const ghost: Pet = {
  colors: {
    W: '#F0F2FA', S: '#B7C0DE', P: '#F2AFC0', K: '#1C1A26',
  },
  face: [
    '.....WWWWWWW....',
    '...WWWWWWWWWWW..',
    '..WWWWWWWWWWWWS.',
    '..WWWWWWWWWWWWS.',
    '..WWWWWWWWWWWWS.',
    '..WWKKWWWWWKKWS.',
    '..WWKKWWWWWKKWS.',
    '..WWKKWWWWWKKWS.',
    '..WPPPWWWWWPPPS.',
    '..WWWWWWKWWWWWS.',
    '..WWWWWWWWWWWWS.',
    '..WWWWWWWWWWWSS.',
    '..WWW.WWW.WWWSS.',
    '...W...W...W.S..',
  ],
  left: { 5: '..WKKWWWWWKKWWS.', 6: '..WKKWWWWWKKWWS.', 7: '..WKKWWWWWKKWWS.' },
  right: { 5: '..WWWKKWWWWWKKS.', 6: '..WWWKKWWWWWKKS.', 7: '..WWWKKWWWWWKKS.' },
  shut: { 5: '..WWWWWWWWWWWWS.', 6: '..WWWWWWWWWWWWS.', 7: '..WWKKKWWWKKKWS.' },
  glad: { 5: '..WWWWWWWWWWWWS.', 7: '..WKWWKWWWKWWKS.', 9: '..WWWWWKKKWWWWS.', 10: '..WWWWWKKKWWWWS.' },
  work: [
    {},
    { 12: '..W.WWW.WWW.SSS.', 13: '.....W...W...S..' },
    { 9: '..WWWWWKKKWWWWS.', 10: '..WWWWWKKKWWWWS.' },
    { 9: '..WWWWWKKKWWWWS.', 10: '..WWWWWKKKWWWWS.', 12: '..W.WWW.WWW.SSS.', 13: '.....W...W...S..' },
  ],
}

/** The ghost floats, fades until only its eyes are left, and comes back with a boo. */
export const ghostWhole: Pet = {
  isFree: true,
  colors: {
    W: '#F0F2FA', S: '#B7C0DE', P: '#F2AFC0', K: '#1C1A26',
  },
  face: [
    '................',
    '................',
    '.....WWWWWWW....',
    '....WWWWWWWWW...',
    '...WWWWWWWWWWW..',
    '...WWKWWWWWKWS..',
    '...WWKWWWWWKWS..',
    '...WPPWWWWWPPS..',
    '.W.WWWWWKWWWWS.S',
    '..WWWWWWWWWWWSS.',
    '...WWWWWWWWWSS..',
    '...WWW.WWW.WSS..',
    '................',
    '................',
  ],
  left: {},
  right: {},
  shut: { 5: '...WWWWWWWWWWS..', 6: '...WWKKWWWKKWS..' },
  glad: { 1: '.....WWWWWWW....', 2: '....WWWWWWWWW...', 3: '...WWWWWWWWWWW..', 4: '.W.WWKWWWWWKWS.S', 5: '..WWKWKWWWKWKSS.', 6: '...WPPWWWWWPPS..', 7: '...WWWWWKWWWWS..', 8: '...WWWWWWWWWWS..', 9: '...WWWWWWWWWSS..', 10: '.....WWW.WWW.S..', 11: '................' },
  work: [
    {},
    { 1: '.....WWWWWWW....', 2: '....WWWWWWWWW...', 3: '...WWWWWWWWWWW..', 4: '...WWWKWWWWWKS..', 5: '...WWWKWWWWWKS..', 6: '...WPPWWWWWPPS..', 7: '.W.WWWWWKWWWWS.S', 8: '..WWWWWWWWWWWSS.', 9: '...WWWWWWWWWSS..', 10: '.....WWW.WWW.S..', 11: '................' },
    { 5: '...WWWKWWWWWKS..', 6: '...WWWKWWWWWKS..' },
    { 2: '................', 3: '.....WWWWWWW....', 4: '....WWWWWWWWW...', 5: '...WWWWWWWWWWW..', 6: '...WKWWWWWKWWS..', 7: '...WKWWWWWKWWS..', 8: '...WPPWWWWWPPS..', 9: '.W.WWWWWKWWWWS.S', 10: '..WWWWWWWWWWWSS.', 11: '...WWWWWWWWWSS..', 12: '.....WWW.WWW.S..' },
    { 2: '......W.W.W.....', 3: '.....W.W.W.W....', 4: '....W.W.W.W.W...', 5: '...W.K.W.W.K.S..', 6: '....W.W.W.W.W...', 7: '...W.P.W.W.P.S..', 8: '....W.W.K.W.W...', 9: '...W.W.W.W.W.S..', 10: '....W.W.W.W.S...', 11: '...W.W.W.W.W.S..' },
    { 2: '................', 3: '..............S.', 4: '................', 5: '.....W.....W....', 6: '.....W.....W....', 7: '................', 8: '................', 9: '................', 10: '..S.............', 11: '.........S......' },
    { 1: '.....WWWWWWW....', 2: '....WWWWWWWWW...', 3: '...WWWWWWWWWWW..', 4: '.W.WWKWWWWWKWS.S', 5: '..WWWKWWWWWKWSS.', 6: '...WPPWKKKWPPS..', 7: '...WWWWKKKWWWS..', 8: '...WWWWKKKWWWS..', 9: '...WWWWWWWWWSS..', 10: '.....WWW.WWW.S..', 11: '................' },
    { 1: '.....WWWWWWW....', 2: '....WWWWWWWWW...', 3: '...WWWWWWWWWWW..', 4: '.W.WWKWWWWWKWS.S', 5: '..WWKWKWWWKWKSS.', 6: '...WPPWWWWWPPS..', 7: '...WWWWWKWWWWS..', 8: '...WWWWWWWWWWS..', 9: '...WWWWWWWWWSS..', 10: '...WWW.WWW.WSS..', 11: '................' },
  ],
}
