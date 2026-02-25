import { SIZES } from "../../constants/es";

export var DEFAULT_CHIP_SIZE = SIZES.CHIP_SIZE || 40; // px

export var DEFAULT_RADIUS_SIZE = DEFAULT_CHIP_SIZE * 3; // px

export var RADIAL_OFFSET = 10; // px

var startRadians = 0;
var endRadians = Math.PI;
/**
 * Return absolute positioning for the chips in order to place them in a semicircle
 * The radius is based on the chips size (from props or fallback to default chip size)
 * @param {Array} chips
 * @param {Object} selectedChip
 */

export var getRadialPositions = function getRadialPositions(chips, selectedChip, radius) {
  var stepRadians = (endRadians - startRadians) / (chips.length - 2);
  var chipSize = chips[0].size || DEFAULT_CHIP_SIZE;
  var startRight = radius - chipSize / 2;
  var startBottom = RADIAL_OFFSET;
  var index = 0;
  var positions = chips.map(function (chip) {
    // The radians between each Chip (excluding the selected chip)
    var angle = index * stepRadians + startRadians; // Selected chip has fixed position in the center of the radial

    if (chip.value === selectedChip.value) {
      return {
        right: startRight,
        bottom: radius / 2 - chipSize
      };
    }

    index += 1;
    return {
      right: (radius - chipSize) * Math.cos(angle) + startRight,
      bottom: (radius - chipSize) * Math.sin(angle) + startBottom
    };
  });
  return positions;
};