import React from 'react';
import { bool, } from 'prop-types';

import statsIcon from '../../../assets/icons/stats.svg';

import Action from './Action';

const Stats = ({ on, ...props }) => <Action {...{ ...props, icon: { svg: statsIcon, disabled: true, }, }} />;

Stats.propTypes = {
  on: bool,
};

export default Stats;
