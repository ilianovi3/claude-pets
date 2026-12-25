import type { Pet } from './pet'

/** The cowboy swings a lasso, throws it and has a cactus. */
export const cowboyWhole: Pet = {
  isFree: true,
  colors: {
    C: '#D97757', D: '#B65C40', K: '#1F1A17', H: '#9A6A3C', B: '#5F3D22', R: '#D0454C', Y: '#E3C27A', G: '#5E9E4A', Z: '#EE7FA0',
  },
  face: [
    '................',
    '................',
    '...HH.HH........',
    '..HHHHHHH.......',
    'H.BBBBBBB.H.....',
    'HHHHHHHHHHH.....',
    '.CCCCCCCCC......',
    '.CCKCCCKCC......',
    '.CCKCCCKCC....Z.',
    'CCCCCCCCCCCY..G.',
    '.RRRRRRRRR.Y.GG.',
    '.CCCRRRCCC.YY.GG',
    '..DD...DD..YY.G.',
    '..............G.',
  ],
  left: {},
  right: {},
  shut: { 7: '.CCCCCCCCC......', 8: '.CCKKCKKCC....Z.' },
  glad: { 0: '...HH.HH........', 1: '..HHHHHHH.......', 2: 'H.BBBBBBB.H.....', 3: 'HHHHHHHHHHH.....', 4: '................', 5: '................', 6: '.CCCCCCCCCC.....', 8: '.CKCKCKCKC....Z.' },
  work: [
    { 0: '...........YYYY.', 1: '..........Y....Y', 2: '...HH.HH...YYYY.', 3: '..HHHHHHH...Y...', 4: 'H.BBBBBBB.H.Y...', 5: 'HHHHHHHHHHH.Y...', 6: '.CCKCCCKCC.Y....', 7: '.CCKCCCKCC.Y....', 8: '.CCCCCCCCCC...Z.', 9: 'CCCCCCCCCCC...G.', 10: '.RRRRRRRRR...GG.', 11: '.CCCRRRCCC....GG', 12: '..DD...DD.....G.' },
    { 0: '............YY..', 1: '...........Y..Y.', 2: '...HH.HH....YY..', 3: '..HHHHHHH...Y...', 4: 'H.BBBBBBB.H.Y...', 5: 'HHHHHHHHHHH.Y...', 6: '.CCKCCCKCC.Y....', 7: '.CCKCCCKCC.Y....', 8: '.CCCCCCCCCC...Z.', 9: 'CCCCCCCCCCC...G.', 10: '.RRRRRRRRR...GG.', 11: '.CCCRRRCCC....GG', 12: '..DD...DD.....G.' },
    { 0: '...........YYYY.', 1: '..........Y....Y', 2: '...HH.HH...YYYY.', 3: '..HHHHHHH...Y...', 4: 'H.BBBBBBB.H.Y...', 5: 'HHHHHHHHHHH.Y...', 6: '.CCKCCCKCC.Y....', 7: '.CCKCCCKCC.Y....', 8: '.CCCCCCCCCC...Z.', 9: 'CCCCCCCCCCC...G.', 10: '.RRRRRRRRR...GG.', 11: '.CCCRRRCCC....GG', 12: '..DD...DD.....G.' },
    { 0: '............YY..', 1: '...........Y..Y.', 2: '...HH.HH....YY..', 3: '..HHHHHHH...Y...', 4: 'H.BBBBBBB.H.Y...', 5: 'HHHHHHHHHHH.Y...', 6: '.CCCCCCCCC.Y....', 7: '.CCCKCCCKC.Y....', 8: '.CCCKCCCKCC...Z.', 9: 'CCCCCCCCCCC...G.', 10: '.RRRRRRRRR...GG.', 11: '.CCCRRRCCC....GG', 12: '..DD...DD.....G.' },
    { 4: 'H.BBBBBBB.H..YY.', 5: 'HHHHHHHHHHH.Y..Y', 6: '.CCCCCCCCC..Y..Y', 7: '.CCCKCCCKC.Y.YY.', 8: '.CCCKCCCKCC...Z.', 9: 'CCCCCCCCCCC...G.', 10: '.RRRRRRRRR...GG.', 11: '.CCCRRRCCC....GG', 12: '..DD...DD.....G.' },
    { 7: '.CCCKCCCKC......', 8: '.CCCKCCCKCC...Z.', 10: '.RRRRRRRRR..YYYY', 11: '.CCCRRRCCC....GG', 12: '..DD...DD.....G.' },
    { 7: '.CCCCCCCCC......', 8: '.CCKKCKKCC....Z.', 9: 'CCCCCCCCCCC...G.', 10: '.RRRRRRRRRCY.GG.', 11: '.CCCRRRCCC..YYYY', 12: '..DD...DD.....G.' },
    { 1: '...HH.HH........', 2: '..HHHHHHH.......', 3: 'H.BBBBBBB.H.....', 4: 'HHHHHHHHHHH.....', 5: '................', 8: '.CKCKCKCKC....Z.', 9: 'CCCCCCCCCCC...G.', 10: '.RRRRRRRRRCY.GG.', 11: '.CCCRRRCCC..YYYY', 12: '..DD...DD.....G.' },
  ],
}

/** The angler waits on a pier; the float goes under, and out comes a fish. */
export const anglerWhole: Pet = {
  isFree: true,
  colors: {
    C: '#D97757', D: '#B65C40', K: '#1F1A17', Y: '#E8CB7B', R: '#D0454C', W: '#9A6B47', V: '#6E4A30', U: '#2F7FB8', L: '#7CC4EE', N: '#66737E', F: '#F4FAFF', S: '#8FD0C6',
  },
  face: [
    '................',
    '................',
    '..YYYYY.........',
    '.YYYYYYY........',
    '.RRRRRRR......W.',
    'YYYYYYYYYY...WN.',
    'CCKCCCKCC...W.N.',
    'CCKCCCKCC..W..N.',
    'CCCCCCCCC.W...N.',
    'CCCCCCCCCC....N.',
    'CCCCCCCCC.....F.',
    'WWDWWWDWWW....R.',
    'V.D...D.VLUULLUU',
    'V.......VUUUUUUU',
  ],
  left: {},
  right: {},
  shut: { 6: 'CCCCCCCCC...W.N.', 7: 'CCKKCKKCC..W..N.' },
  glad: { 3: '.YYYYYYY.....W..', 4: '.RRRRRRR....WN..', 5: 'YYYYYYYYYY.W.N..', 6: 'CCKCCCKCC.WS.SS.', 7: 'CKCKCKCKCC.SSSKS', 8: 'CCCCCCCCC..S.SS.', 9: 'CCCCCCCCC.......', 10: 'CCCCCCCCC...F...', 11: 'WWDWWWDWWW.F...F' },
  work: [
    {},
    { 6: 'CCCKCCCKC...W.N.', 7: 'CCCKCCCKC..W..N.', 12: 'V.D.....VUULLUUL', 13: 'V.D.....VUUUUUUU' },
    { 6: 'CCCKCCCKC...W.N.', 7: 'CCCKCCCKC..W..N.', 12: 'V.D...D.VULLUULL' },
    { 6: 'CCCKCCCKC...W.N.', 7: 'CCCKCCCKC..W..N.', 10: 'CCCCCCCCC.....N.', 11: 'WWDWWWDWWW...F.F', 12: 'V.D.....VLLUULRU', 13: 'V.D.....VUUUUUUU' },
    { 4: '.RRRRRRR........', 5: 'YYYYYYYYYY......', 6: 'CCCKCCCKC..WWW..', 7: 'CCCKCCCKC.W...W.', 8: 'CCCCCCCCCC....N.', 9: 'CCCCCCCCC.....N.', 10: 'CCCCCCCCC....FNF', 11: 'WWDWWWDWWW..F.N.' },
    { 4: '.RRRRRRR........', 5: 'YYYYYYYYYY......', 6: 'CCCCCCCCC..WWW..', 7: 'CCKKCKKCC.W...W.', 8: 'CCCCCCCCCC....N.', 9: 'CCCCCCCCC.....N.', 10: 'CCCCCCCCC....FNF', 11: 'WWDWWWDWWW..F.N.', 12: 'V.D.....VUULLUUL', 13: 'V.D.....VUUUUUUU' },
    { 3: '.YYYYYYY.....W..', 4: '.RRRRRRR....WN..', 5: 'YYYYYYYYYY.W.N..', 6: 'CCKCCCKCC.WS.SS.', 7: 'CKCKCKCKCC.SSSKS', 8: 'CCCCCCCCC..S.SS.', 9: 'CCCCCCCCC.......', 10: 'CCCCCCCCC...F...', 11: 'WWDWWWDWWW.F...F', 12: 'V.D...D.VULLUULL' },
    { 3: '.YYYYYYY.....W..', 4: '.RRRRRRR....WN..', 5: 'YYYYYYYYYY.W.N..', 6: 'CCKCCCKCC.W.SS.S', 7: 'CKCKCKCKCC.SKSSS', 8: 'CCCCCCCCC...SS.S', 9: 'CCCCCCCCC.......', 11: 'WWDWWWDWWW.F...F', 12: 'V.D.....VLLUULLU', 13: 'V.D.....VUUUUUUU' },
  ],
}

