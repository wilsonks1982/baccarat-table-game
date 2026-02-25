import React, { PureComponent } from 'react';
import { object, bool, func } from 'prop-types';
import { cx } from '@emotion/css';
import { Item, disabledItem, mobileItem, Cell, timeCell, fixedWidth, gameNameCell, amountCell, Heading, Text } from './style';

class Entry extends PureComponent {
  render() {
    const {
      entry: {
        time,
        date,
        roundId,
        gameName,
        bet,
        win
      },
      isHandheld,
      labels,
      onEntryClick,
      disabled
    } = this.props;
    return /*#__PURE__*/React.createElement(Item, {
      className: cx({
        [mobileItem]: isHandheld,
        [disabledItem]: disabled
      }),
      onClick: () => onEntryClick(this.props.entry)
    }, /*#__PURE__*/React.createElement(Cell, {
      className: cx(timeCell, fixedWidth)
    }, /*#__PURE__*/React.createElement(Heading, null, date), /*#__PURE__*/React.createElement(Text, null, time)), /*#__PURE__*/React.createElement(Cell, {
      className: gameNameCell,
      title: gameName
    }, /*#__PURE__*/React.createElement(Heading, null, `${labels.id}: ${roundId}`), /*#__PURE__*/React.createElement(Text, null, gameName)), /*#__PURE__*/React.createElement(Cell, {
      className: amountCell
    }, /*#__PURE__*/React.createElement(Heading, null, labels.bet), /*#__PURE__*/React.createElement(Text, null, bet)), /*#__PURE__*/React.createElement(Cell, {
      className: amountCell
    }, /*#__PURE__*/React.createElement(Heading, null, labels.win), /*#__PURE__*/React.createElement(Text, null, win)));
  }

}

Entry.propTypes = {
  entry: object,
  isHandheld: bool,
  labels: object,
  onEntryClick: func,
  disabled: bool
};
Entry.defaultProps = {
  entry: {},
  labels: {},
  onEntryClick: () => {}
};
export default Entry;