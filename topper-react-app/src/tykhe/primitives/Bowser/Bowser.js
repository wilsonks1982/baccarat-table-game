import bowser from 'bowser';


bowser.isHandheld = !!(bowser.mobile || bowser.tablet);
window.bowser = bowser;

const Bowser = function Bowser({children}) {
  return children(bowser);
};

export default Bowser;