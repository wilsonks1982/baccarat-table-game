import React, { PureComponent } from 'react';
import { cx } from 'emotion';
import { last, isNil } from 'ramda';
import { object, string } from 'prop-types';
import { Bowser } from '@ezugi/primitives';
import CardsStack from './CardsStack';
import { mobileTotalSumStyle, TotalSumWrapper, TotalSumAmount, TotalSumLabel, Wrapper, totalSumWithLabelStyle } from './style';

class DealerCards extends PureComponent {
  render() {
    const {
      dealerSeat,
      totalSumLabel
    } = this.props;

    if (!dealerSeat.cards.length) {
      return null;
    }

    return /*#__PURE__*/React.createElement(Bowser, null, ({
      isHandheld
    }) => /*#__PURE__*/React.createElement(Wrapper, null, /*#__PURE__*/React.createElement(CardsStack, {
      cardsList: dealerSeat.cards
    }), /*#__PURE__*/React.createElement(TotalSumWrapper, {
      className: cx({
        [mobileTotalSumStyle]: isHandheld
      })
    }, /*#__PURE__*/React.createElement(TotalSumAmount, {
      className: cx({
        [totalSumWithLabelStyle]: !isNil(totalSumLabel)
      })
    }, last(dealerSeat.cards).totalCardValues), !isNil(totalSumLabel) && /*#__PURE__*/React.createElement(TotalSumLabel, null, totalSumLabel))));
  }

}

DealerCards.propTypes = {
  dealerSeat: object,
  totalSumLabel: string
};
export default DealerCards;