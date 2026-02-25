import React from 'react';
import { number, string, array, object } from 'prop-types';
import { Table } from '../../../../../../primitives';
import Cell from './Cell';
import { Container, Header, WinningNumber } from './style';

const RoundDetails = ({
  winningNumber,
  totalBet,
  totalWin,
  bets,
  labels
}) => /*#__PURE__*/React.createElement(Container, null, /*#__PURE__*/React.createElement(Header, null, /*#__PURE__*/React.createElement(WinningNumber, null, /*#__PURE__*/React.createElement(Cell, {
  size: 30,
  color: Cell.getNumberColor(winningNumber),
  active: true
}, winningNumber))), /*#__PURE__*/React.createElement(Table, {
  rows: [// newline
  [labels.betType, labels.bet, labels.win], ...bets.map(b => [b.label, b.bet, b.win]), [labels.total, totalBet, totalWin]]
}));

RoundDetails.propTypes = {
  winningNumber: number,
  totalBet: string,
  totalWin: string,
  bets: array,
  labels: object
};
export default RoundDetails;