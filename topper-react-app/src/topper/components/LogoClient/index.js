import { Grid, GridItem, Image } from '@chakra-ui/react'
import { applySpec } from 'ramda'
import React from 'react'
import { connect } from 'react-redux'
import { Container, Scale2 } from './style'
import LogoImg from '../../assets/images/BIGB_TRANPARENT.png'

const LogoClient = ({
    license
}) => {

    return (
        <Container>
            <Grid
                templateColumns='repeat(12, 1fr)'
                templateRows='repeat(12, 1fr)'
            >
                <GridItem colSpan={12} rowSpan={12}>
                    <Image
                        className={Scale2}
                        w='65%'
                        h='65%'
                        objectFit='contain'
                        src={LogoImg}
                        alt='Logo'
                    />
                </GridItem>
            </Grid>
        </Container>
    )
}

const mapStateToProps = applySpec({
    license: () => { client: 'BigB' }
})

const mapDispatchToProps = {}

export default connect(mapStateToProps, mapDispatchToProps)(LogoClient)