import { applySpec, always } from "ramda";
import { useAppState } from "./useAppState";
import { gameResultSelector } from "../store/selectors";
const spec = applySpec({
  gameResult: gameResultSelector,
});
export function useGameResult(predicate = always(true)) {
  const [{ gameResult }] = useAppState(spec, predicate);
  return gameResult;
}
