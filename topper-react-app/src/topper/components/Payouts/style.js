import styled from '@emotion/styled';
import { css, } from '@emotion/css';
import { theme, } from '../../../tykhe/bootstrap';

const { palette, } = theme;

// Dragon Tiger and Cricket War don't have a 'side bets' group inside payouts table
const NO_SIDEBETS_HEADER = [ 24, 45, ];

const SIDEBETS_HEADER_POSITION = {
  2: 4,
  20: 4,
  21: 5,
  25: 5,
  26: 4,
};

const getSideBetsStyle = (gameId) => !NO_SIDEBETS_HEADER.includes(Number(gameId)) && css`
    table tbody tr:nth-child(${SIDEBETS_HEADER_POSITION[gameId] || 4}) {
      text-transform: uppercase;
      color: #fff;
      text-overflow: ellipsis;
      overflow: hidden;
      white-space: nowrap;
    }
`;

export const Container = styled.div`
  position: relative;
  display: flex;
  justify-content: center;
  table tbody tr:hover {
    background: ${palette.background};
  }
  ${({ gameId, }) => getSideBetsStyle(gameId)}
`;
