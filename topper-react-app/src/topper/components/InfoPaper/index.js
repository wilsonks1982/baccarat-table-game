import { Modal, ModalContent, ModalOverlay } from "@chakra-ui/react";
import { applySpec } from "ramda";
import React from "react";
import { connect } from "react-redux";
import { adminShowInfoPaperSelector, adminTableDifferentialSelector, adminTableLimitSelector } from "../../../tykhe/bootstrap/store/selectors";
import { Container, MainBetMultiple, Minimum, SideBetMultiple, TableDifferential, TableMaximum, TableMinimum } from "./style";

function InfoPaper({
    showInfoPaper,
    adminTableLimits,
    tableDifferential,
}) {
    const { Min_Bet = 100, Max_Bet = 5000, Min_SideBet = 100, Max_SideBet = 2000, Min_Tie = 100, Max_Tie = 5000 } = adminTableLimits

    return (
        <Modal isCentered isOpen={showInfoPaper}>
            <ModalOverlay
                bg='blackAlpha.300'
                backdropFilter='blur(10px)'
            />
            <ModalContent minH='1080px'>
                <Container>
                    <Minimum>{Min_Bet}</Minimum>
                    <TableDifferential>{tableDifferential}</TableDifferential>
                    <TableMinimum>{Min_Bet}</TableMinimum>
                    <TableMaximum>{Max_Bet}</TableMaximum>
                    <MainBetMultiple>{Min_Bet}</MainBetMultiple>
                    <SideBetMultiple>{Min_SideBet}</SideBetMultiple>
                </Container>
            </ModalContent>
        </Modal>
    )
}

export default connect(
    applySpec({
        showInfoPaper: adminShowInfoPaperSelector,
        adminTableLimits: adminTableLimitSelector,
        tableDifferential: adminTableDifferentialSelector,
    })
)(InfoPaper)