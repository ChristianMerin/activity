const sectionA = ["Anna", "Brian", "Charlie"];
const sectionB = ["Diana", "Ethan"]; 
const allStudents = [...sectionA, ...sectionB, "Faith"];

const car = {
  brand: "Toyota",
  model: "Corolla",
  year: 2020,
  owner: {
    name: "Alex",
    age: 30,
  },
};

const grades = [75, 80, 90];
const updatedGrades = grades.map(grade => grade + 5);

console.log("All Students:", allStudents);
console.log("Car:", car.brand , car.model, `(${car.year})`);
console.log("Owner:", car.owner.name , ',' , "Age:", car.owner.age);
console.log("Updated Grades:", updatedGrades);