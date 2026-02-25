import React, { useState } from 'react';
import PropTypes from 'prop-types'
import { connect } from 'react-redux'
import { object, bool, func, string } from 'prop-types';


import style from './navItem.module.css';
import { ChevronDownIcon } from '@heroicons/react/outline';
import testActions from '../../../../../store/actions/test';

import gameActions from '../../../../../store/actions/game'

import {
  HomeIcon,
  UserIcon,
  CogIcon,
  UserCircleIcon,
  ShieldCheckIcon,
  LockOpenIcon,
  DeviceMobileIcon,
} from '@heroicons/react/outline';

const ICONS_MAP = {
  'HomeIcon': HomeIcon,
  'UserIcon': UserIcon,
  'CogIcon': CogIcon,
  'UserCircleIcon': UserCircleIcon,
  'ShieldCheckIcon': ShieldCheckIcon,
  'LockOpenIcon': LockOpenIcon,
  'DeviceMobileIcon': DeviceMobileIcon
}


import { NavLink } from './style';
import { applySpec } from 'ramda';


function NavItemHeader({
  item,
  pageSet
}) {

  const { label, IconStr, page, children } = item;

  const Icon = ICONS_MAP[IconStr];

  const [expanded, setExpand] = useState(false);

  const onExpandChange = e => {
    e.preventDefault();
    setExpand(expanded => !expanded);
  };

  return (
    <>
      <button
        className={`${style.navItem} ${style.navItemHeaderButton}`}
        onClick={onExpandChange}
      >
        <Icon className={style.navIcon} />
        <span className={style.navLabel}>{label}</span>
        <ChevronDownIcon
          className={`${style.navItemHeaderChevron} ${expanded && style.chevronExpanded
            }`}
        />
      </button>

      {expanded && (
        <div className={style.navChildrenBlock}>
          {children.map((item, index) => {
            const key = `${item.label}-${index}`;

            const { label, IconStr, page, children } = item;
            const Icon = ICONS_MAP[IconStr];


            if (children) {
              return (
                <div key={key}>
                  <NavItemHeader
                    item={{
                      ...item
                    }}
                    pageSet={pageSet} //Bug Note: Must Pass the Action Props - child components are not connected to redux. 
                  />
                </div>
              );
            }

            return (
              <NavLink key={key} onClick={() => pageSet(page)}>
                <Icon className={style.navIcon} />
                <span className={style.navLabel}>{label}</span>
              </NavLink>
            );
          })}
        </div>
      )}
    </>
  );
};


const mapStateToProps = applySpec({})


const mapDispatchToProps = {
    pageSet: testActions.page.set
}

export default connect(
  mapStateToProps, 
  mapDispatchToProps,
)(NavItemHeader)
