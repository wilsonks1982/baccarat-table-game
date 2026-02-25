/* eslint-disable react/prop-types */
import React from 'react';
import { Icon, } from '../../../../tykhe/primitives';
import bowser from 'bowser';

import {
  Container, ChartContainer, Table, Label, noFlex,
} from './style';
import PieChart from '../../PieChart';

const isHandheld = bowser.mobile || bowser.tablet;

export default function Chart({ data: [ firstRow, ...rows ], total = 100, ...props }) {
  return (
    <Container {...props}>
      <ChartContainer>
        <PieChart total={total} data={[ firstRow, ...rows, ]} />
      </ChartContainer>
      <Table>
        <tbody>
          <tr>
            <td colSpan={3}>
              <Label>
                <Icon
                  className={noFlex}
                  {...{ svg: firstRow.icon, color: firstRow.color, size: isHandheld ? 24 : 24, map: firstRow.map, }}
                />
                <span>
                  {firstRow.label}
                </span>
              </Label>
            </td>
            <td>
              <span>
                {firstRow.value}
              </span>
            </td>
            <td>
              <span>
                {total ? ((firstRow.value / total) * 100).toFixed(1) : 0}
                {'%'}
              </span>
            </td>
          </tr>
          {rows.map((row) => (
            <tr key={row.label}>
              <td colSpan={3}>
                <Label>
                  <Icon
                    className={noFlex}
                    {...{ svg: row.icon, color: row.color, size: isHandheld ? 24 : 24, map: row.map, }}
                  />
                  <span>
                    {row.label}
                  </span>
                </Label>
              </td>
              <td>
                <span>
                  {row.value}
                </span>
              </td>
              <td>
                <span>
                  {total ? ((row.value / total) * 100).toFixed(1) : 0}
                  {'%'}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  );
}
