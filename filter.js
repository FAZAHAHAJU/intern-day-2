const students = [
    { name: "Ali", score: 45 },
    { name: "Sara", score: 85 },
    { name: "John", score: 70 },
    { name: "Tom", score: 55 }
];

const passedStudents = students.filter(student => student.score > 60);

passedStudents.forEach(student => {
    console.log(`Name: ${student.name}, Score: ${student.score}`);
});