let id = 1;
let name = "John Doe";
let gender = "Male";
let score1 = 95;
let score2 = 87;
let score3 = 92;
let score4 = 88;
let score5 = 90;

let totalScore = score1 + score2 + score3 + score4 + score5;
let averageScore = totalScore / 5;

if (averageScore >= 90) {
    grade = "A";
} else if (averageScore >= 80) {
    grade = "B";
} else if (averageScore >= 70) {
    grade = "C";
} else if (averageScore >= 60) {
    grade = "D";
} else if (averageScore >= 50) {
    grade = "E";
} else {
    grade = "F";
}

console.log("ID: " + id);
console.log("Name: " + name);
console.log("Gender: " + gender);
console.log("Total Score: " + totalScore.toFixed(2));
console.log("Average Score: " + averageScore.toFixed(2));
console.log("Grade: " + grade);