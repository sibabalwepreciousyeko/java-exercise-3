// ==========================
// Global and Local Scope Demo
// ==========================

// TODO 1: Create a global variable called globalCount(accessible anywhere)//

let globalCount = 0; 

// TODO 2: Create a function that demonstrates local scope(only accessible inside this funtion)//

function showLocalScope() {
  let localCount = 5; 
  console.log("Inside showLocalScope(): localCount =", localCount);
  console.log("Inside showLocalScope(): globalCount =", globalCount);
}

// TODO 3: Create a function that tries to modify both variables(also modified the global variable)//
function modifyCounts() {
 
  globalCount += 10;
  console.log("Global count modified:", globalCount);

  // Local variable declared only inside this function
  let localCount = 20;
  console.log("Local count inside modifyCounts():", localCount);
}

// ==========================
// Constructor Function Demo
// ==========================

// TODO 4: Create a Student constructor function
function Student(name, age, grade) {
  this.name = name;
  this.age = age;
  this.grade = grade;

  this.displayInfo = function () {
    console.log(`Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`);
  };
}

// TODO 5: Create several student instances
let student1 = new Student("Mihle", 20, "A");
let student2 = new Student("Nathi", 22, "B");
let student3 = new Student("Yvonne", 19, "A+");

// ==========================
// Object Literal with Nested Properties
// ==========================

// TODO 6: Create an object literal with nested properties
const school = {
  name: "Jupiter Ascending Academy",
  address: {
    street: "123 Bree street",
    city: "Cape Town",
    country: "South Africa"
  },
  departments: {
    science: ["IsiXhosa", "Chemistry", "Life Sciences"],
    arts: ["Dance", "Literature", "Music"]
  },
  principal: {
    name: "Miss. Sibabalwe",
    experienceYears: 15
  }
};

// ==========================
// Demonstrate the code
// ==========================
console.log("=== Demonstrating Global and Local Scope ===");
showLocalScope();
modifyCounts();

console.log("\n=== Student Instances ===");
student1.displayInfo();
student2.displayInfo();
student3.displayInfo();

console.log("\n=== School Object ===");
console.log(school);
console.log("School principal:", school.principal.name);
console.log("Science subjects:", school.departments.science);
