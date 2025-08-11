//MODE CHANGER
let modeBtn = document.querySelector("#mode");
let curr = "light";
let back= document.querySelector("body");
let mode = ()=>{
if(curr==="light"){
  curr="dark";
  back.classList.add("dark");
}
else{
curr="light";
back.classList.remove("dark");
}
}
modeBtn.addEventListener("click",mode);

//GAME
let boxes = document.querySelectorAll(".box");
let resetBtn= document.querySelector("#reset");
let msg = document.querySelector(".msg");
let para = document.querySelector(".para");
let newGame = document.querySelector("#new");

//player:X and player:O
let playerX = true;

let winningPatterns = [
      [0,1,2],
      [3,4,5],
      [6,7,8],
      [0,3,6],
      [1,4,7],
      [2,5,8],
      [0,4,8],
      [2,5,6],
];

boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
      if(playerX){
        box.innerText="X";
         playerX=false;
      }
      else{
        box.innerText="O";
        playerX=true;
      }
      box.disabled=true;
      checkWinner();
    });
  });

  const resetGame = ()=>{
  playerX=true;
  enableboxes();
  msg.classList.add("hide");
};

const enableboxes = ()=>{
  for(let box of boxes){
    box.disabled=false;
    box.innerText="";
  }
};

const disableboxes = ()=>{
  for(let box of boxes){
    box.disabled=true;
  }
};

const displayWinner = (winner)=>{
   disableboxes();
    para.innerText=`Congragulations! Winner is "${winner}" 👑`;
    msg.classList.remove("hide");
};

let checkWinner = () => {
  let winnerFound = false;

  for (let pattern of winningPatterns) {
    let pos1 = boxes[pattern[0]].innerText;
    let pos2 = boxes[pattern[1]].innerText;
    let pos3 = boxes[pattern[2]].innerText;

    if (pos1 != "" && pos2 != "" && pos3 != "") {
      if (pos1 === pos2 && pos2 === pos3) {
        displayWinner(pos1);
        winnerFound = true;
        break;
      }
    }
  }

  if (winnerFound === false) {
    let allFilled = true;
    boxes.forEach((box) => {
      if (box.innerText === "") {
        allFilled = false;
      }
    });
    if (allFilled) {
      para.innerText = "It's a Draw 🤝";
      msg.classList.remove("hide");
    }
  }
};

newGame.addEventListener("click", resetGame);
resetBtn.addEventListener("click",resetGame );