/** The lifter does a bench press. */
export const lifterWhole: Pet = {
  isFree: true,
  colors: {
    C: '#D97757', D: '#B65C40', K: '#1F1A17', R: '#E0484F', M: '#C3CCD4', P: '#5D6B7C', Q: '#8592A1', L: '#7CC4EE',
  },
  face: [
    '................',
    '................',
    '................',
    '.P............P.',
    'QP............PQ',
    'QPMCMMMMMMMMCMPQ',
    'QP.CCCCCCCCCC.PQ',
    '.P.CRRRRRRRRC.P.',
    '...CCKCCCCKCC...',
    '...CCKCCCCKCC...',
    '...CCCCCCCCCC...',
    '...DCCCCCCCCD...',
    '...DPPPPPPPPD...',
    '...D.Q....Q.D...',
  ],
  left: {},
  right: {},
  shut: { 8: '...CCCCCCCCCC...', 9: '...CKKKCCKKKC...' },
  glad: { 0: '.P............P.', 1: 'QP............PQ', 2: 'QPMCMMMMMMMMCMPQ', 3: 'QP.C........C.PQ', 4: '.P.C........C.P.', 5: '...C........C...', 6: '...CCCCCCCCCC...', 7: '...CRRRRRRRRC...', 9: '...CKCKCCKCKC...' },
  work: [
    { 9: '...CCCCCCCCCC...' },
    { 2: '.P............P.', 3: 'QP............PQ', 4: 'QPMCMMMMMMMMCMPQ', 5: 'QP.C........C.PQ', 6: '.P.CCCCCCCCCC.P.', 7: '...CRRRRRRRRC...', 8: '...CCCCCCCCCC...', 9: '...CKKKCCKKKC...' },
    { 1: '.P............P.', 2: 'QP............PQ', 3: 'QPMCMMMMMMMMCMPQ', 4: 'QP.C........C.PQ', 5: '.P.C........C.P.', 6: '...CCCCCCCCCC...', 7: '...CRRRRRRRRCL..', 8: '...CCCCCCCCCC...', 9: '...CKKKCCKKKC...' },
    { 0: '.P............P.', 1: 'QP............PQ', 2: 'QPMCMMMMMMMMCMPQ', 3: 'QP.C........C.PQ', 4: '.P.C........C.P.', 5: '...C........C...', 6: '...CCCCCCCCCC...', 7: '...CRRRRRRRRC...', 8: '...CCKCCCCKCCL..' },
    { 0: '.P............P.', 1: 'QP............PQ', 2: 'QPMCMMMMMMMMCMPQ', 3: 'QP.C........C.PQ', 4: '.P.C........C.P.', 5: '...C........C...', 6: '...CCCCCCCCCC...', 7: '...CRRRRRRRRC...', 9: '...CKCKCCKCKC...' },
    { 1: '.P............P.', 2: 'QP............PQ', 3: 'QPMCMMMMMMMMCMPQ', 4: 'QP.C........C.PQ', 5: '.P.C........C.P.', 6: '...CCCCCCCCCC...', 7: '...CRRRRRRRRC...' },
    { 2: '.P............P.', 3: 'QP............PQ', 4: 'QPMCMMMMMMMMCMPQ', 5: 'QP.C........C.PQ', 6: '.P.CCCCCCCCCC.P.', 7: '..LCRRRRRRRRC...', 8: '...CCCCCCCCCC...', 10: '...CCKCCCCKCC...' },
    { 8: '...CCCCCCCCCC...', 9: '..LCKKKCCKKKC...' },
  ],
}

/** The builder makes a snowman: a ball, one more, the head, a carrot, a hat. */
export const builderWhole: Pet = {
  isFree: true,
  colors: {
    C: '#D97757', D: '#B65C40', K: '#1F1A17', S: '#EAF3FA', I: '#BFD3E4', G: '#4F9A5B', E: '#F1E7D3', F: '#FFF6E6', O: '#F2B134', T: '#9A6B47', R: '#D9474F', Q: '#5D6B7C',
  },
  face: [
    '................',
    '................',
    '...........QQQ..',
    '...FFF.....RRR..',
    '.GGGGGGG..QQQQQ.',
    'EEEEEEEEE..SSS..',
    'CCCCCCCCC..QSQ..',
    'CCKCCCKCC..SOS..',
    'CCKCCCKCC..III.T',
    'CCCCCCCCCCTSKST.',
    'GGGGGGGGG.SSSSS.',
    'CCCCCCGCC.ISKSS.',
    '.DD...DD..ISSSI.',
    'SSSSSSSSSSSSSSSS',
  ],
  left: {},
  right: {},
  shut: { 7: 'CCCCCCCCC..SOS..', 8: 'CCKKCKKCC..III.T' },
  glad: { 6: 'CCCCCCCCCC.QSQ..', 8: 'CKCKCKCKC..III.T', 9: 'CCCCCCCCC.TSKST.' },
  work: [
    { 2: '................', 3: '...FFF..........', 4: '.GGGGGGG........', 5: 'EEEEEEEEE.......', 6: 'CCCCCCCCC.......', 7: 'CCCKCCCKC.......', 8: 'CCCKCCCKC.......', 9: 'CCCCCCCCC.......', 10: 'GGGGGGGGG.......', 11: 'CCCCCCGCCCSSS...', 12: '.DD...DD..SSS...' },
    { 2: '................', 3: '...FFF..........', 4: '.GGGGGGG........', 5: 'EEEEEEEEE.......', 6: 'CCCCCCCCC.......', 7: 'CCCKCCCKC.......', 8: 'CCCKCCCKC.......', 9: 'CCCCCCCCC.......', 10: 'GGGGGGGGGCSSSSS.', 11: 'CCCCCCGCC.SSSSS.', 12: 'D.D..D.D..ISSSI.' },
    { 2: '................', 3: '...FFF..........', 4: '.GGGGGGG........', 5: 'EEEEEEEEE.......', 6: 'CCCCCCCCC.......', 7: 'CCCKCCCKC.SSS...', 8: 'CCCKCCCKC.SSS...', 9: 'CCCCCCCCCC......', 11: 'CCCCCCGCC.ISSSS.' },
    { 2: '................', 3: '...FFF..........', 4: '.GGGGGGG........', 5: 'EEEEEEEEE.......', 6: 'CCCCCCCCC.......', 7: 'CCCKCCCKC..SSS..', 8: 'CCCKCCCKCC.SSS..', 9: 'CCCCCCCCC..SSS..', 11: 'CCCCCCGCC.ISSSS.' },
    { 2: '................', 3: '...FFF..........', 4: '.GGGGGGG........', 6: 'CCCCCCCCCC.SSS..', 7: 'CCCKCCCKC..SSS..', 8: 'CCCKCCCKC..III..', 9: 'CCCCCCCCC..SSS..', 11: 'CCCCCCGCC.ISSSS.' },
    { 2: '................', 3: '...FFF..........', 4: '.GGGGGGG........', 7: 'CCKCCCKCCC.SOS..', 9: 'CCCCCCCCC.TSKST.' },
    { 6: 'CCCCCCCCCC.QSQ..', 7: 'CCCKCCCKC..SOS..', 8: 'CCCKCCCKC..III.T', 9: 'CCCCCCCCC.TSKST.' },
    { 6: 'CCCCCCCCCC.QSQ..', 8: 'CKCKCKCKC..III.T', 9: 'CCCCCCCCC.TSKST.' },
  ],
}

