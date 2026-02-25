import React from 'react';
import PropTypes from 'prop-types'
import { connect } from 'react-redux'
import { applySpec } from 'ramda';

import style from './navItem.module.css';
import NavItemHeader from './NavItemHeader';
import testActions from '../../../../../store/actions/test'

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



const NavItem = ({
  item,
  pageSet
}) => {
  const { label, IconStr, page, children } = item;


  const Icon = ICONS_MAP[IconStr];

  if (children) {
    return <NavItemHeader item={item} />;
  }

  return (
    <NavLink onClick={() => pageSet(page)}>
      <Icon className={style.navIcon} />
      <span className={style.navLabel}>{label}</span>
    </NavLink>
  );
};

const mapStateToProps = applySpec({})


const mapDispatchToProps = {
    pageSet: testActions.page.set
}

export default connect(
  mapStateToProps, 
  mapDispatchToProps
)(NavItem)
