import React, { Fragment, } from 'react';

// eslint-disable-next-line react/prop-types
const ZoomContainer = ({ children, zoomEnabled, }) => (zoomEnabled
  ? (
    <Fragment>
      {children}
    </Fragment>
  )
  : null);

export default ZoomContainer;