/** The thrower gathers snow, winds up and hits the fir; its snow falls down. */
export const throwerWhole: Pet = {
  isFree: true,
  colors: {
    C: '#D97757', D: '#B65C40', K: '#1F1A17', S: '#EAF3FA', I: '#BFD3E4', G: '#4F9A5B', T: '#9A6B47', B: '#3F74C9', A: '#9CC2F2',
  },
  face: [
    '................',
    '................',
    '................',
    '....SSS.........',
    '..BBBBBBB.......',
    '.AAAAAAAAA......',
    '.CCCCCCCCC...S..',
    '.CCKCCCKCC...G..',
    '.CCKCCCKCC..SGG.',
    'CCCCCCCCCCC..G..',
    '.AAAAAAAAA..GGS.',
    '.CCCCCCCCC..SGGG',
    '..DD...DD....T..',
    'SSSSSSSSSSSSSSSS',
  ],
  left: {},
  right: {},
  shut: { 7: '.CCCCCCCCC...G..', 8: '.CCKKCKKCC..SGG.' },
  glad: { 6: '.CCCCCCCCC...G.S', 7: 'CCCKCCCKCCCS.G..', 8: '.CKCKCKCKC..GGGS', 9: '.CCCCCCCCC...G..', 10: '.AAAAAAAAA.SGGG.', 11: '.CCCCCCCCC..GGGG', 12: '..DD...DD...STS.' },
  work: [
    {},
    { 3: '................', 4: '....SSS.........', 5: '..BBBBBBB.......', 6: '.AAAAAAAAA...S..', 7: '.CCCCCCCCC...G..', 8: '.CCCCCCCCC..SGG.', 9: '.CCKCCCKCC...G..', 10: 'CCCKCCCKCC..GGS.', 11: '.AAAAAAAAA..SGGG', 12: '..DD...DD.SS.T..' },
    { 3: '................', 4: '....SSS.........', 5: '..BBBBBBB.......', 6: '.AAAAAAAAA...S..', 7: '.CCCCCCCCC...G..', 8: '.CCCKCCCKC..SGG.', 9: '.CCCKCCCKCSS.G..', 10: 'CCCCCCCCCCSSGGS.', 11: '.AAAAAAAAAC.SGGG' },
    { 3: 'SS..SSS.........', 4: 'SSBBBBBBB.......', 5: 'CAAAAAAAAA......', 6: 'CCCCCCCCCC...S..', 7: 'CCCCKCCCKC...G..', 8: '.CCCKCCCKC..SGG.', 9: '.CCCCCCCCC...G..' },
    { 5: '.AAAAAAAAAISS...', 6: '.CCCCCCCCC.SSS..', 7: '.CCCKCCCKC...G..', 8: '.CCCKCCCKCC.SGG.', 9: 'CCCCCCCCCC...G..' },
    { 4: '..BBBBBBB...S...', 5: '.AAAAAAAAA.S..S.', 6: '.CCCCCCCCC..SS..', 7: '.CCCKCCCKC..SS.S', 8: '.CCCKCCCKC.SSGG.' },
    { 6: '.CCCCCCCCC...G.S', 7: 'CCCKCCCKCCCS.G..', 8: '.CKCKCKCKC..GGGS', 9: '.CCCCCCCCC...G..', 10: '.AAAAAAAAA.SGGG.', 11: '.CCCCCCCCC..GGGG', 12: '..DD...DD...STS.' },
    { 6: '.CCCCCCCCC...G..', 7: 'CCCKCCCKCCC..G..', 8: '.CKCKCKCKC..GGG.', 9: '.CCCCCCCCC...G..', 10: '.AAAAAAAAA..GGG.', 11: '.CCCCCCCCC..GGGG', 12: '..DD...DD..SSSS.' },
  ],
}

/** The astronaut has no weight: it drifts, the stars go by. */
export const astronautWhole: Pet = {
  isFree: true,
  colors: {
    C: '#D97757', K: '#1F1A17', G: '#9FD8F5', W: '#EEF3F7', I: '#9FB0C4', Y: '#F5D76E', P: '#B58BE0', R: '#E0484F', B: '#4F8FE0',
  },
  face: [
    '.............PPY',
    '.......I....YPP.',
    '................',
    '...GGGGGGGGG....',
    '..GCCCCCCCCCG...',
    '..GCCKCCCKCCG..Y',
    '..GCCKCCCKCCG...',
    '..GCCCCCCCCCG...',
    '..GCCCCCCCCCG.W.',
    '...WWWRWBBWWW...',
    '..W.WWWWWWW.....',
    '....WW...II..I..',
    '...YII..........',
    '...........W....',
  ],
  left: {},
  right: {},
  shut: { 5: '..GCCCCCCCCCG..Y', 6: '..GCCKKCKKCCG...' },
  glad: { 2: '...GGGGGGGGG....', 3: '..GCCCCCCCCCG...', 4: '..GCCKCCCKCCG...', 5: '..GCKCKCKCKCG..Y', 6: '.WGCCCCCCCCCGW..', 7: '.WGCCCCCCCCCGW..', 8: '..WWWWRWBBWW..W.', 9: '....WWWWWWW.W...', 10: '....WW...WW.....', 11: '....II...II..I..', 12: '...Y............' },
  work: [
    {},
    { 1: '......I.....YPP.', 2: '...GGGGGGGGG....', 3: 'W.GCCCCCCCCCG...', 4: '..GCCCKCCCKCG...', 5: '..GCCCKCCCKCG.Y.', 6: '..GCCCCCCCCCG...', 8: '..WWWWRWBBWW....', 9: '....WWWWWWW.W..I', 10: '....II...WW.....', 11: '.........II.....', 12: '..Y.............', 13: '..........W.....' },
    { 1: '............YPP.', 2: '....GGGGGGGGG...', 3: '...GCCCCCCCCCG.W', 4: '...GCCCKCCCKCG..', 5: '...GCCCKCCCKCG..', 6: '...GCCCCCCCCCG..', 7: '...GCCCCCCCCCG..', 8: '....WWWRWBBWWW..', 9: '...W.WWWWWWW..I.', 10: '.....WW...II....', 11: '.....II....I....', 12: '................', 13: '.........W......' },
    { 1: '....I.......YPP.', 3: '....GGGGGGGGG.W.', 4: '...GCCKCCCKCCG..', 5: '...GCCKCCCKCCG..', 6: '...GCCCCCCCCCG..', 7: '...GCCCCCCCCCG..', 8: '...GCCCCCCCCCG..', 9: '...WWWWRWBBWWI..', 10: '.....WWWWWWW.W..', 11: '.....II...WW....', 12: 'Y.........II....', 13: '................' },
    { 1: '...I........YPP.', 3: '................', 4: '....GGGGGGGGG...', 5: '...GCCCCCCCCCG..', 6: '...GCCKCCCKCCG..', 7: '...GCCKCCCKCCG..', 8: '...GCCCCCCCCCG..', 9: '...GCCCCCCCCCG..', 10: '....WWWRWBBWWW..', 11: '...W.WWWWWWW....', 12: '.....WW...II...Y', 13: '.....IIW........' },
    { 1: '..I.........YPP.', 3: '............W...', 4: '...GGGGGGGGG....', 5: '..GCCCCCCCCCG...', 6: '..GCKCCCKCCCG...', 7: '..GCKCCCKCCCG...', 8: '..GCCCCCCCCCG...', 9: '..GCCCCCCCCCG...', 10: '..WWWWRWBBWW....', 11: '....WWWWWWW.W...', 12: '....II...WW...Y.', 13: '......W..II.....' },
    { 1: '............YPP.', 3: '...........W....', 4: '..GGGGGGGGG.....', 5: '.GCCCCCCCCCG....', 6: '.GCKCCCKCCCG....', 7: '.GCKCCCKCCCG....', 8: '.GCCCCCCCCCG....', 9: '.GCCCCCCCCCG....', 10: '..WWWRWBBWWW....', 11: '.W.WWWWWWW......', 12: '...WW...II......', 13: '...IIW..........' },
    { 1: 'I...........YPP.', 3: '..GGGGGGGGG.....', 4: '.GCCCCCCCCCG....', 5: '.GCCKCCCKCCG....', 6: '.GCCKCCCKCCG....', 7: '.GCCCCCCCCCG....', 8: '.GCCCCCCCCCG....', 9: '.WWWWRWBBWW.....', 10: '...WWWWWWW.W....', 11: '...II.I.WW......', 12: '........II..Y...', 13: '................' },
  ],
}

