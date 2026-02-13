export class Board {
  constructor(container, size = 20) {

    this.container = container;
    this.size = size;
    this.grid = [];

    this.initializeBoard();
  }

  initializeBoard() {

    // defined grid size
    this.container.style.gridTemplateRows = `repeat(${this.size}, 1fr)`;
    this.container.style.gridTemplateColumns = `repeat(${this.size}, 1fr)`;

    for (let row = 0; row < this.size; row++) {
      let rowArray = [];

      for (let column = 0; column < this.size; column++) {
        const cell = document.createElement("div");
        cell.classList.add("cell");

        this.container.appendChild(cell);
        rowArray.push(cell);
      }

      this.grid.push(rowArray);
    }
  }

  getCell(position) {
    return this.grid[position.x][position.y];
  }

  addClass(position, className) {
    this.getCell(position).classList.add(className);
  }

  removeClass(position, className) {
    this.getCell(position).classList.remove(className);
  }

  clearBoard() {
    for (let row = 0; row < this.size; row++) {
      for (let column = 0; column < this.size; column++) {
        this.grid[row][column].classList.remove("snake", "food");
      }
    }
  }

  reset() {
    this.container.innerHTML = "";
    this.grid = [];
    this.initializeBoard();
  }
}
