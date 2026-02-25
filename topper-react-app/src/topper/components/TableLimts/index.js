import { Grid, GridItem, Image } from '@chakra-ui/react'
import { applySpec } from 'ramda'
import React from 'react'
import { connect } from 'react-redux'
import { useAmount } from '../../../tykhe/bootstrap'
import { adminTableLimitSelector } from '../../../tykhe/bootstrap/store/selectors'
import { formatAmount } from '../../../tykhe/utils'
import { Container, Header, Limit, SideHeader } from './style'

const TableLimits = ({
    adminTableLimit
}) => {
    const {
        Min_Bet = 100,
        Max_Bet = 5000,
        Min_SideBet = 100,
        Max_SideBet = 2000,
        Min_Tie = 100,
        Max_Tie = 5000
    } = adminTableLimit

    const values = useAmount({
        values: {
            minBet: {
              value: Min_Bet,
              type: 'bet'
            },
            maxBet: {
              value: Max_Bet,
              type: 'bet'
            },
            minSideBet: {
              value: Min_SideBet,
              type: 'bet'
            },
            maxSideBet: {
              value: Max_SideBet,
              type: 'bet'
            },
            minTie: {
              value: Min_Tie,
              type: 'bet'
            },
            maxTie: {
              value: Max_Tie,
              type: 'bet'
            },
          }
      });

    return (
        <Container>
            <Grid
                templateColumns='repeat(60, 1fr)'
                templateRows='repeat(36, 1fr)'
                p={1}
                gap='1'
            >

                <GridItem colSpan={12} rowSpan={12}></GridItem>
                <GridItem className={Header} colSpan={12} rowSpan={12}>Table</GridItem>
                <GridItem className={Header} colSpan={12} rowSpan={12}>Tie Bet</GridItem>
                <GridItem className={Header} colSpan={12} rowSpan={12}>Pair Bet</GridItem>

                <GridItem colSpan={12} rowSpan={36}></GridItem>

                <GridItem className={SideHeader} colSpan={12} rowSpan={12}>Min:</GridItem>
                <GridItem className={Limit} colSpan={12} rowSpan={12}>{values.minBet}</GridItem>
                <GridItem className={Limit} colSpan={12} rowSpan={12}>{values.minSideBet}</GridItem>
                <GridItem className={Limit} colSpan={12} rowSpan={12}>{values.minTie}</GridItem>

                <GridItem className={SideHeader} colSpan={12} rowSpan={12}>Max:</GridItem>
                <GridItem className={Limit} colSpan={12} rowSpan={12}>{values.maxBet}</GridItem>
                <GridItem className={Limit} colSpan={12} rowSpan={12}>{values.maxSideBet}</GridItem>
                <GridItem className={Limit} colSpan={12} rowSpan={12}>{values.maxTie}</GridItem>

            </Grid>
        </Container>
    )
}

const mapStateToProps = applySpec({
    adminTableLimit: adminTableLimitSelector,
})

const mapDispatchToProps = {}

export default connect(mapStateToProps, mapDispatchToProps)(TableLimits)