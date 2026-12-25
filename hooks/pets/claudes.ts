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
