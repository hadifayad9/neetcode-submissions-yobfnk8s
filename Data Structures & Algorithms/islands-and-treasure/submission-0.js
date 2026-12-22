class Solution {
    /**
     * @param {number[][]} grid
     */
  islandsAndTreasure(grid) {
    const rows = grid.length;
    const cols = grid[0].length;
    const queue = [];

    for (let row = 0; row < grid.length; row++) {
      for (let col = 0; col < grid[row].length; col++) {
        const element = grid[row][col];
        if (element === 0) {
          queue.push([row, col]);
        }
      }
    }
    let distance = 0;
    while (queue.length > 0) {
      let queueLength = queue.length;
      distance++;
      for (let i = 0; i < queueLength; i++) {
        const [row, col] = queue.shift();
        if (row > 0 && grid[row - 1][col] === 2147483647) {
          grid[row - 1][col] = distance;
          queue.push([row - 1, col]);
        }

        // Down
        if (row < rows - 1 && grid[row + 1][col] === 2147483647) {
          grid[row + 1][col] = distance;
          queue.push([row + 1, col]);
        }

        // Left
        if (col > 0 && grid[row][col - 1] === 2147483647) {
          grid[row][col - 1] = distance;
          queue.push([row, col - 1]);
        }

        // Right
        if (col < cols - 1 && grid[row][col + 1] === 2147483647) {
          grid[row][col + 1] = distance;
          queue.push([row, col + 1]);
        }
      }
    }
    return grid;
  }
}
