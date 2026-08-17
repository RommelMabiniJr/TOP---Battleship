export function setupBoardEvents(boardElement, onCellClick) {
  boardElement.addEventListener("click", (event) => {
    const cell = event.target.closest(".cell");
    if (!cell) return;

    const row = Number(cell.dataset.row);
    const col = Number(cell.dataset.col);

    onCellClick(row, col);
  });
}
