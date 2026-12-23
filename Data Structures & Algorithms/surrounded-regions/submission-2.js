class Solution {
  solve(board) {
    if (board.length === 0 || board[0].length === 0) return;

    const rows = board.length;
    const cols = board[0].length;
    const stack = [];

    function markSafe(r, c) {
      if (board[r][c] === "O") {
        board[r][c] = "S";
        stack.push([r, c]);
      }
    }

    // Start from all border O's.
    for (let r = 0; r < rows; r++) {
      markSafe(r, 0);
      markSafe(r, cols - 1);
    }

    for (let c = 0; c < cols; c++) {
      markSafe(0, c);
      markSafe(rows - 1, c);
    }

    const directions = [[-1, 0], [1, 0], [0, -1], [0, 1]];

    while (stack.length > 0) {
      const [r, c] = stack.pop();

      for (const [dr, dc] of directions) {
        const nr = r + dr;
        const nc = c + dc;

        if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) {
          markSafe(nr, nc);
        }
      }
    }

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (board[r][c] === "O") board[r][c] = "X";
        else if (board[r][c] === "S") board[r][c] = "O";
      }
    }
  }
}