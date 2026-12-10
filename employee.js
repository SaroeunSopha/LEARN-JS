let id = 1;
let name = "John Doe";
let gender = "Male";
let Email = "johndoe@gmail.com";
let position = "Software Engineer";
let salary = 800;
let bonus;
let tax ;

if(position === "Software Engineer"){
    bonus = 25;
} else if(position === "Project Manager"){
    bonus = 30;
} else if(position === "Team Lead"){
    bonus = 20;
}

if(salary >= 1000){
    tax = 10;
} else if(salary >= 800){
    tax = 5;
} else {
    tax = 0;
}

totalSalary = salary + (salary * bonus / 100) - (salary * tax / 100);

console.log("ID: " + id);
console.log("Name: " + name);
console.log("Gender: " + gender);
console.log("Email: " + Email);
console.log("Position: " + position);
console.log("Salary: " + salary.toFixed(2));
console.log("Bonus: " + bonus + "%");
console.log("Tax: " + tax + "%");
console.log("Total Salary: " + totalSalary.toFixed(2));