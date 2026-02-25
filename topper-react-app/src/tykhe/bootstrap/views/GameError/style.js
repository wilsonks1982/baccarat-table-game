import { css } from "@emotion/css";
import styled from "@emotion/styled";
import { hex2rgba } from "../../../utils";
import { theme } from "../../theme";

const { palette } = theme

export const Container = styled.div`
    position:fixed;
    z-index:20;
    top:0;
    left:0;
    width:100vw;
    
    height:100vh;
    display:flex;
    flex-flow:column nowrap;
    align-items:center;
    justify-content:center;

    background-position:center;
    background-repeat:no-repeat;
    background-size:cover;
    color:${palette.primaryContrast};

`

export const Message = styled.div`
  width:80%;
  max-width:500px;
  text-align:center;
`

export const iconClassName = css`
  > svg{
      color:${palette.primaryContrast};
      fill:${palette.primaryContrast};
      :hover{
        color:${palette.primaryContrast};
        fill:${palette.primaryContrast};
      }
    }
`



export const Action = styled.button`
  margin:0;
  padding:0;
  outline:none;
  background:transparent;
  width:134px;
  height:50px;
  border:2px solid ${hex2rgba(palette.foreground, 0.2)};
  border-radius:8px;
  font-family:'Roboto',sans-serif;
  font-size:20px;
  font-weight:500;
  text-transform:uppercase;
  color: ${hex2rgba(palette.foreground, 0.87)};
  margin-top:28px;

  :hover{
    color:${palette.primaryContrast};
    fill:${palette.primaryContrast};
  }
  

`

export const Title = styled.h1`
  font-size:20px;
`


export const Description = styled.p`
  font-size:14px;
  width:100%;
  margin:0;
  margin-top:8px;
`


export const Link = styled.a`
  font-family:'Roboto',sans-serif;
  font-size:21px;
  color:${palette.primaryContrast};
  margin-top:28px;
  text-align:center;
`

