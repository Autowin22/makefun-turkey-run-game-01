export class InputManager {
  constructor() {
    this.keys = {};
    this.prevKeys = {};
    this.mousePressed = false;
    this.mouseClicked = false;

    if (typeof window !== 'undefined') {
      window.addEventListener('keydown', (e) => {
        this.keys[e.code] = true;
      });

      window.addEventListener('keyup', (e) => {
        this.keys[e.code] = false;
      });

      window.addEventListener('mousedown', () => {
        this.mousePressed = true;
        this.mouseClicked = true;
      });

      window.addEventListener('mouseup', () => {
        this.mousePressed = false;
      });
    }
  }

  update() {
    this.prevKeys = { ...this.keys };
    this.mouseClicked = false;
  }

  isDown(code) {
    return !!this.keys[code];
  }

  isPressed(code) {
    return !!this.keys[code] && !this.prevKeys[code];
  }

  jumpTriggered() {
    return this.isPressed('Space') || this.isPressed('ArrowUp') || this.isPressed('KeyW') || this.mouseClicked;
  }

  duckDown() {
    return this.isDown('ArrowDown') || this.isDown('KeyS');
  }

  slowDown() {
    return this.isDown('ArrowLeft') || this.isDown('KeyA');
  }

  speedUp() {
    return this.isDown('ArrowRight') || this.isDown('KeyD');
  }

  pausePressed() {
    return this.isPressed('KeyP');
  }

  restartPressed() {
    return this.isPressed('KeyR');
  }

  mutePressed() {
    return this.isPressed('KeyM');
  }
}
