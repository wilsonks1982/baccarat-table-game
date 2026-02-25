import React, { createContext, useState, useCallback, } from 'react';

const PreviewContext = createContext();

export function Provider(props) {
  const [ preview, togglePreview, ] = useState(null);

  const toggle = useCallback(
    (value) => {
      if (preview == null) return togglePreview(value);
      if (preview === value) return togglePreview(null);
      return togglePreview(value);
    },
    [ preview, ]
  );
  return <PreviewContext.Provider {...props} value={{ preview, toggle, }} />;
}

export const { Consumer, } = PreviewContext;
export default PreviewContext;
