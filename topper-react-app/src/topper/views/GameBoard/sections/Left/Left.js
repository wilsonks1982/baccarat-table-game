import React from 'react';
import { cx, } from '@emotion/css';
import { string, bool, } from 'prop-types';
import bowser from 'bowser';
import { Icon, } from '../../../../../tykhe/primitives';

import { sectionClassName, mainClassName, } from './style';
import {
  Section2, Header, Main, inactiveMainClassName, mobileSideSection, hiddenMobileSideSection, Padding15,
} from '../style';

import racetrackIcon from '../../../../assets/icons/racetrack.svg';

const isHandheld = bowser.mobile || bowser.tablet;

const sectionStyle = {
  transformOrigin: 'bottom left',
};

const iconStyle = {
  marginRight: 5,
};

const Left = ({ children, label, inactive, className, hidden, ...rest }) => (
  <Section2
    className={cx(
      sectionClassName,
      { [mobileSideSection]: isHandheld, [hiddenMobileSideSection]: hidden, },
      className
    )}
    style={sectionStyle}
    {...rest}
  >
    {/* {!isHandheld && (
      <Header>
        <Icon svg={racetrackIcon} size={28} style={iconStyle} disabled={true} />
        {label}
      </Header>
    )}
    <Main className={cx(mainClassName, { [inactiveMainClassName]: inactive, })}>
      {children}
    </Main> */}
    <Padding15></Padding15>
  </Section2>
);

Left.propTypes = {
  label: string,
  inactive: bool,
  hidden: bool,
};

export default Left;
