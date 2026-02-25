import React from 'react';
import { bool, } from 'prop-types';

import racetrackIcon from '../../../assets/icons/racetrack.svg';
import gridIcon from '../../../assets/icons/grid-switch.svg';

import Action from './Action';

const GridSwitch = ({ on, ...props }) => (
  <Action {...{ ...props, icon: { svg: on ? gridIcon : racetrackIcon, disabled: true, }, }} />
);

GridSwitch.propTypes = {
  on: bool,
};

export default GridSwitch;
