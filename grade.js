const studentsList = [
    { name: "Ali", score: 95 },
    { name: "Sara", score: 82 },
    { name: "John", score: 68 },
    { name: "Tom", score: 45 }
];

function getGrade(score) {
    if (score >= 90) {
        return "A";
    } else if (score >= 75) {
        return "B";
    } else if (score >= 60) {
        return "C";
    } else {
        return "F";
    }
}

studentsList.forEach(student => {
    const grade = getGrade(student.score);

    console.log(
        `${student.name}: Score = ${student.score}, Grade = ${grade}`
    );
});