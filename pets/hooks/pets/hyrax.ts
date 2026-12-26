import type { Pet } from './pet'

/** The hyrax, close: a heavy dark nose, two fangs, long hairs over the eyes. */
export const hyrax: Pet = {
  colors: {
    O: '#A08768', S: '#78634C', C: '#BB8A55', M: '#CDB598', E: '#B0957A', D: '#E0AC9F', N: '#2D2629', K: '#17110F', W: '#FFF6E6', L: '#94877B', R: '#64242F', P: '#E8798A', B: '#E0B074', T: '#96683F', U: '#74502F', Y: '#F5D76E',
  },
  face: [
    '...L.........L..',
    '....L.......L...',
    '...SSSSSSSSSSS..',
    '..SSOOOOOOOOOSS.',
    '..SOOOOOOOOOOOS.',
    '.EOOKKOOSOOKKOOE',
    'EDOOKKOSSSOKKOOD',
    'EDOOKKOSSSOKKOOD',
    '.ECOOMMNNNMMOOCE',
    '..CCMMMNNNMMMCC.',
    '..CCMWMMNMMWMCC.',
    '..CCMWMMMMMWMCC.',
    '...CCMMMMMMMCC..',
    '....CCMMMMMCC...',
  ],
  left: { 5: '.EOKKOOOSOKKOOOE', 6: 'EDOKKOOSSSKKOOOD', 7: 'EDOKKOOSSSKKOOOD' },
  right: { 5: '.EOOOKKOSOOOKKOE', 6: 'EDOOOKKSSSOOKKOD', 7: 'EDOOOKKSSSOOKKOD' },
  shut: { 5: '.EOOOOOOSOOOOOOE', 6: 'EDOOOOOSSSOOOOOD', 7: 'EDOOKKKSSSKKKOOD' },
  glad: { 5: '.EOOOOOOSOOOOOOE', 7: 'EDOKOOKSSSKOOKOD', 10: '..CCMWRRRRRWMCC.', 11: '..CCMWRRRRRWMCC.', 12: '...CCMRPPPRMCC..', 13: '....CCMRRRMCC...' },
  work: [
    {},
    { 10: '..CCMWRRRRRWMCC.', 11: '..CCMWRRRRRWMCC.', 12: '...CCMRPPPRMCC..', 13: '....CCMRRRMCC...' },
    { 10: '..CCMWMRRRMWMCC.', 11: '..CCMWMRRRMWMCC.' },
    { 10: '..CCMWRRRRRWMCC.', 11: '..CCMWRRRRRWMCC.', 12: '...CCMRPPPRMCC..', 13: '....CCMRRRMCC...' },
    { 10: '..CCMWMRRRMWMCC.', 11: '..CCMWMRRRMWMCC.' },
  ],
}

/** The hyrax on its stump: a look to the left, a look to the right, and then: awawa. */
export const hyraxWhole: Pet = {
  isFree: true,
  colors: {
    O: '#A08768', S: '#78634C', C: '#BB8A55', M: '#CDB598', E: '#B0957A', D: '#E0AC9F', N: '#2D2629', K: '#17110F', W: '#FFF6E6', L: '#94877B', R: '#64242F', P: '#E8798A', B: '#E0B074', T: '#96683F', U: '#74502F', Y: '#F5D76E',
  },
  face: [
    '...L.........L..',
    '....L.......L...',
    '....SSSSSSSSS...',
    '...SSOOOOOOOSS..',
    '..EOOOOOOOOOOOE.',
    '.EDOOKOOSOOKOODE',
    '.EEOOKMSSSMKOOEE',
    '...CCMMNNNMMCC..',
    '...CCMWMNMWMCC..',
    '....CCMMMMMCC...',
    '....OOMMMMMOO...',
    '....OOSMMMSOO...',
    '..BBSSSBBBSSSBB.',
    '...TTUTTTUTTUT..',
  ],
  left: {},
  right: {},
  shut: { 5: '.EDOOOOOSOOOOODE', 6: '.EEOOKKSSSKKOOEE' },
  glad: { 6: '.EEOKOKSSSKOKOEE', 8: '...CCWRRRRRWCC..', 9: '.Y..CMRPPPRMC..Y', 10: '.Y..OOMRRRMOO..Y' },
  work: [
    { 5: '.EDOKOOOSOKOOODE', 6: '.EEOKOMSSSKOOOEE' },
    { 5: '.EDOOOKOSOOOKODE', 6: '.EEOOOKSSSMOKOEE' },
    { 5: '.EDOOOOOSOOOOODE', 6: '.EEOOKKSSSKKOOEE' },
    { 8: '...CCWRRRRRWCC..', 9: '.Y..CMRPPPRMC..Y', 10: '.Y..OOMRRRMOO..Y' },
    { 8: '.Y.CCMWRRRWMCCY.', 9: 'Y...CCMRRRMCC..Y', 10: 'Y...OOMMMMMOO..Y', 11: '.Y..OOSMMMSOO.Y.' },
    { 5: '.EDOOOOOSOOOOODE', 6: '.EEOOKKSSSKKOOEE', 8: '...CCWRRRRRWCC..', 9: '.Y..CMRPPPRMC..Y', 10: '.Y..OOMRRRMOO..Y' },
    { 5: '.EDOOOOOSOOOOODE', 6: '.EEOOKKSSSKKOOEE', 8: '.Y.CCMWRRRWMCCY.', 9: 'Y...CCMRRRMCC..Y', 10: 'Y...OOMMMMMOO..Y', 11: '.Y..OOSMMMSOO.Y.' },
    { 6: '.EEOKOKSSSKOKOEE', 8: '...CCWRRRRRWCC..', 9: '.Y..CMRPPPRMC..Y', 10: '.Y..OOMRRRMOO..Y' },
  ],
}
