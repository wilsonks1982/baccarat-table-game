import { of, } from 'rxjs';
import { actions, } from '../../../../store';

const {
  configActions: { config, },
} = actions;

export default function handleInitialConfig(socketMessage, state) {
  const { configData, } = socketMessage;
  
  return of(
    config.update({
      admin: {
        ...configData
      },
    }),
  );
}