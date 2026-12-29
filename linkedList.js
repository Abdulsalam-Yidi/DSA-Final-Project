
class Node {
    constructor(student) {
        this.student = student;
        this.next = null;
    }
}

class StudentLinkedList {
    constructor() {
        this.head = null;
    }

    add(student) {
        const newNode = new Node(student);

        if (!this.head) {
            this.head = newNode;
            return;
        }

        let current = this.head;

        while (current.next) {
            current = current.next;
        }

        current.next = newNode;
    }

    display() {
        let current = this.head;

        console.log("\n--- LINKED LIST ---");

        while (current) {
            console.log(current.student.name);
            current = current.next;
        }
    }

    remove(id) {
        if (!this.head) return false;

        if (this.head.student.id === String(id)) {
            this.head = this.head.next;
            return true;
        }

        let current = this.head;

        while (current.next) {
            if (current.next.student.id === String(id)) {
                current.next = current.next.next;
                return true;
            }

            current = current.next;
        }

        return false;
    }
}

module.exports = StudentLinkedList;
