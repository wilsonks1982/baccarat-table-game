import React, { createContext, useState, } from 'react';
import { cx, } from '@emotion/css';
import bowser from 'bowser';

import { string, bool, } from 'prop-types';
import { Icon, } from '../../../../../tykhe/primitives';
import {
  Section2, Header, Main, inactiveMainClassName, mobileSideSection, hiddenMobileSideSection, Padding15,
} from '../style';
import {
  sectionClassName, expandedSection, toggleIconClass, expandedIconClass, disabledIconClass,
} from './style';

import statisticsIcon from '../../../../assets/icons/statistics.svg';
import arrowUpIcon from '../../../../assets/icons/arrow-up.svg';

export const SectionContext = createContext({ expanded: false, toggle: () => {}, });

const isHandheld = bowser.mobile || bowser.tablet;

const sectionStyle = {
  transformOrigin: 'center right',
};

const Right = ({ children, label, inactive, hidden, className, showHeader, }) => {
  const [ state, setState, ] = useState({ expanded: false, });

  return (
    <SectionContext.Provider value={{ expanded: state.expanded, toggle: () => setState({ expanded: true, }), }}>
      <Section2
        className={cx(
          sectionClassName,
          {
            [mobileSideSection]: isHandheld,
            [expandedSection]: state.expanded,
            [hiddenMobileSideSection]: hidden && isHandheld,
          },
          className
        )}
        style={sectionStyle}
        data-name="gameboard-right-section"
      >
        {/* {showHeader && (
          <Header>
            <Icon svg={statisticsIcon} size={28} style={{ marginRight: 5, }} disabled={true} />
            {label}
            <Icon
              onClick={(e) => {
                e.stopPropagation();
                !inactive && setState({ expanded: !state.expanded, });
              }}
              svg={arrowUpIcon}
              className={cx(toggleIconClass, { [expandedIconClass]: state.expanded, [disabledIconClass]: inactive, })}
              disabled={inactive}
            />
          </Header>
        )}
        <Main className={cx({ [inactiveMainClassName]: inactive, })}>
          {children}
        </Main> */}
        <Padding15></Padding15>
      </Section2>
    </SectionContext.Provider>
  );
};

Right.propTypes = {
  label: string,
  inactive: bool,
  hidden: bool,
  showHeader: bool,
};

export default Right;
