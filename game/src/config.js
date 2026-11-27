export const CONFIG = {
  WIDTH: 1280,
  HEIGHT: 800,
  GROUND_Y: 640,
  MAX_DISTANCE: 1500, // meters to escape
  STAGES: [
    { name: 'FARMYARD', minDistance: 0, maxDistance: 500 },
    { name: 'BARN', minDistance: 500, maxDistance: 1000 },
    { name: 'KITCHEN', minDistance: 1000, maxDistance: 1500 }
  ],
  TURKEY: {
    WIDTH: 98,
    HEIGHT: 112,
    X_POS: 320, // fixed horizontal position on screen as world scrolls right
    JUMP_FORCE: -15.5,
    DOUBLE_JUMP_FORCE: -13.0,
    GRAVITY: 0.75,
    RUN_SPEED: 6.0
  },
  FARMER: {
    BASE_X: 160,
    WIDTH: 65,
    HEIGHT: 95,
    CATCH_DISTANCE: 70
  }
};
