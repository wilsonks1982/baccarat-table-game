import React from 'react';
import NavItem from './NavItem';

import {
  SideBar
} from '../../style';

const Sidebar = props => {
  const { menu } = props;
  console.log(menu)
  return (
    <SideBar>
      {menu.map((item, index) => {
        return <NavItem key={`${item.label}-${index}`} item={item} />;
      })}
    </SideBar>
  );
};

export default Sidebar;