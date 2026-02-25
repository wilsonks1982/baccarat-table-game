import React, { useState, memo } from "react";
import { createPortal } from "react-dom";
import { Button } from "../../../primitives";
import usePortal from "../../hooks/usePortal";
import { theme } from "../../theme";
import { Container, Wrapper, Title, Description, Actions } from "./style";
const { palette } = theme;

const Prompt = ({
  title,
  description,
  acceptLabel,
  declineLabel,
  onResponse,
  id,
  ...props
}) => {
  const portal = usePortal(id);
  const [visible, setVisible] = useState(true);
  if (!portal || !visible) return null;
  return /*#__PURE__*/ createPortal(
    /*#__PURE__*/ React.createElement(
      Container,
      props,
      /*#__PURE__*/ React.createElement(
        Wrapper,
        null,
        !!title && /*#__PURE__*/ React.createElement(Title, null, title),
        description &&
          /*#__PURE__*/ React.createElement(Description, {
            dangerouslySetInnerHTML: {
              __html: description,
            },
            style: {
              textAlign: "start",
            },
          }),
        /*#__PURE__*/ React.createElement(
          Actions,
          null,
          /*#__PURE__*/ React.createElement(Button, {
            transparent: true,
            lowercase: true,
            sparse: true,
            background: palette.success,
            label: acceptLabel,
            onClick: () => {
              setVisible(false);
              onResponse(true);
            },
          }),
          /*#__PURE__*/ React.createElement(Button, {
            transparent: true,
            lowercase: true,
            sparse: true,
            background: palette.alert,
            label: declineLabel,
            onClick: () => {
              setVisible(false);
              onResponse(false);
            },
          })
        )
      )
    ),
    portal
  );
};

export default /*#__PURE__*/ memo(Prompt);
