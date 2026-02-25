import styled from '@emotion/styled';
import { theme, } from '../../../tykhe/bootstrap';
import { hex2rgba, } from '../../../tykhe/utils';

const { palette, tints, } = theme;

export const Container = styled.div`
  height: 100%;
  border: 1px solid ${hex2rgba(palette.foreground, tints.darker)};
  margin-right: 4px;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  grid-auto-rows: minmax(16.6667%, auto);
  flex: 1;
`;

export const GridItem = styled.div`
  font-size: 13px;
  color: ${palette.primaryContrast};
  align-self: center;
  justify-self: center;
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
`;
