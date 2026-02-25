/* eslint-disable no-shadow */
import React, { useState, useCallback, useRef, useMemo } from "react";
import Prompt from "../components/Prompt";

const NOOP = () => {};

const usePrompt = (id = "prompt-container") => {
  const [{ title, description, acceptLabel, declineLabel }, setProps] =
    useState({});
  const resolveRef = useRef(NOOP);
  const prompt = useCallback(
    ({
      title,
      description = "Are you sure?",
      acceptLabel = "Accept",
      declineLabel = "Decline",
    } = {}) => {
      setProps({
        title,
        description,
        acceptLabel,
        declineLabel,
      });
      return new Promise((resolve) => {
        resolveRef.current = resolve;
      });
    },
    []
  );
  const onResponse = useCallback((response) => {
    resolveRef.current(response);
    resolveRef.current = NOOP;
  }, []);
  const bindings = useMemo(
    () => ({
      id,
      title,
      description,
      acceptLabel,
      declineLabel,
      onResponse,
    }),
    [id, title, description, acceptLabel, declineLabel, onResponse]
  );
  const vdom = useMemo(
    () =>
      bindings.title || bindings.description
        ? /*#__PURE__*/ React.createElement(Prompt, bindings)
        : null,
    [bindings]
  );
  return {
    prompt,
    vdom,
  };
};

export default usePrompt;
