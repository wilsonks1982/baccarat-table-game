import { css } from "@emotion/react";
import styled from "@emotion/styled";

import bgImage from "../../assets/images/Background.png";

export const Container = styled.div`
  width: 1920px;
  height: 1200px;
  position: relative;
  overflow: hidden;

  background-image: url(${bgImage});
  background-repeat: no-repeat;
  background-size: cover;
  background-position: top;

  padding-top: 60px;  
`;

export const LeftBox = styled.div`
    position: absolute;
    width: 520px;
    height: 590px;
    left: -125px;
    top: -179.73px;

    /* Box */

    background: #C1E3D6;
    border-radius: 40px;
    transform: rotate(-45deg);
    z-index: 0;
    overflow: hidden;
`

export const RightBox = styled.div`
    position: absolute;
    width: 550px;
    height: 590px;
    left: 1479px;
    top: 854px;

    /* Box */

    background: #C1E3D6;
    border-radius: 40px;
    transform: rotate(-45deg);
    z-index: 0;
    overflow: hidden;
`


