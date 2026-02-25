import { applySpec, always } from "ramda";
import { gameResultSelector } from "../../store/selectors";
import { useAppState } from "./useAppState";


const spec = applySpec({
  gameResult: gameResultSelector,
});
export function useGameResult(predicate = always(true)) {
  const [{ gameResult }] = useAppState(spec, predicate);
  return gameResult;
}
