import { Box, useRadio } from "@chakra-ui/react"
import React from "react"
import { BANKER_COLOR, PLAYER_COLOR, TIE_COLOR } from "../../../constants"

export function RadioSuitCard(props) {
    const {value, ...rest} = props
    const { getInputProps, getCheckboxProps } = useRadio(props)
  
    const input = getInputProps()
    const checkbox = getCheckboxProps()

    const bg = value == 'Clubs' | value == 'Spades' ? 
          {
            bg: '#666',
            color: 'white',
            borderColor: '#35334e',
          } 
          : value == 'Diamonds' | value == 'Hearts' ? {
            bg: 'red.500',
            color: 'white',
            borderColor: '#a92323',
          }
          : {
            bg: '#871787',
            color: '#f5d0f5',
            borderColor: '#f5d0f5',
          }; 
    

    return (
      <Box as='label'>
        <input {...input} />
        <Box
          {...checkbox}
          cursor='pointer'
          borderWidth='1px'
          borderRadius='md'
          textAlign='center'
          boxShadow='md'
          _checked={bg}
          _focus={{
            boxShadow: 'outline',
          }}
          px={8}
          py={4}
          fontSize='24px'
        >
          {props.children}
        </Box>
      </Box>
    )
  }