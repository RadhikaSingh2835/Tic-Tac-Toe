let boxes = document.querySelectorAll(".innerbox");
let newgame = document.querySelector(".btn");
let resetbtn = document.querySelector(".reset");
let msgcontainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnO = true;

const winPatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (turnO) {
      box.innerText = "O";
      turnO = false;
    } else {
      box.innerText = "X";
      turnO = true;
    }
    box.disabled = true;

    checkwinner();
  });
});



const disableBoxes = () => {
  for (let box of boxes) {
    box.disabled = true;
  }
};

const enableBoxes = () => {
  for (let box of boxes) {
    box.disabled = false;
    box.innerText = "";
  }
};

const showWinner = (winner) => {
  msg.innerText = `Congratulations, Winner is ${winner}`;
  msgcontainer.classList.remove("hide");
  disableBoxes();
};

const checkwinner = () => {
  let winnerFound = false;

  for (let pattern of winPatterns) {
    let pos1Val = boxes[pattern[0]].innerText;
    let pos2Val = boxes[pattern[1]].innerText;
    let pos3Val = boxes[pattern[2]].innerText;

    if (pos1Val != "" && pos2Val != "" && pos3Val != "") {
      if (pos1Val === pos2Val && pos2Val === pos3Val) {
        showWinner(pos1Val , pattern);
        winnerFound = true;
        break;
      }
    }
  }

  if (!winnerFound){
    let filledBoxes = Array.from(boxes).every((box) => box.innerText !=="");
    if (filledBoxes) {
      showTie();
    }
  }
};

const showTie = () => {
  msg.innerText = `It's a Tie!`;

  msgcontainer.classList.remove("hide");
  disableBoxes();
};

const resetgame = () => {
  turnO = true;
  enableBoxes();
  msgcontainer.classList.add("hide");
};

newgame.addEventListener("click", resetgame);
resetbtn.addEventListener("click", resetgame);



