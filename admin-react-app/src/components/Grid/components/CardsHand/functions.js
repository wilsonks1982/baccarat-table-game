export function shouldRotateCard({ index, maxNumberOfCards, isDragonTiger, isCricketWar, }) {
  return index === maxNumberOfCards - 1 && !isDragonTiger && !isCricketWar;
}

export function getMaxNumberOfCards({ isDragonTiger, isCricketWar, }) {
  return isDragonTiger || isCricketWar ? 1 : 3;
}
