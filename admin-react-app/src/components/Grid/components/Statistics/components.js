/* eslint-disable max-len */
import React, { Fragment, } from 'react';
import { cx, } from '@emotion/css';
import { number, string, } from 'prop-types';
import {
  length, filter, multiply, path, sortBy, subtract, divide, toLower, includes,
} from 'ramda';
import { BANKER, } from '../../../../constants';

const setFontSize = (symbol, size) => multiply(subtract(1, divide(length(symbol), 7)), size);

const isBanker = includes(toLower(BANKER));

const getAmountPosition = (className, symbol, size) => (isBanker(className) ? (size - symbol.length) : (-size / (symbol.length - 1)));

export const StatisticsContainer = ({ children, ...rest }) => {
  const elements = sortBy(
    path([ 'props', 'index', ]),
    filter(path([ 'props', 'visible', ]), children)
  );

  return (
    <g {...rest} textAnchor="right" fill="#FFF">
      {elements.map((element, i) => (
        <g key={`${i}stats`} transform={`translate(0, ${(i * 16)})`}>
          {element}
        </g>
      ))}
    </g>
  );
};

export const StatisticsPercent = ({ progress, }) => (
  <Fragment>
    <g transform="translate(14, 0)" fontFamily="Helvetica" fontSize="10" fontWeight="normal">
      <text>
        <tspan x="0.4" y="10">
          { `${progress.toFixed(0)}%`}
        </tspan>
      </text>
    </g>
    <ProgressCircle progressPercent={progress} />
  </Fragment>
);

StatisticsPercent.propTypes = {
  progress: number,
};

export const StatisticsUsers = ({ totalUsers, }) => (
  <Fragment>
    <g transform="translate(14, 0)" fontFamily="Helvetica" fontSize="10" fontWeight="normal">
      <text>
        <tspan x="0.4" y="10">
          {totalUsers}
        </tspan>
      </text>
    </g>
    <g className="icon">
      <g transform="scale(1.2)">
        <path fillRule="evenodd" clipRule="evenodd" d="M6.64835 4.93C6.37832 5.2297 6.05815 5.48334 5.70104 5.67768C5.81431 5.79011 5.92495 5.91164 6.03269 6.04093C6.2522 6.30434 6.43494 6.57138 6.5768 6.80127C6.5515 6.82286 6.52447 6.84482 6.49563 6.86701C6.13517 7.14429 5.39906 7.52725 4 7.52725C2.60094 7.52725 1.86483 7.14429 1.50437 6.86701C1.47553 6.84482 1.4485 6.82286 1.4232 6.80127C1.56507 6.57138 1.7478 6.30434 1.96731 6.04093C2.07505 5.91164 2.18569 5.7901 2.29896 5.67767C1.94186 5.48333 1.62169 5.22969 1.35166 4.92999C0.47303 5.84474 0 6.90907 0 6.90907C0 6.90907 0.727251 8.72725 4 8.72725C7.27275 8.72725 8 6.90907 8 6.90907C8 6.90907 7.52697 5.84474 6.64835 4.93Z" fill="white" />
        <circle cx="4.00001" cy="2.54545" r="1.94545" stroke="white" strokeWidth="1.2" />
      </g>
    </g>
  </Fragment>
);

StatisticsUsers.propTypes = {
  totalUsers: number,
};

export const StatisticsAmount = ({ totalAmount, symbol, ...rest }) => (
  <Fragment>
    <g fontFamily="Helvetica" fontSize="10" fontWeight="normal">
      <g className="icon" style={{ transform: `translate(${getAmountPosition(rest.name, symbol, 20)}px, 0)`, }}>
        <text>
          <tspan x="1" y="10" style={{ fontSize: `${setFontSize(symbol, 16)}px`, }}>
            {symbol}
          </tspan>
        </text>
      </g>
      <text>
        <tspan x="15" y="9">
          {totalAmount}
        </tspan>
      </text>
    </g>
  </Fragment>
);

StatisticsAmount.propTypes = {
  totalAmount: number,
  symbol: string,
};

const ProgressCircle = ({ r = 5, progressPercent = 0, }) => {
  const d = r * 2;
  const pathData = `M${r} 0 a ${r} ${r} 0 0 1 0 ${d} a ${r} ${r} 0 0 1 0 ${-d}`;
  const c = 2 * Math.PI * r;
  const strokeSize = [ c * (progressPercent / 100), c, ];
  return (
    <g dx={4} className="circle icon">
      <path
        d={pathData}
      />
      <path
        className={cx('circle', 'progress')}
        d={pathData}
        style={{
          strokeDasharray: strokeSize.toString(),
        }}
      />
    </g>
  );
};

ProgressCircle.propTypes = {
  r: number,
  progressPercent: number,
};
