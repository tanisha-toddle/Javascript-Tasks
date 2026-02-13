export class Snake {
  
    constructor(boardSize) {

    this.boardSize = boardSize;
    const center = Math.floor(boardSize / 2);

    // initial snake poistion
    this.bodyPositions = [
      { x: center, y: center },
      { x: center, y: center + 1 },
      { x: center, y: center + 2 },
    ];

    this.direction = "LEFT";
    this.nextDirection = "LEFT";
    this.shouldGrow = false;

    this.directionMap = {
      RIGHT: { x: 0, y: 1 },
      LEFT: { x: 0, y: -1 },
      UP: { x: -1, y: 0 },
      DOWN: { x: 1, y: 0 },
    };

  }

  move() {

    this.direction = this.nextDirection;

    const vector = this.directionMap[this.direction];
    const head = this.getHead();

    const newHead = {
      x: head.x + vector.x,
      y: head.y + vector.y,
    };

    this.bodyPositions.unshift(newHead);

    let removedTail = null;

    if (!this.shouldGrow) {
      removedTail = this.bodyPositions.pop();
    } else {
      this.shouldGrow = false;
    }

    return {
      newHead,
      removedTail,
    };

  }

  setNewDirection(newDirection) {

    const oppositeDirection = {
      RIGHT: "LEFT",
      LEFT: "RIGHT",
      UP: "DOWN",
      DOWN: "UP",
    };

    if (oppositeDirection[this.direction] === newDirection) {
      return;
    }

    this.nextDirection = newDirection;
    
  }

  growSnake() {
    this.shouldGrow = true;
  }

  getHead() {
    return this.bodyPositions[0];
  }

  getBody() {
    return this.bodyPositions;
  }

  checkSelfCollision() {
    const head = this.getHead();

    for (let i = 1; i < this.bodyPositions.length; i++) {
      if (
        this.bodyPositions[i].x === head.x &&
        this.bodyPositions[i].y === head.y
      ) {
        return true;
      }
    }

    return false;
  }
}

