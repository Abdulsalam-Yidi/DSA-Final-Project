
class StudentGraph {
    constructor() {
        this.connections = new Map();
    }

    addStudent(id) {
        if (!this.connections.has(String(id))) {
            this.connections.set(String(id), []);
        }
    }

    addConnection(studentA, studentB) {
        studentA = String(studentA);
        studentB = String(studentB);

        this.addStudent(studentA);
        this.addStudent(studentB);

        if (!this.connections.get(studentA).includes(studentB)) {
            this.connections.get(studentA).push(studentB);
        }

        if (!this.connections.get(studentB).includes(studentA)) {
            this.connections.get(studentB).push(studentA);
        }
    }

    displayConnections() {
        console.log("\n--- STUDENT CONNECTIONS ---");

        for (const [student, connections] of this.connections) {
            console.log(student + " is connected to: " +
                connections.join(", "));
        }
    }

    getConnections(id) {
        return this.connections.get(String(id)) || [];
    }
}

module.exports = StudentGraph;
