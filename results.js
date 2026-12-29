
function calculateTotal(scores) {
    if (!Array.isArray(scores) || scores.length === 0) {
        return 0;
    }

    return scores.reduce((total, score) => total + score, 0);
}

function calculateAverage(scores) {
    if (!Array.isArray(scores) || scores.length === 0) {
        return 0;
    }

    return calculateTotal(scores) / scores.length;
}

function getGrade(average) {
    if (average >= 70) return "A";
    if (average >= 60) return "B";
    if (average >= 50) return "C";
    if (average >= 45) return "D";
    if (average >= 40) return "E";
    return "F";
}

function calculateTotalRecursive(scores, index = 0) {
    if (index >= scores.length) {
        return 0;
    }

    return scores[index] +
        calculateTotalRecursive(scores, index + 1);
}

function addResults(student, scores) {
    if (!Array.isArray(scores) || scores.length === 0 ||
        scores.some(score => !Number.isFinite(score) || score < 0 || score > 100)) {
        throw new Error("Scores must be numbers between 0 and 100.");
    }

    const total = calculateTotal(scores);
    const average = calculateAverage(scores);

    student.scores = scores;
    student.total = total;
    student.average = average;
    student.grade = getGrade(average);
    student.status = average >= 40 ? "PASS" : "FAIL";

    return student;
}

module.exports = {
    calculateTotal,
    calculateAverage,
    getGrade,
    calculateTotalRecursive,
    addResults
};
