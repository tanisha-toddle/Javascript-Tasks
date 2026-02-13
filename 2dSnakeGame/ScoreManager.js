export class ScoreManager {
  constructor(scoreboard) {
    this.scoreboard = scoreboard;
    this.currentScore = 0;
    this.storageKey = "snake_game";
  }

  incrementScore(points = 1) {
    this.currentScore += points;
  }

  getCurrentScore() {
    return this.currentScore;
  }

  resetScore() {
    this.currentScore = 0;
  }

  saveScoreToLocalStorage(playerName) {
    let allScores = this.getAllScores();
    const playerExists = allScores.findIndex(
      (entry) => entry.playerName === playerName,
    );

    if (playerExists === -1) {
      allScores.push({
        playerName: playerName,
        score: this.currentScore,
      });
    } else {
      allScores[playerExists] = {
        playerName: playerName,
        score:
          allScores[playerExists].score > this.currentScore
            ? allScores[playerExists].score
            : this.currentScore,
      };
    }

    // sort in descending
    allScores.sort((a, b) => b.score - a.score);

    // only top 10 entries
    allScores = allScores.slice(0, 10);

    localStorage.setItem(this.storageKey, JSON.stringify(allScores));
    this.displayScores();
  }

  getAllScores() {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }

  clearAllScores() {
    localStorage.removeItem(this.storageKey);
  }

  // refactor this
  displayScores() {
    const scores = this.getAllScores();
    this.scoreboard.innerHTML = "";

    scores.slice(0, 5).forEach((element) => {
      const listItem = document.createElement("li");
      listItem.id = element.playerName;
      listItem.classList.add("scoreboard-list-item");
      listItem.innerHTML = `
            <span>${element.playerName}</span>
            <span>${element.score}</span>
        `;

      this.scoreboard.appendChild(listItem);
    });
  }
}
