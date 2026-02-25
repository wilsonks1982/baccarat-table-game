import bowser from 'bowser';
import { mergeDeepRight, } from 'ramda';
import { BAC_COLORS, } from '../tykhe/constants/es';
import { MAIN_BETS, SIDEBETS, WINNING_TOTALS, } from './constants/betTypes';
import {
  DRAGON_BONUS_PAYOUTS,
  DRAGON_TIGER_PAYOUTS,
  KNOCKOUT_PAYOUTS,
  NO_COMISSION_PAYOUTS,
  PAYOUTS,
  SUPER_SIX_PAYOUTS,
} from './constants';
import { desktopStandardGridComponent, desktopWideGridComponent, portraitGridComponent, } from './imports';
// import { CRICKET_WAR_PAYOUTS, } from './constants/payouts';
// import gloveIcon from './assets/icons/cricketwar/bowler_glove.svg';
// import batIcon from './assets/icons/cricketwar/batsman_bat.svg';
import { TIE_SUITEDTIE_COMPONENT, } from './constants/betgrid';

const { TIE_COLOR, } = BAC_COLORS;

const isHandheld = bowser.mobile || bowser.tablet;
const TIE_SIGN = 'T';

export const UI_CONFIG = {
  COMPONENTS: {
    GAMEBOARD: {
      DESKTOP: {
        COMPONENT: desktopStandardGridComponent,
      },
      PORTRAIT: {
        COMPONENT: portraitGridComponent,
      },
    },
  },
  MAIN_BETS: [ MAIN_BETS.PLAYER, MAIN_BETS.TIE, MAIN_BETS.BANKER, ],
  SIDE_BETS: [
    SIDEBETS.EITHER_PAIR,
    SIDEBETS.PERFECT_PAIR,
    SIDEBETS.BIG,
    SIDEBETS.SMALL,
    SIDEBETS.PLAYER_PAIR,
    SIDEBETS.BANKER_PAIR,
  ],
  COLORS: {
    PLAYER_COLOR: '#1a5dc6',
    BANKER_COLOR: '#ce1822',
    TIE_COLOR,
  },
  SIGNS: {
    PLAYER_SIGN: 'P',
    BANKER_SIGN: 'B',
    TIE_SIGN,
  },
  ICONS: {
    PLAYER_ICON: null,
    BANKER_ICON: null,
    TIE_ICON: null,
  },
  PAYOUTS,
  GAME_ID: 2,
  isKnockout() {
    return this.GAME_ID === 20;
  },
  isSuperSix() {
    return this.GAME_ID === 21;
  },
  isDragonTiger() {
    return this.GAME_ID === 24;
  },
  isNoComission() {
    return this.GAME_ID === 25;
  },
  isDragonBonus() {
    return this.GAME_ID === 26;
  },
  isCricketWar() {
    return this.GAME_ID === 45;
  },
};

