import { css, } from '@emotion/css';

export const sectionClassName = css`
  height: 200%;
  top: 100%;
  flex: 1;
  transition: transform 0.13s, height 0.13s;

  > div {
    flex-flow: column wrap;
  }
`;

export const expandedSection = css`
  transform: translateY(-50%);
`;

export const toggleIconClass = css`
  position: absolute;
  right: 16px;
  top: 0;
  bottom: 0;
  margin: auto;
  cursor: pointer;
  transform: rotate(0deg);
  transition: transform 0.13s;
`;

export const expandedIconClass = css`
  transform: rotate(180deg);
`;

export const disabledIconClass = css`
  opacity: 0.4;
`;
