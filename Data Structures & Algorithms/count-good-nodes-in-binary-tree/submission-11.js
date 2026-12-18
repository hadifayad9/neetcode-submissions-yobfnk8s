/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @return {number}
     */
  goodNodes(root) {
    let goodNodes = 0;
    let maxNode = null;
    function dfs(root, maxNode) {
      if (!root) {
        return null;
      }
      if (maxNode === null || root.val >= maxNode.val) {
        goodNodes++;
        maxNode = root;
      }
      dfs(root.left, maxNode);
      dfs(root.right, maxNode);
    }
    dfs(root, maxNode);
    return goodNodes;
  }
}
