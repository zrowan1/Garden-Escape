// Converts between world coordinates (flat 2D) and isometric screen coordinates.
// World space: origin at (0,0), axes go right (+X) and down (+Y).
// Screen space: isometric diamond projection with 2:1 width-to-height tile ratio.
const IsometricUtils = {
  worldToScreen(wx, wy) {
    return {
      x: (wx - wy) * CONSTANTS.ISO_SCALE_X + CONSTANTS.ISO_OFFSET_X,
      y: (wx + wy) * CONSTANTS.ISO_SCALE_Y + CONSTANTS.ISO_OFFSET_Y,
    };
  },

  screenToWorld(sx, sy) {
    const adjX = (sx - CONSTANTS.ISO_OFFSET_X) / CONSTANTS.ISO_SCALE_X;
    const adjY = (sy - CONSTANTS.ISO_OFFSET_Y) / CONSTANTS.ISO_SCALE_Y;
    return {
      x: (adjX + adjY) / 2,
      y: (adjY - adjX) / 2,
    };
  },
};
