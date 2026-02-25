import React, { useState } from "react";
import { connect } from "react-redux";
import { applySpec } from "ramda";

import { useToast } from '@chakra-ui/react'

import {
  Box,
  Stack,
  Center,
  Grid,
  GridItem,
  Heading,
  Button,
  Text,
  VStack,
  HStack,
} from "@chakra-ui/react";

import { Radio, RadioGroup, Switch } from "@chakra-ui/react";

import {
  Input,
  FormControl,
  FormLabel,
  FormErrorMessage,
  FormHelperText,
} from "@chakra-ui/react";

import {
  RangeSlider,
  RangeSliderTrack,
  RangeSliderFilledTrack,
  RangeSliderThumb,
  RangeSliderMark,
} from "@chakra-ui/react";

import {
  Slider,
  SliderTrack,
  SliderFilledTrack,
  SliderThumb,
  SliderMark,
} from "@chakra-ui/react";

import { Container, LeftBox, RightBox } from "./style";
import { tableSelector } from "../../store/selectors";
import { formatRupee } from "../../utils/functions/formatRupee";
import { useFormik } from "formik";
const labelStyles = {mt: "4",ml: "-4.5", fontSize:'2xl',};

import tableActions from '../../store/actions/pfm/table'
import { useHistory } from "react-router-dom";


export const GameSettings = ({ 
  table,
  updateTable 
}) => {
  
  const toast = useToast()
  const history = useHistory()

  const formik = useFormik({
    initialValues: {
      gameType: "No Limit",
      rake: 10,
      blind: 100,
    },
    onSubmit: (values, actions) => {
      console.log(JSON.stringify(values, null, 2))

      updateTable({
        MessageType: "SETTINGS_UPDATE",
        gameType: values.gameType,
        rake: values.rake,
        blind: values.blind,
      })

      history.push('/')
      // toast({
      //   title: 'Table Update Submitted.',
      //   description: JSON.stringify(values, null, 2),
      //   status: 'info',
      //   duration: 1000,
      //   isClosable: true,
      //   position: 'top-right'
      // })
      // actions.resetForm()
    },
  })


  return (
    
    <Container>
      <Center zIndex="1" w="1920px" h="1200px" color="black" fontFamily='Nunito' >
        <Grid
          templateAreas={`"header header header"
                          "nav main navr"
                          "nav footer navr"`}
          gridTemplateRows={"20px 1fr 30px"}
          gridTemplateColumns={"20px 1fr 20px"}
          h='70%'
          w='70%'
          // gap=""
          zIndex="1"
        >

          <GridItem pt='2' bg="#F6FBF9" area={"main"} zIndex="2" >      
            <VStack
              as='form'
              mx='auto'
              w={{base: "90%", md: "80%"}}
              h="100%"
              justifyContent='start'
              spacing='12'
              onSubmit={formik.handleSubmit}
            >
              <Heading>Table Setting</Heading>
{/* 
              <FormControl>
                <FormLabel htmlFor="game"><Text color="blue.500" fontSize="4xl">Game Type</Text></FormLabel>
                <RadioGroup onChange={formik.handleChange('gameType')} value={formik.values.gameType}>
                  <HStack spacing={8} direction="row">
                    <Radio size='lg' value="Limit"><Text fontSize="3xl">Limit</Text></Radio>
                    <Radio size='lg' value="Pot Limit"><Text fontSize="3xl">Pot Limit</Text></Radio>
                    <Radio size='lg' value="No Limit"><Text fontSize="3xl">No Limit</Text></Radio>
                  </HStack>
                </RadioGroup>
              </FormControl> */}



              {/* <FormControl>
                <FormLabel pb={8} htmlFor="blind"><Text color={'blue.500'}  fontSize="4xl">Blind Amount</Text></FormLabel>

                <Slider
                  value={formik.values.blind}
                  min={100}
                  step={100}
                  max={10000}
                  aria-label="slider-blind"
                  onChange={(e) => formik.setFieldValue('blind', e)}
                >
                  <SliderMark value={100} {...labelStyles}>
                    {formatRupee(100)}
                  </SliderMark>
                  <SliderMark value={1000} {...labelStyles}>
                    {formatRupee(1000)}
                  </SliderMark>
                  <SliderMark value={3000} {...labelStyles}>
                    {formatRupee(3000)}
                  </SliderMark>
                  <SliderMark value={5000} {...labelStyles}>
                    {formatRupee(5000)}
                  </SliderMark>
                  <SliderMark value={7500} {...labelStyles}>
                    {formatRupee(7500)}
                  </SliderMark>
                  <SliderMark value={10000} {...labelStyles}>
                    {formatRupee(10000)}
                  </SliderMark>
                  <SliderMark
                    value={formik.values.blind}
                    textAlign="center"
                    bg="blue.500"
                    color="white"
                    mt="-14"
                    ml="-10"
                    w="28"
                    fontSize='2xl'
                  >
                    {formatRupee(formik.values.blind)}
                  </SliderMark>
                  <SliderTrack >
                    <SliderFilledTrack   />
                  </SliderTrack>
                  <SliderThumb boxSize={8}  />
                </Slider>


              </FormControl>
 */}


              {/* <FormControl>
                <FormLabel pb={8} htmlFor="rake"><Text color={'blue.500'} fontSize="4xl"> Rake Percentage</Text></FormLabel>

                <Slider
                  value={formik.values.rake}
                  min={0}
                  step={1}
                  max={25}
                  aria-label="slider-rake"
                  onChange={(e) => formik.setFieldValue('rake', e)}
                >
                  <SliderMark value={0} {...labelStyles}>
                    0%
                  </SliderMark>
                  <SliderMark value={5} {...labelStyles}>
                    5%
                  </SliderMark>
                  <SliderMark value={10} {...labelStyles}>
                    10%
                  </SliderMark>
                  <SliderMark value={15} {...labelStyles}>
                    15%
                  </SliderMark>
                  <SliderMark value={20} {...labelStyles}>
                    20%
                  </SliderMark>
                  <SliderMark value={25} {...labelStyles}>
                    25%
                  </SliderMark>
                  <SliderMark
                    value={formik.values.rake}
                    textAlign="center"
                    bg="blue.500"
                    color="white"
                    mt="-14"
                    ml="-10"
                    w="28"
                    fontSize='2xl'
                  >
                    {formik.values.rake}%
                  </SliderMark>
                  <SliderTrack >
                    <SliderFilledTrack   />
                  </SliderTrack>
                  <SliderThumb boxSize={8}  />
                </Slider>
              </FormControl> */}

              {/* <VStack w={'100%'} h='60%' alignItems='flex-end' justifyContent='end' >
                <Button w='25%' h='32%' mt='0' colorScheme="twitter" type="submit" size="lg" fontSize='2xl'> Submit </Button>
              </VStack>       */}
              

            </VStack>

          </GridItem>

          <GridItem pl="2" bg="#F6FBF9" area={"header"} ></GridItem>
          <GridItem pl="2" bg="#F6FBF9" area={"nav"}></GridItem>
          <GridItem pl="2" bg="#F6FBF9" area={"footer"}></GridItem>
          <GridItem pl="2" bg="#F6FBF9" area={"navr"}></GridItem>
        </Grid>

        {/* <LeftBox /> */}
        {/* <RightBox /> */}
      </Center>
    </Container>
  );
};

const mapStateToProps = applySpec({
  table: tableSelector,
});

const mapDispatchToProps = {
  updateTable: tableActions.table.update,
};

export default connect(mapStateToProps, mapDispatchToProps)(GameSettings);
