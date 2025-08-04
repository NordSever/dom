export function createBoardSquareLight(numberSize) {
  const boardElem = document.getElementById("board");

  if (typeof numberSize !== "number" || numberSize <= 1) {
    throw new Error("Некорректные входные данные");
  }
  boardElem.innerHTML = "";

  for (let i = 0; i < numberSize ** 2; i++) {
    let cell = document.createElement("div");
    cell.classList.add("cell");
    cell.style["aspect-ratio"] = "1/1";
    cell.dataset["id"] = i;
    boardElem.appendChild(cell);
  }

  boardElem.style["grid-template-columns"] =
    `repeat(${numberSize}, minmax(100px, 120px))`;

  return numberSize ** 2;
}
