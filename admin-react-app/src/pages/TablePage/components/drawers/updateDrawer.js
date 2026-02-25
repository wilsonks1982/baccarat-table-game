
import { ArrowBackIcon, ArrowForwardIcon, DeleteIcon, ExternalLinkIcon, LockIcon, UnlockIcon, WarningIcon, WarningTwoIcon } from "@chakra-ui/icons"
import {
    Tabs, TabList, TabPanels, Tab, TabPanel,
    Box,
    Button,
    Drawer,
    DrawerBody,
    DrawerCloseButton,
    DrawerContent,
    DrawerFooter,
    DrawerHeader,
    DrawerOverlay,
    FormLabel,
    Input,
    InputGroup,
    InputLeftAddon,
    InputRightAddon,
    Select,
    Stack,
    Textarea,
    useColorModeValue,
    useRadioGroup,
    HStack,
    useCheckboxGroup,
    Text,
    Flex,
    Spacer,
    Center,
    Divider,
    Image,
    VStack
} from "@chakra-ui/react"

import {
    NumberInput,
    NumberInputField,
    NumberInputStepper,
    NumberIncrementStepper,
    NumberDecrementStepper,
} from '@chakra-ui/react'

import {
    Accordion,
    AccordionItem,
    AccordionButton,
    AccordionPanel,
    AccordionIcon,
} from '@chakra-ui/react'

import { Grid, GridItem, SimpleGrid } from '@chakra-ui/react'

import React, { useState } from "react"
import { GAME_RESULT, NATURAL_WIN, PLACE_YOUR_BETS } from "../../../../constants"
import { BANKER_PAIR, PLAYER_PAIR } from "../../../../constants/betTypes"
import { Card } from "../../../../primitives"
import { CustomCheckbox } from "../CustomCheckbox"
import { RadioCard } from "../RadioCard"
import { RadioRankCard } from "../RadioRankCard"
import { RadioSuitCard } from "../RadioSuitCard"
import { handleOnClickRemoveAllResults, handleOnClickRemovePrevGame, handleOnClickSendCard, handleOnClickSendResult, handleOnClickStartBtnImg, handleOnClickToggleAutoDraw, handleOnClickToggleAutoPlay } from "../../utils"

const getCardNameFormat = (suit, rank) => {
    let formattedRank = '2'
    switch (rank) {
        case '10':
            formattedRank = 't'; break;
        case 'J':
            formattedRank = 'j'; break;
        case 'Q':
            formattedRank = 'q'; break;
        case 'K':
            formattedRank = 'k'; break;
        case 'A':
            formattedRank = 'a'; break;
        default:
            formattedRank = rank;

    }

    let formattedSuit = 'c'
    switch (suit) {
        case 'Clubs':
            formattedSuit = 'c'; break;
        case 'Diamonds':
            formattedSuit = 'd'; break;
        case 'Hearts':
            formattedSuit = 'h'; break;
        case 'Spades':
            formattedSuit = 's'; break;
        default:
            formattedSuit = 'c'
    }

    return formattedRank + formattedSuit

}

const getCardColor = (suit) => {
    switch (suit) {
        case 'Clubs': return 'blackAlpha'
        case 'Diamonds': return 'red'
        case 'Hearts': return 'red'
        case 'Spades': return 'blackAlpha'
        default: return 'blackAlpha'
    }
}