/** The one with a blaster: an asteroid comes, a shot, and the recoil carries it up. */
export const blasterWhole: Pet = {
  isFree: true,
  colors: {
    C: '#D97757', K: '#1F1A17', G: '#9FD8F5', W: '#EEF3F7', I: '#9FB0C4', Y: '#F5D76E', P: '#8C7B70', R: '#E0484F', B: '#4F8FE0', V: '#5F524A', X: '#5BE36A', L: '#E6FFE0',
  },
  face: [
    '................',
    '.......Y........',
    '............I...',
    '.GGGGGGG........',
    'GCCCCCCCG.....Y.',
    'GCKCCCKCG.......',
    'GCKCCCKCG.......',
    'GCCCCCCCGRRR....',
    'GCCCCCCCGRYRYX..',
    '.WRWBBWWWRR.....',
    '.WWWWWWWWR......',
    '.WW..WW.........',
    '.II..II.........',
    '.I..............',
  ],
  left: {},
  right: {},
  shut: { 5: 'GCCCCCCCG.......', 6: 'GCKKCKKCG.......' },
  glad: { 2: '.GGGGGGG....I...', 3: 'GCCCCCCCG.......', 4: 'GCKCCCKCG.....Y.', 5: 'GKCKCKCKG.......', 6: 'GCCCCCCCGRRR....', 7: 'GCCCCCCCGRYRYX..', 8: '.WRWBBWWWRR.....', 9: '.WWWWWWWWR......', 10: '.WW...WW........', 11: 'II....II........', 12: '................' },
  work: [
    { 5: 'GCCKCCCKG.......', 6: 'GCCKCCCKG.......', 8: 'GCCCCCCCGRYRYX.P', 9: '.WRWBBWWWRR....P' },
    { 0: '..W.............', 5: 'GCCKCCCKG.......', 6: 'GCCKCCCKG.......', 7: 'GCCCCCCCGRRR...P', 8: 'GCCCCCCCGRYRYXPP', 9: '.WRWBBWWWRR...PV', 10: '.WWWWWWWWR.....P', 11: '.WW...WW........', 12: 'II....II...W....', 13: '................' },
    { 0: '.W..............', 1: '......Y.........', 2: '...........I....', 4: 'GCCCCCCCG.......', 5: 'GCCKCCCKG.......', 6: 'GCCKCCCKG.......', 7: 'GCCCCCCCGRRRXX.P', 8: 'GCCCCCCCGRYRYLPP', 9: '.WRWBBWWWRR.XXPV', 10: '.WWWWWWWWR.....P', 12: '.II..II...W.....', 13: 'I...............' },
    { 0: '.W..............', 1: '................', 2: '................', 4: 'GCCCCCCCG....Y..', 5: 'GCCCCCCCG.......', 6: 'GCKKCKKCG...X...', 7: 'GCCCCCCCGRRR.XXX', 8: 'GCCCCCCCGRYRYLLL', 9: '.WRWBBWWWRR..XXX', 10: '.WWWWWWWWR..X.PP', 12: '.II..II...W.....', 13: 'I...............' },
    { 1: '.....Y..........', 2: '.GGGGGGG..I.....', 3: 'GCCCCCCCG.......', 4: 'GCCKCCCKG...Y.X.', 5: 'GCCKCCCKG...X..X', 6: 'GCCCCCCCGRRR.YYY', 7: 'GCCCCCCCGRYRYYLL', 8: '.WRWBBWWWRR..YLL', 9: '.WWWWWWWWR...YLL', 10: '.WW...WW....XYYY', 11: 'II....II.......X', 12: '..............X.', 13: '...............I' },
    { 0: 'W...............', 1: '.GGGGGGG........', 2: 'GCCCCCCCG.I.....', 3: 'GCCKCCCKG.......', 4: 'GCCKCCCKG...Y...', 5: 'GCCCCCCCGRRR.P..', 6: 'GCCCCCCCGRYRYX.P', 7: '.WRWBBWWWRR...Y.', 8: '.WWWWWWWWR..P..X', 9: '.WW..WW......YYP', 10: '.II..II.........', 11: '............P.P.', 12: '.........W......', 13: '................' },
    { 0: '...............W', 1: '.GGGGGGG........', 2: 'GCCCCCCCGI......', 3: 'GCKCCCKCG.......', 4: 'GKCKCKCKG...P..P', 5: 'GCCCCCCCGRRR....', 6: 'GCCCCCCCGRYRIX..', 7: '.WRWBBWWWRR.....', 8: '.WWWWWWWWR......', 9: '.WW...WW........', 10: 'II....II........', 11: '................', 12: '........W......P', 13: '............P.I.' },
    { 0: '...............W', 1: '................', 2: '.GGGGGGG........', 3: 'GCCCCCCCG.......', 4: 'GCKCCCKCG..Y....', 5: 'GKCKCKCKG.......', 6: 'GCCCCCCCGRRR....', 7: 'GCCCCCCCGRYRYX..', 8: '.WRWBBWWWRR.....', 9: '.WWWWWWWWR......', 10: '.WW..WW.........', 11: '.II..II.........', 12: '........W.......', 13: '..............I.' },
  ],
}

