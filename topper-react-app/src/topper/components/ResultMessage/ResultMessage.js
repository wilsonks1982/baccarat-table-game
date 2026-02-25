import React, { Fragment, } from 'react';
import { cx, } from '@emotion/css';
import { connect, } from 'react-redux';
import { applySpec, } from 'ramda';
import { Bowser, } from '../../../tykhe/primitives';
import { WinnerList, WinAnimation, } from '../../../tykhe/components';
import {
  number, oneOfType, shape, string, bool, array, func,
} from 'prop-types';
import { hex2rgba, } from '../../../tykhe/utils';
import { ALPHA, NEIGHBOURS_LENGTH, } from './constants';
import { getNeighbourNumbers, getNumberColor, extractTableBetNumber, } from '../../utils/betUtils';
import { winningNumberSelector, isAmericanRouletteSelector, } from '../../store/selectors';
import {
  StyledAmount,
  CenterWrapper,
  Container,
  mobileContainerStyle,
  mobileResultTitleStyle,
  ResultTitle,
  TipButton,
  WinMessage,
  LeftSideNumber,
  WinNumber,
  RightSideNumber,
} from './style';

const getNumberStyle = (num, alpha) => ({
  background: hex2rgba(getNumberColor(num), alpha),
});

const renderNeighboursShape = ([ left, winner, right, ]) => (
  <Fragment>
    <LeftSideNumber style={getNumberStyle(left, ALPHA.LEFT)}>
      {extractTableBetNumber(left)}
    </LeftSideNumber>
    <WinNumber style={getNumberStyle(winner, ALPHA.CENTER)}>
      {extractTableBetNumber(winner)}
    </WinNumber>
    <RightSideNumber style={getNumberStyle(right, ALPHA.RIGHT)}>
      {extractTableBetNumber(right)}
    </RightSideNumber>
  </Fragment>
);

const ResultMessage = ({
  resultTitle,
  dealerName,
  winAmount,
  tipLabel,
  winningNumber,
  isWinner,
  winnerList,
  toggleTips,
  onTipsClick = () => {},
  tipsEnabled,
  tipTheDealer,
  american,
  className,
  ...props
}) => {
  const numbersArr = getNeighbourNumbers({
    index: winningNumber + 100,
    nrOfNeighbors: NEIGHBOURS_LENGTH,
    american,
  });

  return (
    <Bowser>
      {({ isHandheld, }) => (
        <Container {...props} className={cx({ [mobileContainerStyle]: isHandheld, }, className)}>
          {isWinner && <WinAnimation />}
          <ResultTitle className={cx({ [mobileResultTitleStyle]: isHandheld, })}>
            {resultTitle}
          </ResultTitle>
          <CenterWrapper>
            {renderNeighboursShape(numbersArr)}
          </CenterWrapper>
          {isWinner && (
            <WinMessage>
              {winAmount.label}
              <StyledAmount>
                {winAmount.value}
              </StyledAmount>
            </WinMessage>
          )}
          {/* {isHandheld && <WinnerList list={winnerList} speed={150} />} */}
          {tipsEnabled && isWinner && (
            <TipButton
              onClick={() => {
                isHandheld ? toggleTips() : onTipsClick();
              }}
            >
              {tipTheDealer}
            </TipButton>
          )}
        </Container>
      )}
    </Bowser>
  );
};

const valueType = shape({
  currency: string,
  value: oneOfType([ number, string, ]),
  sign: string,
  label: string,
});

ResultMessage.propTypes = {
  resultTitle: string,
  dealerName: string,
  winningNumber: number,
  isWinner: bool,
  winAmount: valueType,
  tipLabel: string,
  winnerList: array,
  toggleTips: func,
  onTipsClick: func,
  tipsEnabled: bool,
  tipTheDealer: string,
  american: bool,
};

ResultMessage.defaultProps = {
  isWinner: false,
  winnerList: [],
};

const mapStateToProps = applySpec({
  winningNumber: winningNumberSelector,
  american: isAmericanRouletteSelector,
});

export default connect(mapStateToProps)(ResultMessage);
