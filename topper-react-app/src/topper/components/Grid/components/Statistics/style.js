import { css, } from '@emotion/css';

export const showStatisticsClassName = css`
  opacity: 1;
`;

export const statisticsClassName = css`
  transition: opacity 0.16s;
  opacity: 0;

  .circle {
    fill: none;

    &.progress {
      stroke: white;
    }
  }

  .banker {
    transform: translate(150px, 54px);
    text-anchor: end;
    .icon{
    text-anchor: start;
      transform: translate(20px, 0);
    }
    .circle:not(.progress){
      stroke: #EF000B;
    }
    &.portrait {
      transform: translate(322px, 90px);
      &.superSix {
        transform: translate(325px, 90px);
      }
      &.tiger, &.batsman {
        transform: translate(322px, 56px);
      }
    }
    &.tiger, &.batsman {
      &:not(.portrait){
        transform: translate(528px, 50px);
      }

      .circle:not(.progress) {
        stroke: #0094FF;
      }
    }
    &.superSix:not(.portrait) {
      transform: translate(226px, 54px);
    }
  }

  .player {
    transform: translate(10.5px, 54px);
    .circle:not(.progress){
      stroke: #0094FF;
    }
    &.portrait {
      transform: translate(10px, 90px);
      &.dragon, &.bowler {
        transform: translate(10px, 56px);
      }
    }
    &.dragon, &.bowler {
      transform: translate(10.5px, 50px);
      .circle:not(.progress) {
        stroke: #EF000B;
      }
    }
  }  
  .tie {
     transform: translate(30px, 44px);
    .circle:not(.progress) {
      stroke: #30D832;
    }

    &.portrait {
      transform: translate(170px, 85px);
    }
  }
`;
