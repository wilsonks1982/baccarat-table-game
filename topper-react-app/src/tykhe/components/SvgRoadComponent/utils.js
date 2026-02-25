import { BAC_COLORS } from '../../../tykhe/constants/es';
var PLAYER_COLOR = BAC_COLORS.PLAYER_COLOR,
    BANKER_COLOR = BAC_COLORS.BANKER_COLOR,
    DRAGON_COLOR = BAC_COLORS.DRAGON_COLOR,
    TIGER_COLOR = BAC_COLORS.TIGER_COLOR,
    BOWLER_COLOR = BAC_COLORS.BOWLER_COLOR,
    BATSMAN_COLOR = BAC_COLORS.BATSMAN_COLOR,
    TIE_COLOR = BAC_COLORS.TIE_COLOR;
var customPlayerColors = {
  24: DRAGON_COLOR,
  45: BOWLER_COLOR
};
var customBankerColors = {
  24: TIGER_COLOR,
  45: BATSMAN_COLOR
};
export var getColor = function getColor(gameId, winningHand) {
  return {
    Player: customPlayerColors[gameId] || PLAYER_COLOR,
    Banker: customBankerColors[gameId] || BANKER_COLOR,
    Tie: TIE_COLOR
  }[winningHand];
};