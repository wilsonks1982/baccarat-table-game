import styled from "@emotion/styled";

import infoPaperImg from '../../assets/images/PAPER.png'

export const Container = styled.div`
    position: absolute;
    top: 0%;
    left: 0%;
    width: 100%;
    height: 100%;
    z-index: 110;

    background-image: url(${infoPaperImg});
    background-repeat: no-repeat;
    background-size: contain;
    background-position: top;
`

export const Minimum = styled.span`
    position: absolute;
    top: 23%;
    left: 54%;
    font-family: fantasy;
    font-size: 40px;
    color: #000;
`

export const TableDifferential = styled.span`
    position: absolute;
    top: 31.6%;
    left: 54%;
    font-family: fantasy;
    font-size: 40px;
    color: #000;
`

export const TableMinimum = styled.span`
    position: absolute;
    top: 53%;
    left: 55%;
    font-family: 'Roboto';
    font-size: 34px;
    color: rgb(0, 0, 0);

`

export const TableMaximum = styled.span`
    position: absolute;
    top: 60.7%;
    left: 55%;
    font-family: 'Roboto';
    font-size: 34px;
    color: rgb(0, 0, 0);
`

export const MainBetMultiple = styled.span`
    position: absolute;
    top: 71%;
    left: 64.5%;
    font-family: 'Roboto';
    font-size: 23px;
    color: rgb(0, 0, 0);
`

export const SideBetMultiple = styled.span`
    position: absolute;
    top: 74%;
    left: 64.5%;
    font-family: 'Roboto';
    font-size: 23px;
    color: rgb(0, 0, 0);
`