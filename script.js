let fruits = ["Apple", "Banana", "Cherry", "Mango"];
let numbers = [10, 20, 30, 40, 50];

console.log("=== ARRAYS ===");
console.log("Fruits:", fruits);
console.log("Numbers:", numbers);
console.log("Length:", fruits.length);

console.log("\n=== ARRAY METHODS ===");
fruits.push("Orange");
console.log("After push('Orange'):", fruits);
fruits.pop();
console.log("After pop():", fruits);
fruits.unshift("Strawberry");
console.log("After unshift('Strawberry'):", fruits);
fruits.shift();
console.log("After shift():", fruits);
console.log("First fruit:", fruits[0]);
console.log("Last fruit:", fruits[fruits.length - 1]);

let student = {
  name: "Vanessa",
  age: 20,
  city: "Bandung",
  major: "Informatics",
  isActive: true
};

console.log("\n=== OBJECTS ===");
console.log("Student:", student);

console.log("\n=== ACCESS PROPERTIES ===");
console.log("Name (dot):", student.name);
console.log("Age (dot):", student.age);
console.log("City (bracket):", student["city"]);
console.log("Major (bracket):", student["major"]);

student.age = 21;
student["city"] = "Jakarta";
console.log("\nAfter modification:", student);
student.gpa = 3.8;
console.log("After adding GPA:", student);

let scores = [85, 92, 78, 95, 60, 88, 73];

console.log("\n=== ARRAY PROCESSING METHODS ===");
console.log("Original scores:", scores);
console.log("\nforEach:");
scores.forEach((score, index) => {
  console.log("  Student " + (index + 1) + ": " + score);
});

let graded = scores.map(score => {
  if (score >= 90) return "A";
  else if (score >= 80) return "B";
  else if (score >= 70) return "C";
  else return "D";
});
console.log("\nmap (scores to grades):", graded);

let passed = scores.filter(score => score >= 75);
console.log("\nfilter (score >= 75):", passed);

let failed = scores.filter(score => score < 75);
console.log("filter (score < 75):", failed);

let students = [
  { name: "Vanessa", age: 20, score: 92 },
  { name: "Budi", age: 21, score: 78 },
  { name: "Citra", age: 19, score: 85 },
  { name: "Dani", age: 22, score: 60 }
];

console.log("\n=== OBJECTS INSIDE ARRAYS ===");
console.log("Students:", students);
console.log("\nAll students:");
students.forEach(s => {
  console.log("  " + s.name + " (age " + s.age + ") - Score: " + s.score);
});

let passedStudents = students.filter(s => s.score >= 75);
console.log("\nPassed students:");
passedStudents.forEach(s => console.log("  " + s.name + ":", s.score));

let names = students.map(s => s.name);
console.log("\nAll names:", names);

let highest = students.reduce((max, s) => s.score > max.score ? s : max);
console.log("\nHighest scorer:", highest.name, "with score", highest.score);