export function UpdateDrawer(props) {

    const { isOpen, onClose, gameStatus, updateTable, toast, roundId = -1, adminConfig } = props

    const { autoDraw = false, autoPlay = false } = adminConfig

    const colors = useColorModeValue(
        ['red.50', 'blue.50', 'yellow.50'],
        ['red.900', 'blue.900', 'yellow.900'],
    )
    const [tabIndex, setTabIndex] = useState(0)
    const [handValue, setHandValue] = useState(0)
    const [playerHandValue, setPlayerHandValue] = useState(0)
    const [bankerHandValue, setBankerHandValue] = useState(0)
    const bg = colors[tabIndex]

    /* Colored Boxes as Winner radio buttons */
    const winnerOptions = ['Player', 'Banker', 'Tie']
    const [winner, setWinnerValue] = React.useState('Player')

    const { getRootProps: getWinnerRootProps, getRadioProps: getWinnerRadioProps } = useRadioGroup({
        name: 'winner',
        defaultValue: 'Player',
        onChange: setWinnerValue,
    })
    const { group: winnerGroup } = getWinnerRootProps()

    /* Colored Boxes as Card Suit radio buttons */
    const suitOptions = ['Clubs', 'Diamonds', 'Hearts', 'Spades']
    const [suit, setSuitValue] = React.useState('Clubs')

    const { getRootProps: getSuitRootProps, getRadioProps: getSuitRadioProps } = useRadioGroup({
        name: 'suit',
        defaultValue: 'Clubs',
        onChange: setSuitValue,
    })
    const { group: suitGroup } = getSuitRootProps()

    /* Colored Boxes as Card Rank radio buttons */
    const rankOptions = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A']
    const [rank, setRankValue] = React.useState('A')

    const { getRootProps: getRankRootProps, getRadioProps: getRankRadioProps } = useRadioGroup({
        name: 'rank',
        defaultValue: 'A',
        onChange: setRankValue,
    })
    const { group: rankGroup } = getRankRootProps()


    /* Custom Checkbox for Side Bets */
    const { value, getCheckboxProps } = useCheckboxGroup({
        defaultValue: [],
    })

    var pairStatus = ''
    if (value.includes(BANKER_PAIR) && value.includes(PLAYER_PAIR)) {
        pairStatus = 'Both Pair'
    } else if (value.includes(BANKER_PAIR)) {
        pairStatus = 'Banker Pair'
    } else if (value.includes(PLAYER_PAIR)) {
        pairStatus = 'Player Pair'
    }


    var naturalStatus = ''
    if (value.includes(NATURAL_WIN)) {
        naturalStatus = 'Natural'
    }


    return (
        <Drawer
            size='md'
            isOpen={isOpen}
            placement='bottom'
            onClose={onClose}
        >
            <DrawerOverlay />
            <DrawerContent>
                <DrawerCloseButton />
                <DrawerHeader fontSize='3xl' bg={bg}>
                    Manual Updates
                </DrawerHeader>

                <DrawerBody  >
                    <Tabs
                        isFitted={false}
                        align='end'
                        size='lg'
                        index={tabIndex}
                        variant='enclosed-colored'
                        onChange={(index) => setTabIndex(index)}
                    >
                        <TabList>
                            <Tab fontSize='x-large'>Result Entry</Tab>
                            <Tab fontSize='x-large'>Card Entry</Tab>
                            {/* <Tab fontSize='x-large'>Developer</Tab> */}
                        </TabList>
                        <TabPanels>
                            <TabPanel>
                                <Grid templateColumns='repeat(24, 1fr)' gap={2} pb={4}>
                                    <GridItem colSpan={5}>
                                        <Flex align='left' justify='left'>
                                            <Stack direction='column' spacing={10} >
                                                <Button
                                                    leftIcon={<ArrowBackIcon />}
                                                    colorScheme='orange'
                                                    variant='outline'
                                                    onClick={(e) => handleOnClickRemovePrevGame(e, { updateTable, toast })}
                                                >
                                                    Remove Last Result
                                                </Button>
                                                <Button
                                                    leftIcon={<DeleteIcon />}
                                                    colorScheme='red'
                                                    variant='outline'
                                                    onClick={(e) => handleOnClickRemoveAllResults(e, { updateTable, toast })}
                                                >
                                                    Clear All Results
                                                </Button>
                                            </Stack>
                                        </Flex>
                                    </GridItem>
                                    <GridItem>
                                        <Divider orientation='vertical' />
                                    </GridItem>
                                    <GridItem colSpan={4}>
                                        <VStack gap='10px'>
                                            <CustomCheckbox {...getCheckboxProps({ value: PLAYER_PAIR })} />
                                            <CustomCheckbox {...getCheckboxProps({ value: BANKER_PAIR })} />
                                            <CustomCheckbox {...getCheckboxProps({ value: NATURAL_WIN })} />
                                        </VStack>
                                    </GridItem>
                                    <GridItem colSpan={1}></GridItem>
                                    <GridItem colSpan={7}>
                                        <VStack gap='40px'>
                                            <HStack gap='20px' {...winnerGroup}>
                                                {winnerOptions.map((value) => {
                                                    const radio = getWinnerRadioProps({ value })
                                                    return (
                                                        <RadioCard key={value} {...radio}>
                                                            {value}
                                                        </RadioCard>
                                                    )
                                                })}
                                            </HStack>
                                            <Button
                                                rightIcon={<ExternalLinkIcon />}
                                                size='lg'
                                                fontSize='2xl'
                                                width='400px'
                                                height='80px'
                                                colorScheme={winner == 'Player' ? 'blue' : winner == 'Banker' ? 'red' : 'green'}
                                                variant='solid'
                                                borderRadius='3xl'
                                                onClick={(e) => handleOnClickSendResult(e, { 
                                                    updateTable, 
                                                    toast, 
                                                    winner, 
                                                    pairStatus, 
                                                    naturalStatus, 
                                                    roundId, 
                                                    handValue, 
                                                    playerHandValue, 
                                                    bankerHandValue })}
                                            >
                                                Result - {winner} Win {pairStatus} {naturalStatus}
                                            </Button>
                                        </VStack>
                                    </GridItem>
                                    <GridItem colSpan={2}></GridItem>
                                    <GridItem colSpan={4}>
                                        {/* <Box>
                                            <FormLabel htmlFor='CardHandValue'>Score - {handValue}</FormLabel>
                                            <NumberInput
                                                id="CardHandValue"
                                                name="CardHandValue"
                                                maxW='200px'
                                                mr='2rem'
                                                mt='22px'
                                                value={handValue}
                                                onChange={setHandValue}
                                                size='md'
                                            >
                                                <NumberInputField height={14} fontSize='lg' />
                                                <NumberInputStepper>
                                                    <NumberIncrementStepper />
                                                    <NumberDecrementStepper />
                                                </NumberInputStepper>
                                            </NumberInput>
                                        </Box> */}
                                        <Box>
                                            <FormLabel htmlFor='PlayerHandValue'>Player Score - {playerHandValue}</FormLabel>
                                            <NumberInput
                                                id="PlayerHandValue"
                                                name="PlayerHandValue"
                                                maxW='200px'
                                                mr='2rem'
                                                mt='22px'
                                                value={playerHandValue}
                                                onChange={setPlayerHandValue}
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
                                            <FormLabel htmlFor='BankerHandValue'>Banker Score - {bankerHandValue}</FormLabel>
                                            <NumberInput
                                                id="BankerHandValue"
                                                name="BankerHandValue"
                                                maxW='200px'
                                                mr='2rem'
                                                mt='22px'
                                                value={bankerHandValue}
                                                onChange={setBankerHandValue}
                                                size='md'
                                            >
                                                <NumberInputField height={14} fontSize='lg' />
                                                <NumberInputStepper>
                                                    <NumberIncrementStepper />
                                                    <NumberDecrementStepper />
                                                </NumberInputStepper>
                                            </NumberInput>
                                        </Box>
                                    </GridItem>

                                </Grid>

                            </TabPanel>
                            <TabPanel>

                                <Grid templateColumns='repeat(10, 1fr)' gap={2} pb={4}>

                                    <GridItem colSpan={3}>
                                        <VStack>
                                            <Text fontSize='24px' marginRight='50%' pb={4}  >Suit - {suit}</Text>
                                            <SimpleGrid gap='15px' {...suitGroup}>
                                                {suitOptions.map((value) => {
                                                    const radio = getSuitRadioProps({ value })
                                                    return (
                                                        <RadioSuitCard key={value} {...radio}>
                                                            {value}
                                                        </RadioSuitCard>
                                                    )
                                                })}
                                            </SimpleGrid>
                                        </VStack>
                                    </GridItem>
                                    <GridItem colSpan={5}>
                                        <VStack>
                                            <Text fontSize='24px' marginRight='80%' pb={4} >Rank - {rank}</Text>
                                            <SimpleGrid columns={5} spacingX='15px' spacingY='15px' {...rankGroup}>
                                                {rankOptions.map((value) => {
                                                    const radio = getRankRadioProps({ value })
                                                    return (
                                                        <RadioRankCard key={value} suit={suit} {...radio}>
                                                            {value}
                                                        </RadioRankCard>
                                                    )
                                                })}
                                            </SimpleGrid>
                                        </VStack>
                                    </GridItem>

                                    <GridItem colSpan={2}>
                                        <VStack align='center' justify='end' spacing={10} marginTop='20%'>
                                            <Card
                                                name={getCardNameFormat(suit, rank)}
                                                width={100}
                                                height={150}
                                                onClick={(e) => handleOnClickSendCard(e, { updateTable, toast, suit, rank })}
                                            />
                                            <Button
                                                rightIcon={<ExternalLinkIcon />}
                                                size='lg'
                                                colorScheme={getCardColor(suit)}
                                                variant='solid'
                                                height='16'
                                                borderRadius='3xl'
                                                fontSize='24px'
                                                onClick={(e) => handleOnClickSendCard(e, { updateTable, toast, suit, rank })}
                                            >
                                                Send Card - {rank} of {suit}
                                            </Button>
                                        </VStack>
                                    </GridItem>
                                </Grid>



                            </TabPanel>
                            {/* <TabPanel>
                                <Grid templateColumns='repeat(12, 1fr)'>
                                    <GridItem colSpan={2}>
                                        <VStack spacing='24px'>


                                            <Divider />

                                            {(autoDraw == true) &&
                                                <Button leftIcon={<LockIcon />}
                                                    colorScheme='green'
                                                    variant='solid'
                                                    onClick={(e) => handleOnClickToggleAutoDraw(e, { updateTable, toast })}
                                                >
                                                    Switch OFF Auto Card Draw
                                                </Button>}
                                            {(autoDraw == false) &&
                                                <Button leftIcon={<UnlockIcon />}
                                                    colorScheme='red'
                                                    variant='solid'
                                                    onClick={(e) => handleOnClickToggleAutoDraw(e, { updateTable, toast })}
                                                >
                                                    Switch ON Auto Card Draw
                                                </Button>
                                            }
                                            {(autoPlay == true) &&
                                                <Button leftIcon={<LockIcon />}
                                                    colorScheme='green'
                                                    variant='solid'
                                                    onClick={(e) => handleOnClickToggleAutoPlay(e, { updateTable, toast })}
                                                >
                                                    Switch OFF Auto Play
                                                </Button>}
                                            {(autoPlay == false) &&
                                                <Button leftIcon={<UnlockIcon />}
                                                    colorScheme='red'
                                                    variant='solid'
                                                    onClick={(e) => handleOnClickToggleAutoPlay(e, { updateTable, toast })}
                                                >
                                                    Switch ON Auto Play
                                                </Button>}
                                        </VStack>
                                    </GridItem>
                                </Grid>
                            </TabPanel> */}
                        </TabPanels>
                    </Tabs>

                </DrawerBody>

            </DrawerContent>
        </Drawer>
    )
}