/** The one on the beach naps and sips, until the tide comes for its feet. */
export const beachWhole: Pet = {
  isFree: true,
  colors: {
    C: '#D97757', D: '#B65C40', K: '#1F1A17', R: '#E0484F', F: '#FFF6E6', Y: '#F5D76E', U: '#2F7FB8', L: '#7CC4EE', N: '#E8CF9A', M: '#C3CCD4', B: '#3FB59B', W: '#9A6B47', G: '#39405E', O: '#F2A134',
  },
  face: [
    '....RRFFRR...YYY',
    '..FFRRFFRRFF..YY',
    '.RFFRRFFRRFFR..Y',
    '......M.........',
    '......M.........',
    'BCCCCCCCCC......',
    'BCGGGGGGGC..F...',
    'BCGGGCGGGCUOOUUU',
    'BCCCCCCCCCCOOUUU',
    'BCCCCCCCCCUUUDUU',
    'BCCCCCCCCCDDDUUL',
    'BBBBBBBBBBBBBBUU',
    'NWNNNNNNNNNNWNNN',
    'NNNNNNNNNNNNNNNN',
  ],
  left: {},
  right: {},
  shut: {},
  glad: { 4: '......M......F..', 5: 'BCGGGGGGGC...FF.', 6: 'BCCCCCCCCC..FWW.', 7: 'BCCKCCCKCCUOOUUU', 8: 'BCKCKCKCKCCOODLU', 9: 'BCCCCCCCCCDDDUUU', 10: 'BCCCCCCCCCULUUUU' },
  work: [
    { 4: '......M........F', 5: 'BCCCCCCCCC.....F', 6: 'BCGGGGGGGC..F.WW' },
    { 4: '......M.......F.', 5: 'BCCCCCCCCC....FF', 6: 'BCGGGGGGGC...WWW', 7: 'BCGGGCGGGFUUUUUU', 8: 'BCCCCCCCOOUUUULU', 9: 'BCCCCCCCOOCUUDUU', 10: 'BCCCCCCCCCDDDUUU' },
    { 4: '......M......F..', 5: 'BCCCCCCCCC...FF.', 6: 'BCGGGGGGGC..WWW.', 7: 'BCGGGCGGGFUUUUUU', 8: 'BCCCCCCCOOUUUUUU', 9: 'BCCCCCCCOOCUUDUU', 10: 'BCCCCCCCCCDDDLUU' },
    { 4: '......M.....F...', 5: 'BCCCCCCCCC..FF..', 6: 'BCGGGGGGGC.WFW..' },
    { 8: 'BCCCCCCCCCCOOULU', 10: 'BCCCCCCCCCDDDUUU', 12: 'NWNNNNNNNNNNWLUU', 13: 'NNNNNNNNNNNLLUUU' },
    { 10: 'BCCCCCCCCCDDDLUU', 12: 'NWNNNNNNNNLUUUUU', 13: 'NNNNNNNNLUUULUUU' },
    { 5: 'BCGGGGGGGC......', 6: 'BCCCCCCCCC..F...', 7: 'BCCCCCCCCCUOOUUU', 8: 'BCCKCCCKCCCOODUU', 9: 'BCCKCCCKCCDDDUUU', 10: 'BCCCCCCCCCUUUUUL', 12: 'NWNNNNNLUUUUUUUU', 13: 'NNNNNLUUUUUULUUU' },
    { 5: 'BCGGGGGGGC......', 6: 'BCCCCCCCCC..F...', 7: 'BCCKCCCKCCUOOUUU', 8: 'BCKCKCKCKCCOODLU', 9: 'BCCCCCCCCCDDDUUU', 10: 'BCCCCCCCCCULUUUU', 12: 'NWNNNNNNNNNNLUUU', 13: 'NNNNNNNNNNLULUUU' },
  ],
}

/** The detective follows the prints, lens in hand, and finds a bug. */
export const detectiveWhole: Pet = {
  isFree: true,
  colors: {
    C: '#D97757', D: '#B65C40', K: '#1F1A17', H: '#7A5836', T: '#C49A62', F: '#FFF6E6', Y: '#E9C25A', L: '#BFE6F2', W: '#5B3A22', P: '#8E8078', R: '#E0484F',
  },
  face: [
    '................',
    '....WWW.........',
    '...THHTT........',
    '..HHTTHHT.......',
    '..TTHHTTH.......',
    'HHHHHHHHHHH.YYY.',
    '.CCCCCCCCC.YFLLY',
    '.CCKCCCKCC.YLLLY',
    '.CCKCCCKCC.YLLLY',
    'CCCCCCCCCCCWYYY.',
    '.HTTHFTTHH......',
    '.THHTTHHTT......',
    '..DD...DD.......',
    '................',
  ],
  left: {},
  right: {},
  shut: { 7: '.CCCCCCCCC.YLLLY', 8: '.CCKKCKKCC.YLLLY' },
  glad: { 0: '....WWW.........', 1: '...HTTHH....YYY.', 2: '..TTHHTTH..YLKLY', 3: '..HHTTHHT..YRKRY', 4: 'HHHHHHHHHHHYRKRY', 5: '...........WYYY.', 6: '.CCCCCCCCCC.....', 7: '.CCKCCCKCC......', 8: '.CKCKCKCKC......', 9: 'CCCCCCCCCC......' },
  work: [
    { 7: '.CCCKCCCKC.YLLLY', 8: '.CCCKCCCKC.YLLLY', 13: '..............PP' },
    { 7: '.CCCCCCCCC.YLLLY', 9: 'CCCKCCCKCCCWYYY.', 12: '.D.D..D.D.......', 13: '..........PP..PP' },
    { 7: '.CCCKCCCKC.YLLLY', 8: '.CCCKCCCKC.YLLLY', 13: '......PP..PP..PP' },
    { 5: 'HHHHHHHHHHH.....', 6: '.CCCCCYYYC......', 7: '.CCKCYFKKY......', 8: '.CCKCYFKKY......', 9: 'CCCCCYFKKY......', 10: '.HTTHFYYYWC.....', 13: '......PP..PP..PP' },
    { 5: 'HHHHHHHHHHH.....', 6: '.CCCCCYYYC......', 7: '.CCKCYFKKY......', 8: '.CCKCYFKKY......', 9: 'CCCCCYFKKY......', 10: '.HTTHFYYYWC.....', 11: '.THHTTHHTT...P..', 12: '..DD...DD....RR.', 13: '......PP..PP..PP' },
    { 5: 'HHHHHHHHHHH.....', 6: '.CCCCCCCCC......', 7: '.CCCKCCCKC......', 8: '.CCCKCCCKCCWYYY.', 9: 'CCCCCCCCCC.YLKLY', 10: '.HTTHFTTHH.YRKRY', 11: '.THHTTHHTT.YRKRY', 12: '..DD...DD...YYY.', 13: '..............PP' },
    { 5: 'HHHHHHHHHHH.....', 6: '.CCCCCCCCC......', 7: '.CCCCCCCCC......', 8: '.CCKCCCKCCCWYYY.', 9: 'CCCKCCCKCC.YLKLY', 10: '.HTTHFTTHH.YRKRY', 11: '.THHTTHHTT.YRKRY', 12: '.D.D..D.D...YYY.' },
    { 0: '....WWW.........', 1: '...HTTHH....YYY.', 2: '..TTHHTTH..YLKLY', 3: '..HHTTHHT..YRKRY', 4: 'HHHHHHHHHHHYRKRY', 5: '...........WYYY.', 6: '.CCCCCCCCCC.....', 7: '.CCKCCCKCC......', 8: '.CKCKCKCKC......', 9: 'CCCCCCCCCC......' },
  ],
}

/** The one with a laptop types, meets an error, mends it and has a green tick. */
export const coderWhole: Pet = {
  isFree: true,
  colors: {
    C: '#D97757', D: '#B65C40', K: '#1F1A17', B: '#3FB59B', H: '#66737E', M: '#C3CCD4', Q: '#8592A1', N: '#2F4270', W: '#9A6B47', V: '#6E4A30', P: '#EE7FA0', L: '#7CC4EE', Y: '#F5D76E', F: '#FFF6E6', R: '#E0484F', G: '#3FA65C',
  },
  face: [
    '................',
    '................',
    '................',
    '................',
    '.HHHHHHH..MMMMMM',
    'HCCCCCCCH.PPNNNN',
    'BCKCCCKCB.NLLLNN',
    'BCKCCCKCB.NYYYYN',
    'BCCCCCCCBCNNNNNN',
    'CCCCCCCCCQQQQQQQ',
    'CCCCCCCCCWWWWWWW',
    '.DVVVVVD..V...V.',
    '....V..D..V...V.',
    '..VVVVV...V...V.',
  ],
  left: {},
  right: {},
  shut: { 6: 'BCCCCCCCB.NLLLNN', 7: 'BCKKCKKCB.NYYYYN' },
  glad: { 3: '.HHHHHHH........', 4: 'HCCCCCCCHCMMMMMM', 5: 'BCKCCCKCB.GGGGFG', 6: 'BKCKCKCKB.GGGFGG', 7: 'BCCCCCCCB.FGFGGG', 8: 'CCCCCCCCC.GFGGGG', 10: '.D.....D.WWWWWWW', 11: '.VVVVVVD..V...V.', 12: '....V.....V...V.' },
  work: [
    { 6: 'BCKCCCKCB.NNNNNN', 7: 'BCKCCCKCB.NNNNNN' },
    { 6: 'BCCCCCCCB.NLLLNN', 7: 'BCKCCCKCB.NNNNNN', 8: 'BCKCCCKCB.NNNNNN', 9: 'CCCCCCCCCCQQQQQQ', 12: '.D..V.....V...V.' },
    {},
    { 6: 'BCCCCCCCB.NLLLNN', 8: 'BCKCCCKCB.FFFNNN', 9: 'CCCCCCCCCCQQQQQQ', 12: '.D..V.....V...V.' },
    { 5: 'HCCCCCCCH.RFRRFR', 6: 'BCKCCCKCB.RRRRRR', 7: 'BCKCCCKCBCRRFFRR', 8: 'BCCCCCCCB.RFRRFR' },
    { 5: 'HCCCCCCCH.RFRRFR', 6: 'BCCCCCCCB.RRRRRR', 7: 'BCKKCKKCBCRRFFRR', 8: 'BCCCCCCCB.RFRRFR' },
    { 6: 'BCCCCCCCB.NLLLNN', 8: 'BCKCCCKCB.FFFNNN', 9: 'CCCCCCCCCCQQQQQQ', 12: '.D..V.....V...V.' },
    { 3: '.HHHHHHH........', 4: 'HCCCCCCCHCMMMMMM', 5: 'BCKCCCKCB.GGGGFG', 6: 'BKCKCKCKB.GGGFGG', 7: 'BCCCCCCCB.FGFGGG', 8: 'CCCCCCCCC.GFGGGG', 10: '.D.....D.WWWWWWW', 11: '.VVVVVVD..V...V.', 12: '....V.....V...V.' },
  ],
}

