const { TreeNode, DepartmentTree } = require("./tree");
const StudentGraph = require("./graph");

const departmentTree = new DepartmentTree();
const studentGraph = new StudentGraph();
const readline = require("readline");

const studentModule = require("./student");
const results = require("./results");
const search = require("./search");
const sorting = require("./sorting");
const StudentLinkedList = require("./linkedList");
const Stack = require("./stack");
const Queue = require("./queue");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const linkedList = new StudentLinkedList();
const undoStack = new Stack();
const requestQueue = new Queue();

const students = studentModule.getStudents();

function ask(question) {
    return new Promise(resolve => {
        rl.question(question, answer => resolve(answer.trim()));
    });
}

async function addStudent() {
    const id = await ask("Registration number: ");
    const name = await ask("Student name: ");
    const department = await ask("Department: ");
    const level = await ask("Level: ");

    const student = {
        id: String(id),
        name,
        department,
        level: Number(level),
        score: 0
    };

    const success = studentModule.addStudent(
        id, name, department, level
    );

    if (success) {
        linkedList.add(student);
        undoStack.push({ type: "ADD", student });
        studentGraph.addStudent(id);
    }
}

function displayStudents() {
    studentModule.displayStudents();
}

async function searchStudent() {
    const id = await ask("Enter registration number: ");

    const student = search.linearSearch(
        studentModule.getStudents(), id
    );

    if (student) {
        console.log("\nStudent found:", student);
    } else {
        console.log("Student not found.");
    }
}

function sortResults() {
    const sorted = sorting.bubbleSort(
        studentModule.getStudents()
    );

    console.log("\n--- SORTED RESULTS ---");

    sorted.forEach(student => {
        console.log(
            `${student.name} | Average: ${student.average ?? "Not entered"}`
        );
    });
}

async function deleteStudent() {
    const id = await ask("Enter registration number to delete: ");

    const student = studentModule.findStudent(id);

    if (!student) {
        console.log("Student not found.");
        return;
    }

    if (studentModule.deleteStudent(id)) {
        linkedList.remove(id);
        undoStack.push({ type: "DELETE", student });
    }
}

async function processQueue() {
    const id = await ask("Enter student registration number: ");
    const request = {
        id,
        type: "Student record request"
    };

    requestQueue.enqueue(request);

    console.log("Request added to queue.");

    const nextRequest = requestQueue.dequeue();

    console.log("Processing request:", nextRequest);
}

function undoLastOperation() {
    const operation = undoStack.pop();

    if (!operation) {
        console.log("There is no operation to undo.");
        return;
    }

    if (operation.type === "ADD") {
        studentModule.deleteStudent(operation.student.id);
        linkedList.remove(operation.student.id);
        console.log("Student addition undone.");
    } else if (operation.type === "DELETE") {
        const student = operation.student;

        studentModule.addStudent(
            student.id,
            student.name,
            student.department,
            student.level
        );

        linkedList.add(student);
        console.log("Student deletion undone.");
    }
}

function displayStatistics() {
    const allStudents = studentModule.getStudents();

    const total = allStudents.length;

    const passed = allStudents.filter(
        student => student.status === "PASS"
    ).length;

    const failed = allStudents.filter(
        student => student.status === "FAIL"
    ).length;

    console.log("\n--- STATISTICS ---");
    console.log("Total students:", total);
    console.log("Passed:", passed);
    console.log("Failed:", failed);
}

async function enterResults() {
    const id = await ask("Student registration number: ");
    const student = studentModule.findStudent(id);

    if (!student) {
        console.log("Student not found.");
        return;
    }

    try {
        const scores = [];

        for (let i = 1; i <= 4; i++) {
            const answer = await ask(`Enter course ${i} score: `);

            if (answer === "" || !Number.isFinite(Number(answer))) {
                throw new Error("Please enter valid numerical scores.");
            }

            scores.push(Number(answer));
        }

        results.addResults(student, scores);

        console.log("Results saved successfully!");
        console.log(student);

        console.log(
            "Recursive total:",
            results.calculateTotalRecursive(scores)
        );

    } catch (error) {
        console.log("Error:", error.message);
    }
}

async function menu() {
    while (true) {
        console.log(`
================================
     STUDENT MANAGEMENT SYSTEM
================================

1. Add Student
2. Display Students
3. Search Student
4. Sort Results
5. Delete Student
6. Process Student Queue
7. Undo Last Operation
8. Display Statistics
9. Enter Examination Results
10. Display Linked List
11. Exit
`);

        const choice = await ask("Choose an option: ");

        switch (choice) {
            case "1":
                await addStudent();
                break;

            case "2":
                displayStudents();
                break;

            case "3":
                await searchStudent();
                break;

            case "4":
                sortResults();
                break;

            case "5":
                await deleteStudent();
                break;

            case "6":
                await processQueue();
                break;

            case "7":
                undoLastOperation();
                break;

            case "8":
                displayStatistics();
                break;

            case "9":
                await enterResults();
                break;

            case "10":
                linkedList.display();
                break;

            case "11":
                console.log("Thank you for using the system.");
                rl.close();
                return;

            default:
                console.log("Invalid option. Try again.");
        }
    }
}

menu().catch(error => {
    console.error("Application error:", error);
    rl.close();
});
function displayDepartmentTree() {
    const college = new TreeNode("College of Basic Allied and Medical Sciences");
    const anatomy = new TreeNode("Department of Human Anatomy");

    college.addChild(anatomy);
    departmentTree.root.addChild(college);

    departmentTree.display();
}

function connectStudents() {
    studentGraph.addConnection("GSU001", "GSU002");
    studentGraph.displayConnections();
}
async function binarySearchStudent() {
    const id = await ask("Enter registration number: ");

    const student = search.binarySearch(
        studentModule.getStudents(),
        id
    );

    console.log(student || "Student not found.");
}