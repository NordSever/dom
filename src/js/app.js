import goblinImage from "../img/goblin.png";

import { createBoardSquareLight } from "./light";
const numberCellSide = createBoardSquareLight(4);

// import {createBoardSquareMax} from './max';
// const numberCellSide = createBoardSquareMax(12);

function createPicMoving() {
  const goblin = document.createElement("img");
  goblin.classList.add("pic-moving");
  goblin.src = goblinImage;

  return goblin;
}

let currentPositions;
const movingElem = createPicMoving();

setInterval(() => {
  if (currentPositions !== undefined) {
    document.querySelector(`[data-id = "${currentPositions}"]`).innerHTML = "";
  }

  let newPosition;
  do {
    newPosition = Math.floor(Math.random() * numberCellSide);
  } while (newPosition === currentPositions);
  currentPositions = newPosition;

  document
    .querySelector(`[data-id = "${currentPositions}"]`)
    .appendChild(movingElem);
}, 1000);
