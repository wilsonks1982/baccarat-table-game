import React from "react";
import { TopBarContainer } from "./style";
import screenfull from 'screenfull';

import { Button, Icon, IconButton, Portal } from '@chakra-ui/react'
import { ChevronDownIcon } from "@chakra-ui/icons";
import { FaExpand,FaCompress } from 'react-icons/fa';


import {
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  MenuItemOption,
  MenuGroup,
  MenuOptionGroup,
  MenuDivider,
} from '@chakra-ui/react'
import { NavLink } from "react-router-dom";

function AppTopbarFn({
  
}) {


  return (
    <TopBarContainer>
      {/* <Menu>
        <MenuButton
          as={Button}
          size='lg'
          variant='outline'
          colorScheme='teal'
          fontSize='2xl'
        >
          Open <ChevronDownIcon />
        </MenuButton>
        <Portal>
          <MenuList>
            <MenuItem as={NavLink} to='/'>Table</MenuItem>
            <MenuDivider />
            <MenuItem  as={NavLink} to='/transactions'>Transactions</MenuItem>
            <MenuItem  as={NavLink} to='/cashier'>Cashier</MenuItem>
            <MenuItem  as={NavLink} to='/operations/player'>User Management</MenuItem>
            <MenuItem  as={NavLink} to='/operations/games'>Settings</MenuItem>
          </MenuList>
        </Portal>
      </Menu> */}

      <IconButton 
        variant='outline' 
        onClick={() => {if (screenfull.isEnabled) {screenfull.toggle();}}} 
        colorScheme='teal' 
        aria-label='Expand' 
        icon={<Icon as={FaExpand} />} 
      />     
      <IconButton 
        variant='outline' 
        onClick={() => {if (screenfull.isEnabled) {screenfull.toggle();}}} 
        colorScheme='teal' 
        aria-label='Expand' 
        icon={<Icon as={FaExpand} />} 
      />     
    </TopBarContainer>
  );
}

export default AppTopbarFn;