/** The cowboy, close, with a straw. */
export const cowboy: Pet = {
  colors: {
    C: '#D97757', K: '#1F1A17', H: '#9A6A3C', B: '#5F3D22', R: '#D0454C', F: '#FFF6E6', Y: '#E3C27A',
  },
  face: [
    '....HHH..HHH....',
    '...HHHHHHHHHH...',
    'H..BBBBBBBBBB..H',
    'HHHHHHHHHHHHHHHH',
    '.CCCCCCCCCCCCCC.',
    '.CCCCCCCCCCCCCC.',
    '.CCCKKCCCCKKCCC.',
    '.CCCKKCCCCKKCCC.',
    '.CCCKKCCCCKKCCC.',
    '.CCCKKCCCCKKCCC.',
    '.CCCCCCCCCYYYYC.',
    '.RRFRRRRRRRRFRR.',
    '.CCCCRRFRRRCCCC.',
    '.CCCCCCRRCCCCCC.',
  ],
  left: { 6: '.CCKKCCCCKKCCCC.', 7: '.CCKKCCCCKKCCCC.', 8: '.CCKKCCCCKKCCCC.', 9: '.CCKKCCCCKKCCCC.' },
  right: { 6: '.CCCCKKCCCCKKCC.', 7: '.CCCCKKCCCCKKCC.', 8: '.CCCCKKCCCCKKCC.', 9: '.CCCCKKCCCCKKCC.' },
  shut: { 6: '.CCCCCCCCCCCCCC.', 7: '.CCCCCCCCCCCCCC.', 8: '.CCCCCCCCCCCCCC.', 9: '.CCKKKKCCKKKKCC.' },
  glad: { 2: '...BBBBBBBBBB...', 6: '.CCCCCCCCCCCCCC.', 8: '.CCKCCKCCKCCKCC.', 9: '.CCKCCKCCKCCKCC.', 10: '.CCCCCCCCCCYYYY.' },
  work: [
    {},
    { 10: '.CCCCCCCCCCYYYY.' },
  ],
}

/** The angler, close, with the catch. */
export const angler: Pet = {
  colors: {
    C: '#D97757', K: '#1F1A17', Y: '#E8CB7B', R: '#D0454C', L: '#7CC4EE', F: '#F4FAFF', S: '#8FD0C6',
  },
  face: [
    '....YYYYYYYY....',
    '...YYYYYYYYLY...',
    '...RRRRRRRFRR...',
    'YYYYYYYYYYYYYYYY',
    '.CCCCCCCCCCCCCC.',
    '.CCCCCCCCCCCCCC.',
    '.CCCKKCCCCKKCCC.',
    '.CCCKKCCCCKKCCC.',
    '.CCCKKCCCCKKCCC.',
    '.CCCKKCCCCKKCCC.',
    '.CCCCCCCCCCCCCC.',
    '.CCCCCSSSSCSCCC.',
    '.CCCCSKSSSSSCCC.',
    '.CCCCCSSSSCSCCC.',
  ],
  left: { 6: '.CCKKCCCCKKCCCC.', 7: '.CCKKCCCCKKCCCC.', 8: '.CCKKCCCCKKCCCC.', 9: '.CCKKCCCCKKCCCC.' },
  right: { 6: '.CCCCKKCCCCKKCC.', 7: '.CCCCKKCCCCKKCC.', 8: '.CCCCKKCCCCKKCC.', 9: '.CCCCKKCCCCKKCC.' },
  shut: { 6: '.CCCCCCCCCCCCCC.', 7: '.CCCCCCCCCCCCCC.', 8: '.CCCCCCCCCCCCCC.', 9: '.CCKKKKCCKKKKCC.' },
  glad: { 1: '...YYYYYYYYYY...', 2: '...RRRRRRRFLR...', 6: '.CCCCCCCCCCCCCC.', 8: '.CCKCCKCCKCCKCC.', 9: '.CCKCCKCCKCCKCC.', 10: '.CCCCCSSSSCSCCC.', 11: '.CCCCSKSSSSSCCC.', 12: '.CCCCCSSSSCSCCC.', 13: '.CCCCCCCCCCCCCC.' },
  work: [
    {},
    { 1: '...YYYYYYYYYY...', 2: '...RRRRRRRFLR...', 10: '.CCCCCSSSSCSCCC.', 11: '.CCCCSKSSSSSCCC.', 12: '.CCCCCSSSSCSCCC.', 13: '.CCCCCCCCCCCCCC.' },
  ],
}

/** The lifter, close, the bar on the chest. */
export const lifter: Pet = {
  colors: {
    C: '#D97757', D: '#B65C40', K: '#1F1A17', R: '#E0484F', M: '#C3CCD4', P: '#5D6B7C', F: '#FFF6E6',
  },
  face: [
    '................',
    '................',
    '.CCCCCCCCCCCCCC.',
    '.RRRRRRRRRRRRRR.',
    '.FFFFFFFFFFFFFF.',
    '.CCCKKCCCCKKCCC.',
    '.CCCKKCCCCKKCCC.',
    '.CCCKKCCCCKKCCC.',
    '.CCCKKCCCCKKCCC.',
    '.CCCCCCCCCCCCCC.',
    'PCCCCCCCCCCCCCCP',
    'PCCCCCCCCCCCCCCP',
    'PMMMDDMMMMDDMMMP',
    'PCCCCCCCCCCCCCCP',
  ],
  left: { 5: '.CCKKCCCCKKCCCC.', 6: '.CCKKCCCCKKCCCC.', 7: '.CCKKCCCCKKCCCC.', 8: '.CCKKCCCCKKCCCC.' },
  right: { 5: '.CCCCKKCCCCKKCC.', 6: '.CCCCKKCCCCKKCC.', 7: '.CCCCKKCCCCKKCC.', 8: '.CCCCKKCCCCKKCC.' },
  shut: { 5: '.CCCCCCCCCCCCCC.', 6: '.CCCCCCCCCCCCCC.', 7: '.CCCCCCCCCCCCCC.', 8: '.CCKKKKCCKKKKCC.' },
  glad: { 5: '.CCCCCCCCCCCCCC.', 7: '.CCKCCKCCKCCKCC.', 8: '.CCKCCKCCKCCKCC.', 9: 'PCCCCCCCCCCCCCCP', 11: 'PMMMDDMMMMDDMMMP', 12: 'PCCCCCCCCCCCCCCP' },
  work: [
    {},
    { 9: 'PCCCCCCCCCCCCCCP', 11: 'PMMMDDMMMMDDMMMP', 12: 'PCCCCCCCCCCCCCCP' },
  ],
}

