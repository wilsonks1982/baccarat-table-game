import { OTT_ANDAR_BAHAR_BET_TYPES as BET_TYPES } from '@ezugi/constants';
const sortedOTTMainBetTypes = [BET_TYPES.ANDAR_FIRST, BET_TYPES.BAHAR_FIRST, BET_TYPES.ANDAR_SECOND, BET_TYPES.BAHAR_SECOND];
const sortedOTTSideBetTypes = [BET_TYPES.ONE_TO_FIVE, BET_TYPES.SIX_TO_TEN, BET_TYPES.ELEVEN_TO_FIFTEEN, BET_TYPES.SIXTEEN_TO_TWENTYFIVE, BET_TYPES.TWENTYSIX_TO_THIRTY, BET_TYPES.THIRTYONE_TO_THIRTYFIVE, BET_TYPES.THIRTYSIX_TO_FORTY, BET_TYPES.FORTYONE_OR_MORE];

const filterBetsByType = (bets, sortedBetTypes) => sortedBetTypes.map(betType => bets.find(bet => bet.index === betType)).filter(bet => bet);
/**
 * Split an array of `bets` into 2 arrays: main bets and side bets;
 * both resulting arrays are sorted based on bet type,
 * according to `sortedOTTMainBetTypes` and `sortedOTTSideBetTypes`
 */


export const getOTTBetLists = bets => {
  const [mainBets, sideBets] = bets.reduce(([mBets, sBets], bet) => {
    if (sortedOTTMainBetTypes.includes(bet.index)) {
      mBets.push(bet);
    } else {
      sBets.push(bet);
    }

    return [mBets, sBets];
  }, [[], []]);
  const sortedMainBets = filterBetsByType(mainBets, sortedOTTMainBetTypes);
  const sortedSideBets = filterBetsByType(sideBets, sortedOTTSideBetTypes);
  return [sortedMainBets, sortedSideBets];
};