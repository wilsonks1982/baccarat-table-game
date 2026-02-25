import { useState, useCallback, useEffect } from "react";
import { compose, toPairs, reduce, pathOr, isEmpty } from "ramda";

import { state$ } from "../../streams";
import { shallowEqual } from "../../utils/index";
import { localeSelector } from "../../store/selectors/pfm/locale";

const replaceVariables = (variables) => (string) => {
  if (isEmpty(variables)) return string;

  let newString = string;
  for (const [key, value] of toPairs(variables)) {
    const re = new RegExp(`{{${key}}}`, "g");
    newString = string.replace(re, value);
  }

  return newString;
};

export default function useIntl({ keys, variables }) {
  const [locales, setLocales] = useState({});

  const getLocales = useCallback(
    (state) =>
      compose(
        reduce(
          (acc, [k, v]) => ({
            ...acc,
            ...{
              [k]: compose(
                replaceVariables(variables),
                pathOr(v, v.split("."))
              )(state),
            },
          }),
          {}
        ),
        toPairs
      )(keys),
    [variables, keys]
  );

  useEffect(() => {
    const subscription = state$.subscribe({
      next: (state) => {
        const stateLocales = localeSelector(state);
        const nextLocales = getLocales(localeSelector(state));
        if (!shallowEqual(locales, nextLocales)) {
          setLocales(nextLocales);
        }
      },
    });

    return () => subscription.unsubscribe();
  }, [variables, locales, getLocales]);

  return locales;
}