/** The builder, close; the carrot is tried on. */
export const builder: Pet = {
  colors: {
    C: '#D97757', K: '#1F1A17', S: '#EAF3FA', G: '#4F9A5B', E: '#F1E7D3', F: '#FFF6E6', O: '#F2B134',
  },
  face: [
    '.......FF.......',
    '...GGGGGGGGGG...',
    '..GGGGGGGGGGGG..',
    '.EEEEEEEEEEEEEE.',
    '.CCCCCCCCCCCCCC.',
    '.CCCCCCCCCCCCCC.',
    '.CCCKKCCCCKKCCC.',
    '.CCCKKCCCCKKCCC.',
    '.CCCKKCCCCKKCCC.',
    '.CCCKKCCCCKKCCC.',
    '.CCCCCCCCCCCCCC.',
    '.GGGGGGGGGGGGGG.',
    '.CCCCCCCCCGGGCC.',
    '.CCCCCCCCCGGGCC.',
  ],
  left: { 6: '.CCKKCCCCKKCCCC.', 7: '.CCKKCCCCKKCCCC.', 8: '.CCKKCCCCKKCCCC.', 9: '.CCKKCCCCKKCCCC.' },
  right: { 6: '.CCCCKKCCCCKKCC.', 7: '.CCCCKKCCCCKKCC.', 8: '.CCCCKKCCCCKKCC.', 9: '.CCCCKKCCCCKKCC.' },
  shut: { 6: '.CCCCCCCCCCCCCC.', 7: '.CCCCCCCCCCCCCC.', 8: '.CCCCCCCCCCCCCC.', 9: '.CCKKKKCCKKKKCC.' },
  glad: { 6: '.CCCCCCCCCCCCCC.', 8: '.CCKCCKCCKCCKCC.', 9: '.CCKCCKCCKCCKCC.', 10: '.CCCCCOOOCCCCCC.' },
  work: [
    { 1: 'S..GGGGGGGGGG...', 4: '.CCCCCCCCCCCCCCS' },
    { 4: 'SCCCCCCCCCCCCCC.', 10: '.CCCCCOOOCCCCCC.', 11: '.GGGGGGGGGGGGGGS' },
  ],
}

/** The thrower, close, with a snowball ready. */
export const thrower: Pet = {
  colors: {
    C: '#D97757', K: '#1F1A17', S: '#EAF3FA', F: '#FFF6E6', B: '#3F74C9', A: '#9CC2F2',
  },
  face: [
    '.......FF.......',
    '...BBBBBBBBBB...',
    '..BBBBBBBBBBBB..',
    '.AAAAAAAAAAAAAA.',
    '.CCCCCCCCCCCCCC.',
    '.CCCCCCCCCCCCCC.',
    '.CCCKKCCCCKKCCC.',
    '.CCCKKCCCCKKCCC.',
    '.CCCKKCCCCKKCCC.',
    '.CCCKKCCCCKKCCC.',
    '.CCCCCCCCCCCCCC.',
    '.AAAAAAAAAAAAAA.',
    '.CCCCCCCCCAAACC.',
    '.CCCCCCCCCAAACC.',
  ],
  left: { 6: '.CCKKCCCCKKCCCC.', 7: '.CCKKCCCCKKCCCC.', 8: '.CCKKCCCCKKCCCC.', 9: '.CCKKCCCCKKCCCC.' },
  right: { 6: '.CCCCKKCCCCKKCC.', 7: '.CCCCKKCCCCKKCC.', 8: '.CCCCKKCCCCKKCC.', 9: '.CCCCKKCCCCKKCC.' },
  shut: { 6: '.CCCCCCCCCCCCCC.', 7: '.CCCCCCCCCCCCCC.', 8: '.CCCCCCCCCCCCCC.', 9: '.CCKKKKCCKKKKCC.' },
  glad: { 6: '.CCCCCCCCCCCCCC.', 8: '.CCKCCKCCKCCKCC.', 9: '.CCKCCKCCKCCKCC.', 10: '.CSSCCCCCCCCCCC.', 11: '.SSSSAAAAAAAAAA.', 12: '.SSSSCCCCCAAACC.', 13: '.SSSSCCCCCAAACC.' },
  work: [
    {},
    { 10: '.CSSCCCCCCCCCCC.', 11: '.SSSSAAAAAAAAAA.', 12: '.SSSSCCCCCAAACC.', 13: '.SSSSCCCCCAAACC.' },
  ],
}

/** The astronaut, close, in a helmet. */
export const astronaut: Pet = {
  colors: {
    C: '#D97757', K: '#1F1A17', G: '#9FD8F5', W: '#EEF3F7', I: '#9FB0C4', Y: '#F5D76E', R: '#E0484F', B: '#4F8FE0',
  },
  face: [
    '....GGGGGGGG..Y.',
    '...G........G..Y',
    '..GCCCCCCCCWCG..',
    'WG.CCCCCCCCCW.G.',
    '.GCCKKCCCCKKCCG.',
    '.GCCKKCCCCKKCCG.',
    '.GCCKKCCCCKKCCG.',
    '.GCCKKCCCCKKCCG.',
    '.GCCCCCCCCCCCCG.',
    'WGCCCCCCCCCCCCG.',
    '..GGGGGGGGGGGG..',
    '.WWWWWWWWWWWWWW.',
    '.WWWYWWWWBBBWWW.',
    '.IIIIIIIIIIIIII.',
  ],
  left: { 4: '.GCKKCCCCKKCCCG.', 5: '.GCKKCCCCKKCCCG.', 6: '.GCKKCCCCKKCCCG.', 7: '.GCKKCCCCKKCCCG.' },
  right: { 4: '.GCCCKKCCCCKKCG.', 5: '.GCCCKKCCCCKKCG.', 6: '.GCCCKKCCCCKKCG.', 7: '.GCCCKKCCCCKKCG.' },
  shut: { 4: '.GCCCCCCCCCCCCG.', 5: '.GCCCCCCCCCCCCG.', 6: '.GCCCCCCCCCCCCG.', 7: '.GCKKKKCCKKKKCG.' },
  glad: { 4: '.GCCCCCCCCCCCCG.', 6: '.GCKCCKCCKCCKCG.', 7: '.GCKCCKCCKCCKCG.' },
  work: [
    {},
    { 0: 'W...GGGGGGGG....', 8: '.GCCCCCCCCCCCCGY', 9: '.GCCCCCCCCCCCCG.', 12: '.WWWRWWWWBBBWWW.' },
    { 0: 'W...GGGGGGGG..Y.', 1: '...G........G...', 3: '.G.CCCCCCCCCW.G.', 8: '.GCCCCCCCCCCCCGY' },
  ],
}

