import { applySpec, always } from "ramda";
import { roundStatusSelector } from "../../store/selectors";
import { useAppState } from "./useAppState";
const spec = applySpec({
  gameStatus: roundStatusSelector,
});
export function useGameStatus(predicate = always(true)) {
  const [{ gameStatus }] = useAppState(spec, predicate);
  return gameStatus;
}
