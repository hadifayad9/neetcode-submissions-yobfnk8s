class Solution {
  findRedundantConnection(edges) {
    const graph = Array.from({ length: edges.length + 1 }, () => []);

    function dfs(node, target, visited) {
      if (node === target) return true;
      if (visited.has(node)) return false;

      visited.add(node);

      for (const neighbor of graph[node]) {
        if (dfs(neighbor, target, visited)) {
          return true;
        }
      }

      return false;
    }

    for (const [a, b] of edges) {
      if (dfs(a, b, new Set())) {
        return [a, b];
      }

      graph[a].push(b);
      graph[b].push(a);
    }
  }
}