import { Board } from "./Board.js";
import { Food } from "./Food.js";
import { ScoreManager } from "./ScoreManager.js";
import { Snake } from "./Snake.js";


export class Game {
  constructor({
    board,
    boardSize = 20,
    speed = 200,
    playerName = "Anonymous",
    disableUI = () => {},
    scoreManager
  }) {

    this.board = board;
    this.snake = new Snake(boardSize);
    this.food = new Food(boardSize);
    this.scoreManager = scoreManager;

    this.boardSize = boardSize;
    this.gameSpeed = speed;
    this.playerName = playerName;

    this.intervalId = null;
    this.isGameOver = false;

    this.handleKeyPress = this.handleKeyPress.bind(this);
    this.disableUI = disableUI;
  }

  // initialise game
  start() {
    this.isGameOver = false;
    this.disableUI(true);

    document.addEventListener("keydown", this.handleKeyPress);

    // generate food
    this.food.generatePosition(this.snake.getBody());

    // render snake
    this.renderInitialSnakeAndFood();

    // start game loop
    this.intervalId = setInterval(() => this.gameLoop(), this.gameSpeed);

  }

  endGame() {
    this.isGameOver = true;
    this.disableUI(false);

    document.removeEventListener("keydown", this.handleKeyPress);

    clearInterval(this.intervalId);

    // save score
    this.scoreManager.saveScoreToLocalStorage(this.playerName);

    // alert user
    alert(
      `Game Over !! Your score was : ${this.scoreManager.getCurrentScore()}`,
    );

    this.resetGame();
  }

  // game loop
  gameLoop() {
    /* - snake move 
       - check wall collision
       - check self collision 
       - check food collision 
          - grow snake 
          - increase score 
          - regenerate food
       - render snake and food on the board 
    */

    const { newHead, removedTail } = this.snake.move();

    if (this.checkWallCollision(newHead) || this.snake.checkSelfCollision()) {
      this.endGame();
      return;
    }

    if (this.checkFoodCollision(newHead)) {
      this.snake.growSnake();
      this.scoreManager.incrementScore();
      const newFoodPosition = this.food.generatePosition(this.snake.getBody());
      this.renderFood(newHead, newFoodPosition);
    }

    this.renderSnake(newHead, removedTail);

  }

  // wall and food collision

  checkWallCollision(newHead) {
    return (
      newHead.x < 0 ||
      newHead.y < 0 ||
      newHead.x >= this.boardSize ||
      newHead.y >= this.boardSize
    );
  }

  checkFoodCollision(newHead) {
    const foodPosition = this.food.getFoodPosition();
    return (
      foodPosition &&
      newHead.x === foodPosition.x &&
      newHead.y === foodPosition.y
    );
  }

  // Render snake and food on board
  renderInitialSnakeAndFood() {
    
    const snakeBody = this.snake.getBody();
    const foodPosition = this.food.getFoodPosition();

    snakeBody.forEach((value) => this.board.addClass(value, "snake"));
    if(foodPosition) this.board.addClass(foodPosition, "food");

  }

  renderSnake(newHead, removedTail){
    
    this.board.addClass(newHead, "snake");
    if(removedTail) this.board.removeClass(removedTail, "snake");

  }


  renderFood(prevFoodPosition, newFoodPosition){
    this.board.removeClass(prevFoodPosition, "food");
    this.board.addClass(newFoodPosition, "food");
  }


  // Handle Keyboard navigation
  handleKeyPress(event) {
    const keyDirectionMap = {
      ArrowUp: "UP",
      ArrowDown: "DOWN",
      ArrowLeft: "LEFT",
      ArrowRight: "RIGHT",

      w: "UP",
      W: "UP",
      s: "DOWN",
      S: "DOWN",
      a: "LEFT",
      A: "LEFT",
      d: "RIGHT",
      D: "RIGHT",
    };

    if (keyDirectionMap[event.key]) {
      event.preventDefault();  // prevent default arrow key behaviour
      this.snake.setNewDirection(keyDirectionMap[event.key]);
    }
  }

  // restart game 
  resetGame(){

    this.board.clearBoard();
    this.snake = new Snake(this.boardSize);
    this.food = new Food(this.boardSize);

    this.scoreManager.resetScore();
    // this.start();

  }

}
