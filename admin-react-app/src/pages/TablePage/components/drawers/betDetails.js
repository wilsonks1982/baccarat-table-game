import React, { useState, useEffect } from "react"

import {
    Box,
    Button,
    Drawer,
    DrawerBody,
    DrawerCloseButton,
    DrawerContent,
    DrawerFooter,
    DrawerHeader,
    DrawerOverlay,
    Flex,
    FormControl,
    FormLabel,
    HStack,
    Input,
    InputGroup,
    InputLeftAddon,
    InputRightAddon,
    Select,
    Spacer,
    Stack,
    Textarea
} from "@chakra-ui/react"

import { Grid, GridItem, } from '@chakra-ui/react'

import { Formik } from "formik"

import {
    NumberInput,
    NumberInputField,
    NumberInputStepper,
    NumberIncrementStepper,
    NumberDecrementStepper,
} from '@chakra-ui/react'

export function BetDetails(props) {
    const { isOpen, onClose, updateTable, adminConfig } = props
    const { tableLimit = {}, showInfoPaper = false, tableName = "", tableDifferential = 25000 } = adminConfig
    const { Min_Bet = 10, Max_Bet = 2000, Min_SideBet = 100, Max_SideBet = 2000, Min_Tie = 10, Max_Tie = 5000 } = tableLimit


    const [initialValues, setInitialValues] = useState({
        isSuitedTieBetEnabled: false,
        isBetIntentStatisticsEnabled: false,
        isOppositeBettingAllowed: false,
        showInfoPaper,
        tableName,
        tableDifferential,
        Min_Bet,
        Max_Bet,
        Min_SideBet,
        Max_SideBet,
        Min_Tie,
        Max_Tie
    })


    useEffect(() => {
        const { tableLimit = {}, showInfoPaper = false, tableName = "", tableDifferential = 25000 } = adminConfig
        const { Min_Bet = 10, Max_Bet = 2000, Min_SideBet = 100, Max_SideBet = 2000, Min_Tie = 10, Max_Tie = 5000 } = tableLimit

        setInitialValues({
            isSuitedTieBetEnabled: false,
            isBetIntentStatisticsEnabled: false,
            isOppositeBettingAllowed: false,
            showInfoPaper,
            tableName,
            tableDifferential,
            Min_Bet,
            Max_Bet,
            Min_SideBet,
            Max_SideBet,
            Min_Tie,
            Max_Tie
        })

    }, [adminConfig])

    return (
        <Drawer
            isOpen={isOpen}
            placement='top'
            onClose={onClose}

        >
            <DrawerOverlay />
            <DrawerContent>
                <DrawerCloseButton />
                <DrawerHeader borderBottomWidth='1px'>
                    Change Bet Details
                </DrawerHeader>

                <DrawerBody>

                    <Formik
                        initialValues={initialValues}
                        onSubmit={(values, actions) => {
                            updateTable({
                                MessageType: "CONFIG_UPDATE",
                                configData: {
                                    ...adminConfig,
                                    tableLimit: {
                                        ...adminConfig.tableLimit,
                                        Min_Bet: +values.Min_Bet,
                                        Max_Bet: +values.Max_Bet,
                                        Min_SideBet: +values.Min_SideBet,
                                        Max_SideBet: +values.Max_SideBet,
                                        Min_Tie: +values.Min_Tie,
                                        Max_Tie: +values.Max_Tie,
                                    },
                                    tableName: values.tableName,
                                    tableDifferential: +values.tableDifferential,

                                }
                            })

                            actions.setSubmitting(false)
                            onClose()
                        }}
                        enableReinitialze={true}
                    >
                        {props => (

                            <Grid
                                alignItems='center'
                                justifyContent='center'
                                templateColumns='repeat(12, 1fr)'
                                gap={2}
                                pb={4}
                                as='form'
                                id="betDetails"
                                onSubmit={props.handleSubmit}
                            >
                                <GridItem colSpan={3} height="100%">
                                    <FormControl as='fieldset' style={{ width: "auto", padding: "20px 5px 10px 5px", height: "100%", border: "1px solid #1f497d", color: "#1f497d" }}>
                                        <legend>Table</legend>
                                        <Box>
                                            <FormLabel htmlFor='tableName'>Name {tableName}</FormLabel>
                                            <Input
                                                name="tableName"
                                                id="tableName"
                                                onChange={props.handleChange('tableName')}
                                                value={props.values.tableName}
                                            />
                                        </Box>
                                        <Box>
                                            <FormLabel htmlFor='tableDifferential'>Table Differential - {tableDifferential}</FormLabel>
                                            <NumberInput
                                                id="tableDifferential"
                                                name="tableDifferential"
                                                maxW='200px'
                                                mr='2rem'
                                                mt='22px'
                                                value={props.values.tableDifferential}
                                                onChange={props.handleChange('tableDifferential')}
                                                size='md'
                                            >
                                                <NumberInputField height={14} fontSize='lg' />
                                                <NumberInputStepper>
                                                    <NumberIncrementStepper />
                                                    <NumberDecrementStepper />
                                                </NumberInputStepper>
                                            </NumberInput>
                                        </Box>
                                    </FormControl>
                                </GridItem>
                                <GridItem colSpan={3} height="100%">
                                    <fieldset style={{ width: "auto", padding: "20px 5px 10px 5px", height: "100%", border: "1px solid #1f497d", color: "#1f497d" }}>
                                        <legend>Main Bet</legend>
                                        <Box>
                                            <FormLabel htmlFor='Min_Bet'>Min - {Min_Bet}</FormLabel>
                                            <NumberInput
                                                id="Min_Bet"
                                                name="Min_Bet"
                                                maxW='200px'
                                                mr='2rem'
                                                mt='22px'
                                                value={props.values.Min_Bet}
                                                onChange={props.handleChange('Min_Bet')}
                                                size='md'
                                            >
                                                <NumberInputField height={14} fontSize='lg' />
                                                <NumberInputStepper>
                                                    <NumberIncrementStepper />
                                                    <NumberDecrementStepper />
                                                </NumberInputStepper>
                                            </NumberInput>
                                        </Box>
                                        <Box>
                                            <FormLabel htmlFor='Max_Bet'>Max - {Max_Bet}</FormLabel>
                                            <NumberInput
                                                id="Max_Bet"
                                                name="Max_Bet"
                                                maxW='200px'
                                                mr='2rem'
                                                mt='22px'
                                                value={props.values.Max_Bet}
                                                onChange={props.handleChange('Max_Bet')}
                                                size='md'
                                            >
                                                <NumberInputField height={14} fontSize='lg' />
                                                <NumberInputStepper>
                                                    <NumberIncrementStepper />
                                                    <NumberDecrementStepper />
                                                </NumberInputStepper>
                                            </NumberInput>
                                        </Box>
                                    </fieldset>
                                </GridItem>

                                <GridItem colSpan={3}>
                                    <fieldset style={{ width: "auto", padding: "20px 5px 10px 5px", height: "100%", border: "1px solid #1f497d", color: "#1f497d" }}>
                                        <legend>Side Bet</legend>
                                        <Box>
                                            <FormLabel htmlFor='Min_SideBet'>Min - {Min_SideBet}</FormLabel>
                                            <NumberInput
                                                id="Min_SideBet"
                                                name="Min_SideBet"
                                                maxW='200px'
                                                mr='2rem'
                                                mt='22px'
                                                value={props.values.Min_SideBet}
                                                onChange={props.handleChange('Min_SideBet')}
                                                size='md'
                                            >
                                                <NumberInputField height={14} fontSize='lg' />
                                                <NumberInputStepper>
                                                    <NumberIncrementStepper />
                                                    <NumberDecrementStepper />
                                                </NumberInputStepper>
                                            </NumberInput>
                                        </Box>
                                        <Box>
                                            <FormLabel htmlFor='Max_SideBet'>Max - {Max_SideBet}</FormLabel>
                                            <NumberInput
                                                id="Max_SideBet"
                                                name="Max_SideBet"
                                                maxW='200px'
                                                mr='2rem'
                                                mt='22px'
                                                value={props.values.Max_SideBet}
                                                onChange={props.handleChange('Max_SideBet')}
                                                size='md'
                                            >
                                                <NumberInputField height={14} fontSize='lg' />
                                                <NumberInputStepper>
                                                    <NumberIncrementStepper />
                                                    <NumberDecrementStepper />
                                                </NumberInputStepper>
                                            </NumberInput>
                                        </Box>
                                    </fieldset>
                                </GridItem>

                                <GridItem colSpan={3} height="100%">
                                    <fieldset style={{ width: "auto", padding: "20px 5px 10px 5px", height: "100%", border: "1px solid #1f497d", color: "#1f497d" }}>
                                        <legend>Pair Bet</legend>
                                        <Box>
                                            <FormLabel htmlFor='Min_Tie'>Min - {Min_Tie}</FormLabel>
                                            <NumberInput
                                                id="Min_Tie"
                                                name="Min_Tie"
                                                maxW='200px'
                                                mr='2rem'
                                                mt='22px'
                                                value={props.values.Min_Tie}
                                                onChange={props.handleChange('Min_Tie')}
                                                size='md'
                                            >
                                                <NumberInputField height={14} fontSize='lg' />
                                                <NumberInputStepper>
                                                    <NumberIncrementStepper />
                                                    <NumberDecrementStepper />
                                                </NumberInputStepper>
                                            </NumberInput>
                                        </Box>
                                        <Box>
                                            <FormLabel htmlFor='Max_Tie'>Max - {Max_Tie}</FormLabel>
                                            <NumberInput
                                                id="Max_Tie"
                                                name="Max_Tie"
                                                maxW='200px'
                                                mr='2rem'
                                                mt='22px'
                                                value={props.values.Max_Tie}
                                                onChange={props.handleChange('Max_Tie')}
                                                size='md'
                                            >
                                                <NumberInputField height={14} fontSize='lg' />
                                                <NumberInputStepper>
                                                    <NumberIncrementStepper />
                                                    <NumberDecrementStepper />
                                                </NumberInputStepper>
                                            </NumberInput>
                                        </Box>
                                    </fieldset>
                                </GridItem>
                            </Grid>
                        )}
                    </Formik>
                </DrawerBody>

                <DrawerFooter borderTopWidth='1px' >
                        <Button size="lg" variant='outline' mr={3} onClick={onClose}>
                            Cancel
                        </Button>
                        <Spacer />
                        <Button type="submit" form="betDetails" disabled={props.isSubmitting} size="lg" colorScheme='blue'>Submit</Button>
                </DrawerFooter>
            </DrawerContent>
        </Drawer >
    )
}