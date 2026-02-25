import { Box, useRadio } from "@chakra-ui/react"
import React from "react"
import { BANKER_COLOR, PLAYER_COLOR, TIE_COLOR } from "../../../constants"

export function RadioCard(props) {
    const {value, ...rest} = props
    const { getInputProps, getCheckboxProps } = useRadio(props)
  
    const input = getInputProps()
    const checkbox = getCheckboxProps()

    const bg = 
        value == 'Player' ? 
          {
            bg: PLAYER_COLOR,
            color: 'white',
            borderColor: PLAYER_COLOR,
          } 
        : value == 'Banker' ? 
        {
            bg: BANKER_COLOR,
            color: 'white',
            borderColor: BANKER_COLOR,
          } 
        : {
            bg: TIE_COLOR,
            color: 'white',
            borderColor: TIE_COLOR,
          }; 
    

    return (
      <Box as='label' w='100px'>
        <input {...input} />
        <Box
          {...checkbox}
          cursor='pointer'
          borderWidth='1px'
          borderRadius='md'
          boxShadow='md'
          minW='38'
          _checked={bg}
          _focus={{
            boxShadow: 'outline',
          }}
          px={4}
          py={10}
          fontSize='2xl'
          textAlign='center'
        >
          {props.children}
        </Box>
      </Box>
    )
  }