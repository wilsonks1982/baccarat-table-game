import { useEffect, useMemo, useState } from "react";
import { logDevelopmentError } from "../util/logDevelopmentError";

const getId = () => Math.random().toString(32).slice(2, 10);

const createElement = ({ id, ...attrs }) => {
  let el;

  try {
    el = document.createElement("div");
    el.setAttribute("id", id);

    for (const [k, v] of Object.entries(attrs)) {
      el.setAttribute(k, v);
    }
  } catch (error) {
    logDevelopmentError(error);
  }

  return el;
};

const usePortal = (_id, container) => {
  const id = useMemo(() => (_id != null ? _id : getId()), [_id]);
  const [elSnapshot, setElSnapshot] = useState(
    createElement({
      id,
    })
  );
  useEffect(() => {
    const customContainer = container
      ? typeof container === "function"
        ? container()
        : container
      : document.getElementById("app");
    const parentElement = customContainer || document.body;
    const hasElement = parentElement.querySelector(`#${id}`);
    const el =
      hasElement ||
      createElement({
        id,
      });

    if (!hasElement) {
      parentElement.appendChild(el);
    }

    setElSnapshot(el);
  }, [container, id]);
  return elSnapshot;
};

export default usePortal;
