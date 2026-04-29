const choices = ["rock", "paper", "scissors"];

const result = document.querySelector(".result");
const choicePlayer = document.querySelectorAll("[data-choice]");

choicePlayer.forEach((i) => {
  i.addEventListener("click", () => {
    const randomChoiceIndex = Math.floor(Math.random() * choices.length);

    const choiceAI = choices[randomChoiceIndex];
    const playerSelection = i.dataset.choice;

    result.className = "result";

    if (playerSelection === choiceAI) {
      result.textContent = "Remis";
      result.classList.add("draw");
    } else if (
      (playerSelection === "rock" && choiceAI === "scissors") ||
      (playerSelection === "paper" && choiceAI === "rock") ||
      (playerSelection === "scissors" && choiceAI === "paper")
    ) {
      result.textContent = "Wygrałeś";
      result.classList.add("win");
    } else {
      result.textContent = "Przegrałes";
      result.classList.add("lose");
    }
  });
});
