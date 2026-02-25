import React from 'react';
import { func, bool } from 'prop-types';
import { connect } from 'react-redux';
import { applySpec, compose, prop } from 'ramda';
import { Dialog } from '../../../../primitives/index';

import menuActions from '../../../store/actions/menu';
import dialogActions from '../../../store/actions/dialog'


//Selectors
import { widgetsSelector } from '../../../store/selectors';

//Hooks
import { refreshButton, continueButton, homeButton } from './buttons';
import useIntl from '../../../../../tykhe/bootstrap/hooks/useIntl';


const LowBalance = function LowBalance(props) {

  const {canGoHome, requestHome, dialogRemove} = props;

  const {title, message, homeLabel, backLabel, refreshLabel} = useIntl({
    keys: {
      title: 'messages.low_balance',
      message: 'messages.low_balance_message',
      homeLabel: 'general.home',
      backLabel: 'general.go_back',
      refreshLabel: 'general.refresh'
    }
  })
    

  return (
      <Dialog {...props} on={true} >
          <Dialog.Wrapper>
              <Dialog.Title>{title}</Dialog.Title>
              <Dialog.Description dangerouslySetInnerHTML={{ __html: message }}></Dialog.Description>
              <Dialog.Buttons>
                  <Dialog.Button {...continueButton} label={backLabel} onClick={() => dialogRemove() }  />
                  <Dialog.Button {...homeButton} label={homeLabel} onClick={() => canGoHome ? requestHome() : history.back() }/>
              </Dialog.Buttons>
          </Dialog.Wrapper>
      </Dialog> 
  );

};

LowBalance.propTypes = {
  requestHome: func,
  dialogRemove: func,
  canGoHome: bool
};
LowBalance.defaultProps = {
  requestHome: function requestHome() {},
  dialogRemove: function dialogRemove() {},
};
export default connect(applySpec({
  canGoHome: compose(prop('home'), widgetsSelector)
}), {
  requestHome: menuActions.home.request,
  dialogRemove: dialogActions.dialog.remove
})(LowBalance);