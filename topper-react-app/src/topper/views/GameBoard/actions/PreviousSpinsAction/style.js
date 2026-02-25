import { css, } from '@emotion/css';

import { theme, } from '../../../../../tykhe/bootstrap';

const { palette, } = theme;

export const portraitClassName = css`
  flex-flow: column nowrap;
  justify-content: flex-start;
  height: auto;
  padding: 4px 2px;
  margin: 0;
  border-radius: 8px 0 0 8px;
  background: ${palette.background};
  right: 0;
  position: relative;

  @media all and (orientation: landscape) {
    margin: 0;
  }
`;
