import { Board } from "./Board.js";
import { Game } from "./Game.js";
import { ScoreManager } from "./ScoreManager.js";

const snakeGridContainer = document.getElementById("snake-grid");
const board = new Board(snakeGridContainer, 20);
const scoreboard = document.querySelector(".scoreboard");
const scoreManager = new ScoreManager(scoreboard);

const form = document.querySelector("form");
const input = document.getElementsByClassName("playername")[0];
const button = document.querySelector("button");

scoreManager.displayScores();

let game = null;

form.addEventListener("submit", (e) => {

  e.preventDefault();

  const playerName = input.value.trim();

  if (!playerName) {
    alert("Please enter a name !");
    return;
  }

  game = new Game({
    board,
    boardSize: 20,
    speed: 150,
    playerName: playerName,
    disableUI,
    scoreManager
  });

  game.start();

});


// function to disable input and button 
function disableUI(disabled){
  input.disabled = disabled;
  button.disabled = disabled;
}

