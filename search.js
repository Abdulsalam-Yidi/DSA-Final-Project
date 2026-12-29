
function linearSearch(students, registrationNumber) {
    for (let i = 0; i < students.length; i++) {
        if (students[i].id === String(registrationNumber)) {
            return students[i];
        }
    }

    return null;
}

function binarySearch(students, registrationNumber) {
    const sortedStudents = [...students].sort((a, b) =>
        a.id.localeCompare(b.id)
    );

    let left = 0;
    let right = sortedStudents.length - 1;

    while (left <= right) {
        const middle = Math.floor((left + right) / 2);

        if (sortedStudents[middle].id === String(registrationNumber)) {
            return sortedStudents[middle];
        }

        if (sortedStudents[middle].id < String(registrationNumber)) {
            left = middle + 1;
        } else {
            right = middle - 1;
        }
    }

    return null;
}

module.exports = {
    linearSearch,
    binarySearch
};
