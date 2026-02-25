import { useState, useEffect } from 'react';
import { shallowEqual } from '../../utils';
import { map, distinctUntilChanged, filter } from 'rxjs/operators';
import { always } from 'ramda';
import { state$ } from '../../streams';


export function useAppState(spec, predicate = always(true)) {
  const [state, setState] = useState(spec(state$.source.getValue() || {}));
  useEffect(() => {
    const subscription = state$.pipe(map(spec), distinctUntilChanged(shallowEqual), filter(predicate)).subscribe({
      next: setState
    });
    return () => subscription.unsubscribe(); // We're intentionally not adding spec or predicate as dependencies
    // eslint-disable-next-line
  }, []);
  return [state, state$.dispatch];
}