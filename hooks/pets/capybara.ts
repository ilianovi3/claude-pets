import type { Pet } from './pet'

/** The capybara, close: water to the chin, a maple leaf on its head. */
export const capybara: Pet = {
  colors: {
    O: '#B98252', S: '#8C5C38', D: '#6B4229', M: '#D3A273', N: '#5B3A2B', K: '#17110F', P: '#E8948A', T: '#E8798A', R: '#DB4A32', Q: '#F6B65A', U: '#3E9FB0', L: '#A5DFE4', G: '#7C848C', H: '#A3ABB2', Y: '#F7CE46', W: '#C9D8DE',
  },
  face: [
    '.........Q......',
    '..SS..RRQRR..SS.',
    '..SDORRRQRRRODS.',
    '..OOORORRROROOO.',
    '..OOOOOOOOOOOOO.',
    '..OOKKOOOOOKKOO.',
    '..OOKKOOOOOKKOO.',
    '..OOKKOOOOOKKOO.',
    '..PPPMMMMMMMPPP.',
    '..OOOMNNNNNMOOO.',
    '..OOOMMNNNMMOOO.',
    '..SOOMMMNMMMOOS.',
    'UUUULLUUUUUULLUU',
    'ULLUUUUULLUUUUUL',
  ],
  left: { 5: '..OKKOOOOOKKOOO.', 6: '..OKKOOOOOKKOOO.', 7: '..OKKOOOOOKKOOO.' },
  right: { 5: '..OOOKKOOOOOKKO.', 6: '..OOOKKOOOOOKKO.', 7: '..OOOKKOOOOOKKO.' },
  shut: { 5: '..OOOOOOOOOOOOO.', 6: '..OOOOOOOOOOOOO.', 7: '..OOKKKOOOKKKOO.' },
  glad: { 5: '..OOOOOOOOOOOOO.', 7: '..OKOOKOOOKOOKO.', 11: '..SOOMMNTNMMOOS.' },
  work: [
    {},
    { 12: 'UULLUUUUUULLUUUU', 13: 'UUUULLUUUUUULLUU' },
    { 11: 'YYSOOMMMNMMMOOS.', 12: 'YYUULLUUUUUULLUU' },
    { 11: 'YYSOOMMMNMMMOOS.', 12: 'YYLLUUUUUULLUUUU', 13: 'UUUULLUUUUUULLUU' },
  ],
}

/** The capybara in a hot spring: a maple leaf comes down on its head, and it sinks to its eyes. */
export const capybaraWhole: Pet = {
  isFree: true,
  colors: {
    O: '#B98252', S: '#8C5C38', D: '#6B4229', M: '#D3A273', N: '#5B3A2B', K: '#17110F', P: '#E8948A', T: '#E8798A', R: '#DB4A32', Q: '#F6B65A', U: '#3E9FB0', L: '#A5DFE4', G: '#7C848C', H: '#A3ABB2', Y: '#F7CE46', W: '#C9D8DE',
  },
  face: [
    '................',
    '.........Q......',
    '......RRQRR...W.',
    '.W.SSRRRQRRRSS..',
    '...ODRORRRORDO.W',
    '..WOOOOOOOOOOO..',
    '...OOKOOOOOKOOW.',
    '.W.OOKOOOOOKOO..',
    '...PPMMMMMMMPP..',
    '...OOMNNNNNMOO..',
    '.YYOOMMMNMMMOO..',
    'UYYULUUULUUULUUH',
    'HUUUUUUUUUUUUUUG',
    'GGGHHGGGGHGGHGGG',
  ],
  left: {},
  right: {},
  shut: { 6: '...OOOOOOOOOOOW.', 7: '.W.OOKKOOOKKOO..' },
  glad: { 1: '.........Q.....W', 2: '..W...RRQRR.....', 3: '...SSRRRQRRRSSW.', 4: '.W.ODRORRRORDO..', 5: '...OOOOOOOOOOO.W', 6: '..WOOKOOOOOKOO..', 7: '...OKOKOOOKOKO..', 10: '...OOMMNTNMMOO..', 11: 'UYYUUUUUUUUUUUUH', 12: 'HYYLUUULUUULUUUG' },
  work: [
    { 1: '................', 2: '..............W.', 3: '.W.SS.......SS..', 4: '...ODOOOOOOODO.W' },
    { 0: '..............Q.', 1: '...........RRQRR', 2: '..W.......RRRQRR', 3: '...SS.....R.RRR.', 4: '.W.ODOOOOOOODO..', 5: '...OOKOOOOOKOO.W', 6: '..WOOKOOOOOKOO..', 7: '...OOOOOOOOOOO..', 10: '...OOMMMNMMMOO..', 11: 'UYYUUUUUUUUUUUUH', 12: 'HYYLUUULUUULUUUG' },
    { 0: '.....Q..........', 1: '.WRRQRR.........', 2: '.RRRQRRR.......W', 3: '.RWRRR.R....SS..', 4: '...ODOOOOOOODOW.', 5: '.W.OOKOOOOOKOO..', 6: '...OOKOOOOOKOO..', 7: '...OOOOOOOOOOO..', 8: '...PPMMMMMMMPPW.', 11: 'UYYUUULUUULUUULH' },
    {},
    { 1: '.........Q.....W', 2: '..W...RRQRR.....', 3: '...SSRRRQRRRSSW.', 4: '.W.ODRORRRORDO..', 5: '...OOOOOOOOOOO.W', 6: '..WOOOOOOOOOOO..', 7: '...OOKKOOOKKOO..', 10: '...OOMMMNMMMOO..', 11: 'UYYUUUUUUUUUUUUH', 12: 'HYYLUUULUUULUUUG' },
    { 1: '.W..............', 2: '.........Q.....W', 3: '..W...RRQRR.....', 4: '...SSRRRQRRRSSW.', 5: '.W.ODRORRRORDO..', 6: '...OOOOOOOOOOO..', 7: '...OOOOOOOOOOO..', 8: '...OOKKOOOKKOOW.', 9: '...PPMMMMMMMPP..', 10: '.YYOOMNNNNNMOO..', 11: 'UYYUUULUUULUUULH' },
    { 1: '................', 2: '..............W.', 3: '.W..............', 4: '.........Q.....W', 5: '..W...RRQRR.....', 6: '...SSRRRQRRRSSW.', 7: '.W.ODRORRRORDO..', 8: '...OOOOOOOOOOO..', 9: '...OOKOOOOOKOO..', 10: '.YYOOKOOOOOKOO..' },
    { 1: '.........Q.....W', 2: '..W...RRQRR.....', 3: '...SSRRRQRRRSSW.', 4: '.W.ODRORRRORDO..', 5: '...OOOOOOOOOOO.W', 6: '..WOOKOOOOOKOO..', 7: '...OKOKOOOKOKO..', 10: '...OOMMNTNMMOO..', 11: 'UYYUUUUUUUUUUUUH', 12: 'HYYLUUULUUULUUUG' },
  ],
}