/** The one with a blaster, close. */
export const blaster: Pet = {
  colors: {
    C: '#D97757', K: '#1F1A17', G: '#9FD8F5', W: '#EEF3F7', I: '#9FB0C4', Y: '#F5D76E', R: '#E0484F', B: '#4F8FE0', X: '#5BE36A', L: '#E6FFE0',
  },
  face: [
    '....GGGGGGGG..Y.',
    '...G........G..Y',
    '..GCCCCCCCCWCG..',
    'WG.CCCCCCCCCW.G.',
    '.GCCKKCCCCKKCCG.',
    '.GCCKKCCCCKKCCG.',
    '.GCCKKCCCCKKCCG.',
    '.GCCKKCCCCKKCCG.',
    '.GCCCCCCCCCCCCG.',
    'WGCCCCCCCCCCCCG.',
    '..GGGGRRRRRRGG..',
    '.WWWXRYRYRRRRWW.',
    '.WWWYWWWWBRRRWW.',
    '.IIIIIIIIIIRRII.',
  ],
  left: { 4: '.GCKKCCCCKKCCCG.', 5: '.GCKKCCCCKKCCCG.', 6: '.GCKKCCCCKKCCCG.', 7: '.GCKKCCCCKKCCCG.' },
  right: { 4: '.GCCCKKCCCCKKCG.', 5: '.GCCCKKCCCCKKCG.', 6: '.GCCCKKCCCCKKCG.', 7: '.GCCCKKCCCCKKCG.' },
  shut: { 4: '.GCCCCCCCCCCCCG.', 5: '.GCCCCCCCCCCCCG.', 6: '.GCCCCCCCCCCCCG.', 7: '.GCKKKKCCKKKKCG.' },
  glad: { 4: '.GCCCCCCCCCCCCG.', 6: '.GCKCCKCCKCCKCG.', 7: '.GCKCCKCCKCCKCG.', 10: 'XXXXXGRRRRRRGG..', 11: 'LLLLLRYRYRRRRWW.', 12: 'XXXXXWWWWBRRRWW.' },
  work: [
    {},
    { 0: 'W...GGGGGGGG....', 8: '.GCCCCCCCCCCCCGY', 9: '.GCCCCCCCCCCCCG.', 12: '.WWWRWWWWBRRRWW.' },
    { 0: 'W...GGGGGGGG..Y.', 1: '...G........G...', 3: '.G.CCCCCCCCCW.G.', 8: '.GCCCCCCCCCCCCGY', 10: 'XXXXXGRRRRRRGG..', 11: 'LLLLLRYRYRRRRWW.', 12: 'XXXXXWWWWBRRRWW.' },
  ],
}

/** The one on the beach, close, in dark glasses. */
export const beach: Pet = {
  isFree: true,
  colors: {
    C: '#D97757', D: '#B65C40', K: '#1F1A17', R: '#E0484F', F: '#FFF6E6', N: '#E8CF9A', M: '#C3CCD4', G: '#39405E', O: '#F2A134',
  },
  face: [
    '...FRRFFRRFFR...',
    '.RFFRRFFRRFFRRF.',
    'RRFFRRFFRRFFRRFF',
    '.CCCCCCCCCCCCCC.',
    '.CCCCCCCCCCCCCC.',
    '.GGGGGGGGGGGGGG.',
    '.CGGGGGCCGGGGGC.',
    '.CGGGGGCCGGGGGC.',
    '.CGGGGGCCGGGGGC.',
    '.CGGGGGCCGGGGGC.',
    '.CCCCCCCRCCCCCC.',
    '.CCCCCCCCRFFFCC.',
    '.CCCCCCCCOOOODC.',
    'NNNNNNNNNNNNNNNN',
  ],
  left: {},
  right: {},
  shut: {},
  glad: { 4: '.GGGGGGGGGGGGGG.', 5: '.CCCCCCCCCCCCCC.', 6: '.CCCCCCCCCCCCCC.', 7: '.CCCKKCCCCKKCCC.', 8: '.CCKCCKCCKCCKCC.', 9: '.CCKCCKCRKCCKCC.', 10: '.CCCCCCCCRFFFCC.', 11: '.CCCCCCCCOOOODC.' },
  work: [
    {},
    { 6: '.CGGMGGCCGGMGGC.', 7: '.CGMGGGCCGMGGGC.' },
    { 6: '.CGGGMGCCGGGMGC.', 7: '.CGGMGGCCGGMGGC.' },
    { 9: '.CGGGGGCRGGGGGC.', 10: '.CCCCCCCCRFFFCC.', 11: '.CCCCCCCCOOOODC.' },
  ],
}

/** The detective, close, an eye behind the lens. */
export const detective: Pet = {
  isFree: true,
  colors: {
    C: '#D97757', K: '#1F1A17', H: '#7A5836', T: '#C49A62', F: '#FFF6E6', Y: '#E9C25A', L: '#BFE6F2', W: '#5B3A22',
  },
  face: [
    '......WWWW......',
    '...HTTHHTTHHT...',
    '..TTHHTTHHTTHH..',
    'HHHHHHHHHHHHHHHH',
    '.CCCCCCCCYYYYCC.',
    '.CCCCCCCYFFFFYC.',
    '.CCCKKCCYFKKKYC.',
    '.CCCKKCCYFKKKYC.',
    '.CCCKKCCYFKKKYC.',
    '.CCCKKCCYFKKKYC.',
    '.CCCCCCCYFFFFYC.',
    '.CCCCCCCCYYYYWC.',
    '.HTTHHTFFHTTHHW.',
    '.THHTTHHTTHHTTHW',
  ],
  left: {},
  right: {},
  shut: { 6: '.CCCCCCCYFFFFYC.', 7: '.CCCCCCCYFFFFYC.', 8: '.CCCCCCCYFFFFYC.', 9: '.CCKKKKCYKKKKYC.' },
  glad: { 6: '.CCCCCCCYFKKFYC.', 7: '.CCCKKCCYKFFKYC.', 8: '.CCKCCKCYKFFKYC.', 9: '.CCKCCKCYKFFKYC.' },
  work: [
    { 6: '.CCKKCCCYKKKFYC.', 7: '.CCKKCCCYKKKFYC.', 8: '.CCKKCCCYKKKFYC.', 9: '.CCKKCCCYKKKFYC.' },
    { 5: '.CCCCCCCYLLFFYC.', 6: '.CCKKCCCYLKKFYC.', 7: '.CCKKCCCYKKKFYC.', 8: '.CCKKCCCYKKKFYC.', 9: '.CCKKCCCYKKKFYC.' },
    { 6: '.CCCCKKCYFKKKYC.', 7: '.CCCCKKCYFKKKYC.', 8: '.CCCCKKCYFKKKYC.', 9: '.CCCCKKCYFKKKYC.' },
    { 5: '.CCCCCCCYFFFLYC.', 6: '.CCCCKKCYFKKKYC.', 7: '.CCCCKKCYFKKKYC.', 8: '.CCCCKKCYFKKKYC.', 9: '.CCCCKKCYFKKKYC.', 10: '.CCCCCCCYFFLLYC.' },
  ],
}

/** The one with a laptop, close, behind the lid. */
export const coder: Pet = {
  colors: {
    C: '#D97757', K: '#1F1A17', B: '#3FB59B', H: '#66737E', M: '#C3CCD4', Q: '#8592A1', G: '#3FA65C', E: '#F0A98C',
  },
  face: [
    '................',
    '..HHHHHHHHHHHH..',
    '.HCCCCCCCCCCCCH.',
    '.HCCCCCCCCCCCCH.',
    'BBCCCCCCCCCCCCBB',
    'BBCCKKCCCCKKCCBB',
    'BBCCKKCCCCKKCCBB',
    'BBCCKKCCCCKKCCBB',
    'BBCCKKCCCCKKCCBB',
    '.CCCCCCCCCCCCCC.',
    '.CQQQQQQQQQQQQC.',
    '.CMMMMMCCMMMMMC.',
    '.CMMMMMCCMMMMMC.',
    '.CMMMMMMMMMMMMC.',
  ],
  left: { 5: 'BBCKKCCCCKKCCCBB', 6: 'BBCKKCCCCKKCCCBB', 7: 'BBCKKCCCCKKCCCBB', 8: 'BBCKKCCCCKKCCCBB' },
  right: { 5: 'BBCCCKKCCCCKKCBB', 6: 'BBCCCKKCCCCKKCBB', 7: 'BBCCCKKCCCCKKCBB', 8: 'BBCCCKKCCCCKKCBB' },
  shut: { 5: 'BBCCCCCCCCCCCCBB', 6: 'BBCCCCCCCCCCCCBB', 7: 'BBCCCCCCCCCCCCBB', 8: 'BBCKKKKCCKKKKCBB' },
  glad: { 5: 'BBCCCCCCCCCCCCBB', 7: 'BBCKCCKCCKCCKCBB', 8: 'BBCKCCKCCKCCKCBB', 11: '.CMMMMMGGMMMMMC.', 12: '.CMMMMMGGMMMMMC.' },
  work: [
    { 9: '.CCEEEEEEEEEECC.' },
    { 9: '.CCCEEEEEEEECCC.' },
  ],
}
