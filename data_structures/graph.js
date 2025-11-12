/**
 * Graph (Adjacency List)
 * ----------------------
 * Represented using a map of node → connected nodes.
 * Used in: social networks, pathfinding, dependency resolution.
 */

class Graph {
  constructor() {
    this.adjList = new Map();
  }

  addVertex(v) {
    if (!this.adjList.has(v)) this.adjList.set(v, []);
  }

  addEdge(v, w) {
    this.adjList.get(v).push(w); // Directed edge v → w
  }

  printGraph() {
    for (let [v, edges] of this.adjList.entries()) {
      console.log(v, "->", edges.join(", "));
    }
  }
}

let g = new Graph();
g.addVertex("A");
g.addVertex("B");
g.addVertex("C");
g.addEdge("A", "B");
g.addEdge("A", "C");
g.printGraph();
// A -> B, C
