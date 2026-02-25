import { of, } from 'rxjs';
import { actions, } from '../../../../tykhe/bootstrap';

const {
  configActions: { config, },
} = actions;

export default function handleInitialConfig(socketMessage, state) {
  const { configData, } = socketMessage;
  const {
    tableLimit,
    tableName,
    tableDifferential,
    showInfoPaper
  } = configData;
  
  return of(
    config.update({
      admin: {
        tableLimit,
        tableName,
        tableDifferential,
        showInfoPaper,
      },
    }),
  );
}