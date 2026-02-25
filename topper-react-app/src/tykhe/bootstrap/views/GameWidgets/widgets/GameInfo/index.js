function _extends() { _extends = Object.assign || function (target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i]; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { target[key] = source[key]; } } } return target; }; return _extends.apply(this, arguments); }

import React from 'react';
import { connect } from 'react-redux';
import { applySpec } from 'ramda';
import { oneOfType, number, string } from 'prop-types';
import { useIntl, useAmount } from '../../../../hooks';
import { gameNameSelector } from '../../../../store/selectors';
import { jackpotBetValueSelector, jackpotSeedSelector } from '../../../../store/selectors/jackpot';
import { Container } from './style';

const buildLocaleKey = gameName => `${gameName}_ui.${gameName}_rules`;

const Info = ({
  gameName,
  seedAmount,
  contributionAmount,
  ...props
}) => {
  const {
    seedAmountDisplay,
    contributionAmountDisplay
  } = useAmount({
    values: {
      seedAmountDisplay: {
        value: seedAmount,
        type: 'bet'
      },
      contributionAmountDisplay: {
        value: contributionAmount,
        type: 'bet'
      }
    }
  });
  const {
    gameRules
  } = useIntl({
    keys: {
      gameRules: buildLocaleKey(gameName.toLowerCase())
    },
    variables: {
      seedAmount: seedAmountDisplay,
      contributionAmount: contributionAmountDisplay
    }
  });
  return /*#__PURE__*/React.createElement(Container, _extends({
    dangerouslySetInnerHTML: {
      __html: gameRules
    }
  }, props));
};

Info.propTypes = {
  gameName: string,
  seedAmount: oneOfType([number, string]),
  contributionAmount: oneOfType([number, string])
};
Info.defaultProps = {
  gameName: ''
};
export default connect(applySpec({
  gameName: gameNameSelector,
  seedAmount: jackpotSeedSelector,
  contributionAmount: jackpotBetValueSelector
}))(Info);