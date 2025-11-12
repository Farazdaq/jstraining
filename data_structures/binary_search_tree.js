/**
 * Binary Search Tree (BST)
 * -------------------------
 * Each node has: left < root < right.
 * Average: O(log n), Worst: O(n)
 * Used in: search, hierarchical data.
 */

class TreeNode {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

class BST {
  constructor() {
    this.root = null;
  }

  insert(value) {
    const node = new TreeNode(value);
    if (!this.root) {
      this.root = node;
      return;
    }

    let current = this.root;
    while (true) {
      if (value < current.value) {
        if (!current.left) {
          current.left = node;
          break;
        }
        current = current.left;
      } else {
        if (!current.right) {
          current.right = node;
          break;
        }
        current = current.right;
      }
    }
  }
}

let tree = new BST();
tree.insert(10);
tree.insert(5);
tree.insert(15);
console.log(tree.root);