export function setUIConfigByGameId(gameId) {
  const defaultConfig = UI_CONFIG;
  let configByGameId = {};

  switch (Number(gameId)) {
  case 20: {
    configByGameId = {
      COMPONENTS: {
        GAMEBOARD: {
          DESKTOP: { COMPONENT: desktopStandardGridComponent, },
          PORTRAIT: { COMPONENT: portraitGridComponent, },

        },
      },
      MAIN_BETS: [ MAIN_BETS.PLAYER, MAIN_BETS.TIE, MAIN_BETS.BANKER, ],
      SIDE_BETS: [
        SIDEBETS.NATURAL_PLAYER,
        SIDEBETS.NATURAL_BANKER,
        WINNING_TOTALS.TOTALS_1_TO_4,
        WINNING_TOTALS.TOTALS_5_TO_6,
        WINNING_TOTALS.TOTALS_7,
        WINNING_TOTALS.TOTALS_8,
        WINNING_TOTALS.TOTALS_9,
      ],
      PAYOUTS: KNOCKOUT_PAYOUTS,
      GAME_ID: 20,
    };
    break;
  }
  case 21: {
    configByGameId = {
      COMPONENTS: {
        GAMEBOARD: {
          DESKTOP: {
            COMPONENT: desktopWideGridComponent,
          },
          PORTRAIT: {
            COMPONENT: portraitGridComponent,
            PROPS: { viewBox: '0 0 365 140', },
          },
        },
      },
      MAIN_BETS: [ MAIN_BETS.PLAYER, MAIN_BETS.TIE, MAIN_BETS.BANKER, ],
      SIDE_BETS: [ SIDEBETS.SUPER_SIX, ],
      PAYOUTS: SUPER_SIX_PAYOUTS,
      GAME_ID: 21,
    };
    break;
  }
  case 24: {
    configByGameId = {
      COMPONENTS: {
        GAMEBOARD: {
          DESKTOP: {
            COMPONENT: desktopWideGridComponent,
            PROPS: {
              ...(isHandheld
                ? { viewBox: '0 9 570 129', }
                : {
                  style: { transform: 'translate(0, -10px)', },
                  viewBox: '15 9 540 129',
                }),
            },
          },
          PORTRAIT: {
            COMPONENT: portraitGridComponent,
            PROPS: { viewBox: '0 0 365 106', },
          },
        },
      },
      MAIN_BETS: [
        MAIN_BETS.DRAGON,
        TIE_SUITEDTIE_COMPONENT,
        MAIN_BETS.TIGER,
      ],
      SIDE_BETS: [],
      COLORS: {
        PLAYER_COLOR: BAC_COLORS.DRAGON_COLOR,
        BANKER_COLOR: BAC_COLORS.TIGER_COLOR,
        TIE_COLOR,
      },
      SIGNS: {
        PLAYER_SIGN: 'D',
        BANKER_SIGN: 'T',
        TIE_SIGN,
      },
      PAYOUTS: DRAGON_TIGER_PAYOUTS,
      GAME_ID: 24,
    };
    break;
  }
  case 25: {
    configByGameId = {
      ...UI_CONFIG,
      PAYOUTS: NO_COMISSION_PAYOUTS,
      GAME_ID: 25,
    };
    break;
  }
  case 26: {
    configByGameId = {
      COMPONENTS: {
        GAMEBOARD: {
          DESKTOP: {
            COMPONENT: desktopStandardGridComponent,
            PROPS: {
              ...(!isHandheld && {
                style: { transform: 'translate(0, -15px)', },
              }),
            },
          },
          PORTRAIT: {
            COMPONENT: portraitGridComponent,
          },
        },
      },
      MAIN_BETS: [ MAIN_BETS.PLAYER, MAIN_BETS.TIE, MAIN_BETS.BANKER, ],
      SIDE_BETS: [ SIDEBETS.DRAGON_BONUS_PLAYER, SIDEBETS.DRAGON_BONUS_BANKER, ],
      PAYOUTS: DRAGON_BONUS_PAYOUTS,
      GAME_ID: 26,
    };
    break;
  }
  // case 45: {
  //   configByGameId = {
  //     COMPONENTS: {
  //       GAMEBOARD: {
  //         DESKTOP: {
  //           COMPONENT: desktopWideGridComponent,
  //           PROPS: {
  //             ...(isHandheld
  //               ? { viewBox: '0 9 570 129', }
  //               : {
  //                 style: { transform: 'translate(0, -10px)', },
  //                 viewBox: '15 9 540 129',
  //               }),
  //           },
  //         },
  //         PORTRAIT: {
  //           PROPS: { viewBox: '0 0 365 106', },
  //         },
  //       },
  //     },
  //     MAIN_BETS: [
  //       MAIN_BETS.BOWLER,
  //       TIE_SUITEDTIE_COMPONENT,
  //       MAIN_BETS.BATSMAN,
  //     ],
  //     SIDE_BETS: [],
  //     COLORS: {
  //       PLAYER_COLOR: BAC_COLORS.BOWLER_COLOR,
  //       BANKER_COLOR: BAC_COLORS.BATSMAN_COLOR,
  //       TIE_COLOR,
  //     },
  //     SIGNS: {
  //       PLAYER_SIGN: 'B',
  //       BANKER_SIGN: 'B',
  //       TIE_SIGN,
  //     },
  //     ICONS: {
  //       PLAYER_ICON: gloveIcon,
  //       BANKER_ICON: batIcon,
  //       TIE_ICON: null,
  //     },
  //     PAYOUTS: CRICKET_WAR_PAYOUTS,
  //     GAME_ID: 45,
  //   };
  //   break;
  // }
  default:
    break;
  }

  Object.assign(UI_CONFIG, mergeDeepRight(defaultConfig, configByGameId));
}
