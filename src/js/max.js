export function createBoardSquareMax(maxNumberSize) {
  const boardElem = document.getElementById("board");
  if (typeof maxNumberSize !== "number" || maxNumberSize <= 1) {
    throw new Error("Некорректные входные данные");
  }
  boardElem.innerHTML = "";

  for (let i = 0; i < maxNumberSize ** 2; i++) {
    let cell = document.createElement("div");
    cell.classList.add("cell");
    cell.dataset["id"] = i;
    boardElem.appendChild(cell);
  }

  const fixSizeCell = 120;
  const gap = 10;
  const maxWidth = maxNumberSize * fixSizeCell + (maxNumberSize - 1) * gap;

  boardElem.style["max-width"] = "90vh";
  boardElem.style["width"] = `${maxWidth}px`;
  boardElem.style["aspect-ratio"] = "1/1";

  boardElem.style["grid-template-columns"] =
    `repeat(auto-fit, ${fixSizeCell}px)`;
  boardElem.style["grid-template-rows"] = `repeat(auto-fit, ${fixSizeCell}px)`;

  
  const realNumberSize = boardElem.clientWidth;
  const realNumberCell = Math.floor(
    (realNumberSize + gap) / (fixSizeCell + gap),
  );

  boardElem.style["width"] = `${realNumberSize}px`;
  boardElem.style["max-width"] = `${realNumberSize}px`;
  boardElem.style["height"] = `${realNumberSize}px`;

  // boardElem.style['grid-auto-rows'] = "0px";
  // boardElem.style['grid-auto-columns'] = "0px";

  if (realNumberCell > 1) {
    return realNumberCell ** 2;
  }
  alert("Увеличьте размер окна и обновите страницу");
  throw new Error("Увеличьте размер окна");
}
