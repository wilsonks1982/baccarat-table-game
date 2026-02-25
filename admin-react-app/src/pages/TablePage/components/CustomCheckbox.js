import React from "react"
import { Box, chakra, Flex, Text, useCheckbox } from "@chakra-ui/react"
import { BANKER_PAIR, PLAYER_PAIR } from "../../../constants/betTypes"
import { NATURAL_WIN } from "../../../constants"

const getName = (value) => {
  switch(value) {
    case PLAYER_PAIR:return 'P. Pair';
    case BANKER_PAIR:return 'B. Pair';
    default: return 'Natural'

  }
}

export function CustomCheckbox(props) {
  const { state, getCheckboxProps, getInputProps, getLabelProps, htmlProps } = useCheckbox(props)

  var customDarkColor = 'green.500'
  var customLightColor = 'green.50'

  switch (props.value) {
    case PLAYER_PAIR:
      customDarkColor = '#1a5dc6';
      customLightColor = 'blue.50';
      break;
    case BANKER_PAIR:
      customDarkColor = 'red.500';
      customLightColor = 'red.50';
      break;
    case NATURAL_WIN:
      customDarkColor = 'yellow.500';
      customLightColor = 'yellow.50';
      break;
    default:
      customDarkColor = 'green.500';
      customLightColor = 'blue.50';

  }

  return (
    <chakra.label
      display='flex'
      flexDirection='row'
      alignItems='center'
      justifyContent='space-between'
      gridColumnGap={2}
      bg={customLightColor}
      border='1px solid'
      borderColor={customDarkColor}
      rounded='lg'
      px={10}
      py={4}
      cursor='pointer'
      width='100%'
      
      {...htmlProps}
    >
      <input {...getInputProps()} hidden />
      
      <Flex
        alignItems='center'
        justifyContent='center'
        border='2px solid'
        borderColor={customDarkColor}
        w={6}
        h={6}
        {...getCheckboxProps()}
      >
        {state.isChecked && <Box w={4} h={4} bg={customDarkColor} />}
      </Flex>
      <Text fontSize='2xl' color="gray.700" {...getLabelProps()}>
        {
          getName(props.value)
        }
      </Text>
    </chakra.label>
  )
}