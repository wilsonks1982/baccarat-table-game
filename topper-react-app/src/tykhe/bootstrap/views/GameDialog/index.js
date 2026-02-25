import React, { lazy, Suspense } from 'react';
import { string } from 'prop-types';
import { applySpec, path } from 'ramda';
import { connect } from 'react-redux';
import config from '../../config';

import {
    LOW_BALANCE_DIALOG,
    TABLE_CLOSED_DIALOG,
    JACKPOT_INFO_DIALOG,
    JACKPOT_WELCOME_DIALOG,
    OPERATOR_ERROR_DIALOG,
    GENERIC_DIALOG
} from '../../store/constants/dialog';

const LowBalance = lazy(function () {
    return import('./dialogs/LowBalance');
});
const TableClosed = lazy(function () {
    return import('./dialogs/TableClosed');
});

// const JackpotInfo = lazy(function () {
//     return import('./dialogs/JackpotInfo');
// });
// const JackpotWelcome = lazy(function () {
//     return import('./dialogs/JackpotWelcome');
// });

// const OperatorError = lazy(function () {
//     return import('./dialogs/OperatorError');
// });
// const Generic = lazy(function () {
//     return import('./dialogs/Generic');
// });

const DIALOGS_MAP = {
    [LOW_BALANCE_DIALOG] : LowBalance,
    [TABLE_CLOSED_DIALOG]: TableClosed,
    // JACKPOT_WELCOME_DIALOG: JackpotWelcome,
    // JACKPOT_INFO_DIALOG: JackpotInfo,
    // OPERATOR_ERROR_DIALOG: OperatorError,
    // GENERIC_DIALOG: Generic
}

const GameDialog = function GameDialog(props) {
    const name = props.name;

    if (!name) return null;

    const Dialog = DIALOGS_MAP[name];

    if (!Dialog) return null;

    return (
        <Suspense fallback={null}>
            <Dialog on={true} />
        </Suspense>
    )
  };
  
  GameDialog.propTypes = {
    name: string
  };

  export default connect(applySpec({
    name: path(['dialog', 'name'])
  }))(GameDialog);
