import styled from '@emotion/styled';
import { css} from '@emotion/css';

export const Container = styled('div')`
  display: inline-flex;
  flex: 1;
  flex-direction: row;
  align-items: center;
`;

export const ChartContainer = styled('div')`
  width: 36%;
  padding: 6px;
  border-color: inherit;
  border-right: none;
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const Table = styled('table')`
  border-collapse: collapse;
  height: 100%;
  width: 100%;
  box-sizing: padding-box;
  border: 1px solid;
  border-color: inherit;
  table-layout: fixed;

  tr {
    height: ${100 / 3}%;
  }

  td {
    border: 1px solid;
    border-color: inherit;
    padding: 0 4px 0 8px;
    text-align: center;
    box-sizing: border-box;
    overflow: hidden;

    &:first-child {
      padding: 0 4px;
      text-align: left;
    }

    &:not(:first-child) {
      width: 18%;
      padding: 0;
      span {
        font-family: Roboto;
        font-size: smaller;
        color: black;
      }
    }

    &:last-child {
      width: 22%;
      span {
        font-family: Roboto;
        font-size: smaller;
        color: black;
      }
    }
  }
`;

export const Label = styled.div`
  display: inline-flex;
  align-items: center;
  justify-content: flex-start;
  overflow: hidden;

  span {
    margin-top: 2px;
    font-family: Roboto;
    font-size: smaller;
    color: #900;
    padding-left: 4px;
  }
`;

export const noFlex = css`
  flex: none;
`;
