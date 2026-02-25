import { css } from "@emotion/react";
import styled from "@emotion/styled";
import { hex2rgba } from "../../utils";
import { theme } from "../theme";

const { palette, tints } = theme;


const commonStyle = css`
  display:inline-flex;
  justify-content:center;
  align-items:center;
`


export const disabledClassName = css`
  :hover{
    > svg{
      color:${palette.foreground};
      fill:${palette.foreground};
    }
  }
  
  :active{
    > svg{
      color:${palette.foreground};
      fill:${palette.foreground};
    }
  }
`;


export const customColorClassName = css`
  > svg{
    color:inherit;
    fill:inherit;
  }
  
  :hover{
    > svg{
      color:inherit;
      fill:inherit;
    }
  }
  
  :active{
    > svg{
      color:inherit;
      fill:inherit;
    }
  }
`;



export const Container = styled.div`
   ${commonStyle};

  > svg{
    width:100%;
    height:100%;
  };

  ${({isHandheld}) => (
    !isHandheld && 
       css`
       :hover{
          > svg{
            color:${palette.accent};
            fill:${palette.accent};
          }
        }
      `    
    )
  };

  :active{
    > svg{
      fill: ${hex2rgba(palette.accent, tints.primary)};
      color: ${hex2rgba(palette.accent, tints.primary)};
    }
  }
`;


export const ContainerWithoutTheme = styled.div`
  ${commonStyle};

  > svg{
    width:100%;
    height:100%;
  }
`;

