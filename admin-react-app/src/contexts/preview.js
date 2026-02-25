import { createContext, useCallback, useState } from "react";

const PreviewContext = createContext();

export function Provider(props) {
    //preview is a state
    const [preview, togglePreview] = useState(null)

    //toggle is a callback function to toggle the preview
    const toggle = useCallback(
        (value) => {
            if (preview == null) return togglePreview(value);
            if(preview == value) return togglePreview(null);
            return togglePreview(value) 
        },[preview]);

    return <PreviewContext.Provider {...props} value={{preview, toggle}} />
}

export const {Consumer} = PreviewContext;
export default PreviewContext;