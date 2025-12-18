import {
  loadStudents,
  saveStudents,
  addStudent,
} from "./services/studentServices";
const students = loadStudents();
const updated = addStudent(students, "Mina", "UX");
saveStudents(updated);
console.log("Updated students:", updated);
