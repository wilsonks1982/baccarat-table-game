var _slicedToArray = function () {
    function sliceIterator(arr, i) {
      var _arr = [];
      var _n = true;
      var _d = false;
      var _e = undefined;
  
      try {
        for (var _i = arr[Symbol.iterator](), _s; !(_n = (_s = _i.next()).done); _n = true) {
          _arr.push(_s.value);
  
          if (i && _arr.length === i) break;
        }
      } catch (err) {
        _d = true;
        _e = err;
      } finally {
        try {
          if (!_n && _i["return"]) _i["return"]();
        } finally {
          if (_d) throw _e;
        }
      }
  
      return _arr;
    }
  
    return function (arr, i) {
      if (Array.isArray(arr)) {
        return arr;
      } else if (Symbol.iterator in Object(arr)) {
        return sliceIterator(arr, i);
      } else {
        throw new TypeError("Invalid attempt to destructure non-iterable instance");
      }
    };
  }();
  
  import { useState, useEffect } from 'react';
  
  function fetchImage(src) {
    return new Promise(function (resolve, reject) {
      var image = new Image();
      image.onload = resolve;
      image.onerror = image.onabort = reject;
      image.src = src;
    });
  }
  
  export function usePreloadImage(_ref) {
    var src = _ref.src,
        fallback = _ref.fallback;
  
    var _useState = useState(false),
        _useState2 = _slicedToArray(_useState, 2),
        loaded = _useState2[0],
        setLoaded = _useState2[1];
  
    var _useState3 = useState(src),
        _useState4 = _slicedToArray(_useState3, 2),
        source = _useState4[0],
        setSource = _useState4[1];
  
    useEffect(function () {
      setLoaded(false);
      fetchImage(src).then(function () {
        setSource(src);
        setLoaded(true);
      }).catch(function () {
        if (fallback) {
          fetchImage(fallback).then(function () {
            setSource(fallback);
            setLoaded(true);
          }).catch(function () {
            setLoaded(false);
          });
        }
      });
    }, [src, fallback]);
    return {
      loaded: loaded,
      src: source
    };
  }