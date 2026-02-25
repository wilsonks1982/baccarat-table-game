import React, { PureComponent } from 'react';
import { array, string } from 'prop-types';
import { FillSeat, EmptySeat, UlSeats, SeatNo, ListItemSeats, P } from './style';
const allSeats = ['s1', 's2', 's3', 's4', 's5', 's6', 's7'];

class Seats extends PureComponent {
  render() {
    const {
      seats,
      yourSeatsLocale
    } = this.props;
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(P, null, yourSeatsLocale), /*#__PURE__*/React.createElement(UlSeats, null, allSeats.map((seat, i) => /*#__PURE__*/React.createElement(ListItemSeats, {
      key: i
    }, seats.includes(seat) ? /*#__PURE__*/React.createElement(FillSeat, null) : /*#__PURE__*/React.createElement(EmptySeat, null), /*#__PURE__*/React.createElement(SeatNo, null, i + 1)))));
  }

}

Seats.propTypes = {
  seats: array,
  yourSeatsLocale: string
};
export default Seats;