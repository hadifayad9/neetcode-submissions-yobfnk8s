class Solution {
  /**
   * @param {character[][]} board
   * @return {void} Do not return anything, modify board in-place instead.
   */
  solve(board) {
    const rows = board.length;
    const cols = board[0].length;
    function dfs(r, c) {
      if (r < 0 || r >= rows || c < 0 || c >= cols || board[r][c] !== 'O') {
        return;
      }
      board[r][c] = 'T';

      dfs(r - 1, c); //up
      dfs(r + 1, c); //down;
      dfs(r, c - 1); //left;
      dfs(r, c + 1); //right
    }
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (
          (r === 0 && board[r][c] === 'O') ||
          (c === 0 && board[r][c] === 'O') ||
          (c === board[r].length - 1 && board[r][c] === 'O') ||
          (r === board.length - 1 && board[r][c] === 'O')
        ) {
          dfs(r, c);
        }
      }
    }
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (board[r][c] === 'O') {
          board[r][c] = 'X';
        }
      }
    }
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (board[r][c] === 'T') {
          board[r][c] = 'O';
        }
      }
    }
  }
}