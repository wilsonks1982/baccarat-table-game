import { applySpec, always } from "ramda";
import { useAppState } from "./useAppState";
import { roundStatusSelector } from "../store/selectors";
const spec = applySpec({
  gameStatus: roundStatusSelector,
});
export function useGameStatus(predicate = always(true)) {
  const [{ gameStatus }] = useAppState(spec, predicate);
  return gameStatus;
}
