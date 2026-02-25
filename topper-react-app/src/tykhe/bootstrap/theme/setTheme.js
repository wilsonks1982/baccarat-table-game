import theme from './theme';
export default (function () {
  var skin = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};

  for (var property in theme) {
    if (theme.hasOwnProperty(property)) {
      Object.assign(theme[property], skin[property]);
    }
  } // Set background color from skin config **used as body background**


  if (skin && skin.palette) {
    document.documentElement.style.setProperty('--background-color', skin.palette.background || theme.palette.background);
  }
});