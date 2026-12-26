import type { Pet } from './pet'

/** The foxes, close and whole: big ears, white cheeks, dark socks and a tail with a white tip. */
export const fox: Pet = {
  colors: {
    O: '#E2742F', S: '#B9551F', F: '#FFF4E6', D: '#6B3B2A', T: '#5E3A2C', K: '#17110F', P: '#E8798A',
  },
  face: [
    '..T...........T.',
    '..TT.........TT.',
    '..TDS.......SDT.',
    '..SDDS.....SDDS.',
    '..SOOOOOOOOOOOS.',
    '..OOOOOOOOOOOOO.',
    '..OOKKOOOOOKKOO.',
    '..OOKKOOOOOKKOO.',
    '..FFKKOOOOOKKFF.',
    '..FFFFOOOOOFFFF.',
    '...FFFFKKKFFFF..',
    '....FFFFKFFFF...',
    '.....FFFFFFF....',
    '......FFFFF.....',
  ],
  left: { 6: '..OKKOOOOOKKOOO.', 7: '..OKKOOOOOKKOOO.', 8: '..FKKOOOOOKKFFF.' },
  right: { 6: '..OOOKKOOOOOKKO.', 7: '..OOOKKOOOOOKKO.', 8: '..FFFKKOOOOOKKF.' },
  shut: { 6: '..OOOOOOOOOOOOO.', 7: '..OOOOOOOOOOOOO.', 8: '..FFKKKOOOKKKFF.' },
  glad: { 6: '..OOOOOOOOOOOOO.', 8: '..FKFFKOOOKFFKF.', 11: '....FFFFPFFFF...', 12: '.....FFFPFFF....' },
  work: [
    {},
    { 0: '..............T.', 1: '.TTT.........TT.' },
    {},
    { 11: '....FFFFPFFFF...', 12: '.....FFFPFFF....' },
  ],
}

export const foxWhole: Pet = {
  colors: {
    O: '#E2742F', S: '#B9551F', F: '#FFF4E6', D: '#6B3B2A', T: '#5E3A2C', K: '#17110F', P: '#E8798A',
  },
  face: [
    '...T.........T..',
    '...TS.......ST..',
    '...SDS.....SDS..',
    '...SOOOOOOOOOS..',
    '...OOOOOOOOOOO..',
    '...OOKOOOOOKOO..',
    '...FOKOOOOOKOF..',
    '...FFFFOOOFFFF..',
    '....FFFFKFFFF...',
    '.FF..SFFFFFS....',
    'FFFO.OFFFFFO....',
    'OOOO.OOFFFOO....',
    '.OOSSOTTOTTOS...',
    '..SSSSTTSTTSS...',
  ],
  left: { 5: '...OKOOOOOKOOO..', 6: '...FKOOOOOKOOF..' },
  right: { 5: '...OOOKOOOOOKO..', 6: '...FOOKOOOOOKF..' },
  shut: { 5: '...OOOOOOOOOOO..', 6: '...FOKKOOOKKOF..' },
  glad: { 6: '...FKOKOOOKOKF..', 7: '.FF.FFFOOOFFFF..', 8: 'FFFOFFFFKFFFF...', 9: 'OOOO.SFFPFFS....', 10: 'OOOS.OFFFFFO....', 11: '.OOS.OOFFFOO....', 12: '.OSSSOTTOTTOS...' },
  work: [
    {},
    { 7: '.FF.FFFOOOFFFF..', 8: 'FFFOFFFFKFFFF...', 9: 'OOOO.SFFFFFS....', 10: 'OOOS.OFFFFFO....', 11: '.OOS.OOFFFOO....', 12: '.OSSSOTTOTTOS...' },
    { 0: '................', 1: '..TTS.......ST..' },
    { 7: '.FF.FFFOOOFFFF..', 8: 'FFFOFFFFKFFFF...', 9: 'OOOO.SFFPFFS....', 10: 'OOOS.OFFFFFO....', 11: '.OOS.OOFFFOO....', 12: '.OSSSOTTOTTOS...' },
    { 9: '.....SFFFFFS....', 10: '.....OFFFFFO....', 11: '.....OOFFFOO....', 12: 'FFOOOOTTOTTOS...', 13: 'FFFOSSTTSTTSS...' },
    { 9: '.....SFFPFFS....', 10: '.....OFFFFFO....', 11: '.....OOFFFOO....', 12: 'FFOOOOTTOTTOS...', 13: 'FFFOSSTTSTTSS...' },
  ],
}

export const arcticFox: Pet = {
  ...fox,
  colors: {
    O: '#E9EFF5', S: '#AFBDCB', F: '#FFFFFF', D: '#E9B4BC', T: '#8697A8', K: '#17151A', P: '#E8798A',
  },
}

export const arcticFoxWhole: Pet = {
  ...foxWhole,
  colors: {
    O: '#E9EFF5', S: '#AFBDCB', F: '#FFFFFF', D: '#E9B4BC', T: '#8697A8', K: '#17151A', P: '#E8798A',
  },
}
