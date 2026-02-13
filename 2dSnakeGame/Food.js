export class Food {
  constructor(boardSize) {
    this.boardSize = boardSize;
    this.position = null;
  }

  generatePosition(excludedPositions) {
    let newPosition = null;
    let isOnSnakeBody = true;

    while (isOnSnakeBody) {
      // If snake length becomes equal to board size then end this loop

      newPosition = {
        x: Math.floor(Math.random() * this.boardSize),
        y: Math.floor(Math.random() * this.boardSize),
      };

      isOnSnakeBody = excludedPositions.some(
        (pos) => pos.x === newPosition.x && pos.y === newPosition.y,
      );
    }
    this.position = newPosition;
    return newPosition;
  }

  getFoodPosition() {
    return this.position;
  }

  resetFoodPosition() {
    this.position = null;
  }
}
