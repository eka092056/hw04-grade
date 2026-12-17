// grade for a score from 0 to 100
const score = 100;
let grade;
if (score >= 91) {
grade = "A"; 
}
else if (score >= 71) {
grade = "B";
} 
else if (score >= 51) {
grade = "C"; 
} 
else {
     grade = "F";
}
console.log("Grade:", grade)
const result = score >= 51 ? "passed" : "not passed";
console.log(result);
switch (grade) {case "A": 
    console.log("Excellent");
    break;
case "B": 
    console.log("Very Good");
    break;
case "C":
    console.log("Good");
    break;
case "F":
    console.log("Failed");
break;
default:
    console.log("Invalid grade");
}