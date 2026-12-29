
class TreeNode {
    constructor(value) {
        this.value = value;
        this.children = [];
    }

    addChild(child) {
        this.children.push(child);
    }
}

class DepartmentTree {
    constructor() {
        this.root = new TreeNode("Gombe State University");
    }

    display(node = this.root, level = 0) {
        console.log(" ".repeat(level * 2) + node.value);

        node.children.forEach(child => {
            this.display(child, level + 1);
        });
    }
}

module.exports = {
    TreeNode,
    DepartmentTree
};
