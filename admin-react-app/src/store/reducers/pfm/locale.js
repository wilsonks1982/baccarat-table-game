import { handleActions } from 'redux-actions';
import localeActions from '../../actions/pfm/locale';
const {
  locale
} = localeActions;
export default handleActions({
  [locale.set]: (state, {
    payload
  }) => payload
}, {});