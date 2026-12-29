
let students = [];

const studentMap = new Map();

function addStudent(id, name, department, level) {
    if (!id || !name || !department || !level) {
        console.log("All student details are required.");
        return false;
    }

    if (studentMap.has(String(id))) {
        console.log("Registration number already exists.");
        return false;
    }

    if (!Number.isInteger(Number(level)) || Number(level) <= 0) {
    console.log("Please enter a valid student level.");
    return false;
}

    const student = {
        id: String(id),
        name,
        department,
        level: Number(level),
        score: 0
    };

    students.push(student);
    studentMap.set(student.id, student);

    console.log("Student added successfully!");
    return true;
}

function displayStudents() {
    console.log("\n--- STUDENT RECORDS ---");

    if (students.length === 0) {
        console.log("No students found.");
        return;
    }

    students.forEach(student => {
        console.log(
            `ID: ${student.id} | Name: ${student.name} | ` +
            `Department: ${student.department} | Level: ${student.level}`
        );
    });
}

function findStudent(id) {
    return studentMap.get(String(id)) || null;
}

function deleteStudent(id) {
    const student = findStudent(id);

    if (!student) {
        console.log("Student not found.");
        return false;
    }

    students = students.filter(item => item.id !== String(id));
    studentMap.delete(String(id));

    console.log("Student deleted successfully.");
    return true;
}

function getStudents() {
    return students;
}

function setStudents(newStudents) {
    students = newStudents;
    studentMap.clear();

    students.forEach(student => {
        studentMap.set(student.id, student);
    });
}

module.exports = {
    addStudent,
    displayStudents,
    findStudent,
    deleteStudent,
    getStudents,
    setStudents
};
