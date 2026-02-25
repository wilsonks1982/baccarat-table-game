import { Box, useRadio } from "@chakra-ui/react"
import React from "react"
import { BANKER_COLOR, PLAYER_COLOR, TIE_COLOR } from "../../../constants"

export function RadioRankCard(props) {
    const {value, suit, ...rest} = props
    const { getInputProps, getCheckboxProps } = useRadio(props)
  
    const input = getInputProps()
    const checkbox = getCheckboxProps()

    const getCardColor = (suit) => {
      switch (suit) {
          case 'Clubs': return 'blackAlpha.500'
          case 'Diamonds':return 'red.500'
          case 'Hearts': return 'red.500'
          case 'Spades': return 'blackAlpha.500'
          default: return 'blackAlpha.500'
      }
  }

    const bg =  {
            bg: getCardColor(suit),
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
          px={4}
          py={6}
          fontSize='24px'
        >
          {props.children}
        </Box>
      </Box>
    )
  }