import { applySpec, always } from "ramda";
import { useAppState } from "./useAppState";
import useIntl from "./useIntl";
import { roundStatusSelector } from "../store/selectors";
const intlKeys = {
  DISCONNECTED: "game_status.disconnected",
  GAME_RESULT: "game_status.game_result",
  LAST_BETS: "game_status.last_bets",
  WAIT_FOR_NEXT_GAME: "game_status.wait_for_next_game",
  WAIT_FOR_NEXT_ROUND: "game_status.wait_for_next_round",
  LOADING: "game_status.loading",
  NO_MORE_BETS: "game_status.no_more_bets",
  PLACE_YOUR_BETS: "game_status.place_your_bets",
  RECONNECTING: "game_status.reconnecting",
  TABLE_CLOSED: "game_status.table_closed",
  CallBets: "game_status.call_bets",
  ROUND_CANCELLED: "game_status.round_cancelled",
};
const spec = applySpec({
  roundStatus: roundStatusSelector,
});
export function useRoundStatus(predicate = always(true)) {
  const [{ roundStatus }] = useAppState(spec, predicate);
  const locales = useIntl({
    keys: intlKeys,
  });
  return {
    raw: roundStatus,
    localized: locales[roundStatus],
  };
}
