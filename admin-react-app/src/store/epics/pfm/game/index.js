import { map, pluck, tap, ignoreElements, first } from 'rxjs/operators';
import { ofType, combineEpics } from 'redux-observable';
import gameActions from '../../../actions/pfm/game';
import tableActions from '../../../actions/pfm/table';
import { chipsSelector } from '../../../selectors';
const {
  selectChip
} = gameActions;
const {
  table
} = tableActions;

const chipSelection = action$ => action$.pipe(
  ofType(selectChip.request), 
  pluck('payload'), 
  map(selectChip.set)
  );

const chipPreload = (action$, state$) => action$.pipe(
  ofType(table.set), 
  first(), 
  tap(() => {
  const chips = chipsSelector(state$.value);
  chips.forEach(chip => {
    const img = new Image();
    img.src = chip.img;
  });
}), ignoreElements());

export default combineEpics(chipSelection, chipPreload);