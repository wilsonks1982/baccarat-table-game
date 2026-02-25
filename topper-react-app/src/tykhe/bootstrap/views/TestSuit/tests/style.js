import { css, keyframes } from '@emotion/css';
import styled from '@emotion/styled';
import { theme } from '../../../../primitives/theme';
import { hex2rgba } from '../../../../utils';

const  {palette, typography } = theme;

export const ENTER_TIME = 300;

const fadeIn = keyframes`
    from{opacity:0}
    to{opacity:1}
`
const flexCenter = css`
    justify-content:center;
    align-items:center;
`

export const Container = styled.div`
    background: ${hex2rgba(palette.primary, 0.7)};
    color: ${palette.primaryContrast};
    display:flex;
    justify-content:center;
    align-content:center;
    align-items:center;
    text-align:center;
    position:absolute;
    right:0;
    top:0;
    height:100%;
    width:100%;
    z-index:21;
    user-select:none;
    opacity:1;
    font-family:sans-serif;
    font-size:14px;
    animation: ${fadeIn} ${ENTER_TIME / 1000}s linear 1;
`

export const Wrapper = styled.div`
    border-radius:8px;
    background-color:${palette.background};
    box-shadow:0 24px 36px 0 ${hex2rgba(palette.background, 0.5)};
    padding:12px 16px;
    min-width:300px;"
`

export const Layout = styled.div`
    display: grid;
    grid-template-columns: 18rem 1fr;
    grid-template-rows: 80px 1fr 80px;
    min-height: 100%;
    min-width: 100%;
`
export const Header = styled.div`
    background-color: ${hex2rgba('#93c5fd', 0.5)};
    grid-area: 1 / 1 / 2 / 3;
    display: flex;
    flex-direction: row;
    justify-content: flex-end;
    align-items: flex-start;
`
export const Aside = styled.div`
    grid-area: 2 / 1 / 4 / 2;
`
export const Main = styled.div`
    grid-area: 2 / 2 / 3 / 3;
    display: flex;
    flex-direction: column;
    flex-wrap: nowarap;
    justify-content: flex-start;
    align-items: center;

`
export const Footer = styled.div`
    background-color: ${hex2rgba('#92400e', 0.5)};
    grid-area: 3 / 2 / 4 / 3;
`
export const SideBar = styled.div`
    background-color: ${hex2rgba('#1e40af', 0.5)};
    height: 100%;
    font-family:Roboto, sans-serif;
    font-size: 1.5rem;
    color: #fff;
`





export const FormContainer = styled.div`
    width: 80%;
    border-radius: 5px;
    background-color: #f2f2f2;
    color: #000;
    padding-bottom: 20px;
    padding-right: 20px;
    padding-left: 20px;
    font-family:Roboto, sans-serif;
    font-size: 1.2rem;
`
export const FormRow = styled.div`
    :after {
        content: "";
        display: table;
        clear: both;
    }
`

export const Col25 = styled.div`
    float: left;
    width: 25%;
    margin-top: 6px;

    @media screen and (max-width: 600px) {
        width: 100%;
        margin-top: 0;
    }
`

export const Col75 = styled.div`
    float: left;
    width: 75%;
    margin-top: 6px;

    @media screen and (max-width: 600px) {
        width: 100%;
        margin-top: 0;
    }
`

export const FormLabel = styled.label`
    padding: 12px 12px 12px 0;
    display: inline-block;
`



export const FormInputCommon = styled.input`
    width: 80%;
    padding: 12px;
    border: 1px solid #ccc;
    border-radius: 4px;
    resize: vertical;
`
export const FormInputText = styled(FormInputCommon)`
`
export const FormInputTextArea = styled(FormInputCommon)`
`
export const FormInputSubmit = styled(FormInputCommon)`
    width: 10%;
    margin-top: 20px;
    background-color: #4CAF50;
    color: white;
    padding: 12px 20px;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    float: right;

    :hover {
        background-color: #45a049;
    }

    @media screen and (max-width: 600px) {
        width: 100%;
        margin-top: 0;
    }
`
export const FormSelect = styled(FormInputCommon)`
`

export const FormHeader = styled.h5`
    color: #000;
    font-size: 3rem;
    margin-block-start: 1em;
    margin-block-end: 1em;
    margin-inline-start: 0px;
    margin-inline-end: 0px;
`

export const DropDown = styled.select`
    font-family: Roboto, sans-serif;
    font-weight: 700;
    color: #444;
    line-height: 1;
    padding: .6em 1.4em .5em .8em;
    width: 80%;
    max-width: 100%; /* useful when width is set to anything other than 100% */
    box-sizing: border-box;
    margin: 0;
    border: 1px solid #aaa;
    box-shadow: 0 1px 0 1px rgba(0,0,0,.04);
    border-radius: .5em;
    -moz-appearance: none;
    -webkit-appearance: none;
    appearance: none;
    background-color: #fff;

    background-image: url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23007CB2%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E'),
      linear-gradient(to bottom, #ffffff 0%,#e5e5e5 100%);
    background-repeat: no-repeat, repeat;
    /* arrow icon position (1em from the right, 50% vertical) , then gradient position*/
    background-position: right .7em top 50%, 0 0;
    /* icon size, then gradient */
    background-size: .65em auto, 100%;
  }

  /* Hover style */
  :hover {
    border-color: #888;
  }
  /* Focus style */
  :focus {
    border-color: #aaa;
    /* It'd be nice to use -webkit-focus-ring-color here but it doesn't work on box-shadow */
    box-shadow: 0 0 1px 3px rgba(59, 153, 252, .7);
    box-shadow: 0 0 0 3px -moz-mac-focusring;
    color: #222; 
    outline: none;
  }
  
  option {
    font-weight:normal;
  }
  
   {
    background-position: left .7em top 50%, 0 0;
    padding: .6em .8em .5em 1.4em;
  }
  
  :disabled {
    color: graytext;
    background-image: url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22graytext%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E'),
      linear-gradient(to bottom, #ffffff 0%,#e5e5e5 100%);
  }
  
  :disabled:hover {
    border-color: #aaa;
  }
`

export const DropDownGroup = styled.optgroup`
    font-family: Roboto, sans-serif;
    font-size: 1rem;
    color: #000;
    background-color: #fff;
`