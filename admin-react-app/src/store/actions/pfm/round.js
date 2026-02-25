import { createActions } from 'redux-actions';
import { identity, applySpec, always } from 'ramda'; 

// const getSoundName = ({ roundStatus, winAmount, }) => {
//   // since ERD-3748 'last bets' sound is not played anymore
//   switch (true) {
//   case roundStatus === GAME_RESULT && winAmount > 0:
//     return 'win';
//   default:
//     return null;
//   }
// };

export default createActions({
  ROUND: {
    SUCCESS: null,
    FAILURE: null,
    SET: [identity, applySpec({
      spriteName: always('base_sprite'),
      soundName: always(null)
    })]
  }
});