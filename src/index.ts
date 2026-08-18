import { Student } from "./models/student";
import { Instructor } from "./models/instructor";
import { Course } from "./models/course";

console.log("=== HE THONG QUAN LY KHOA HOC (TYPESCRIPT 5.9.3) ===\n");

const instructor = new Instructor("INS001", "TS. Nguyen Van Minh", "Khoa hoc May tinh");

const studentA = new Student("SV001", "Tran Thi Anh", 3.6);
const studentB = new Student("SV002", "Le Hoang Bach", 3.9);
const studentC = new Student("SV003", "Pham Quoc Cuong", 3.2);

const course = new Course("CS201", "Lap trinh TypeScript Nang cao", 3, instructor);

console.log("--- DANG KY HOC VIEN ---");
console.log(`Dang ky ${studentA.name}:`, course.enrollStudent(studentA));
console.log(`Dang ky ${studentB.name}:`, course.enrollStudent(studentB));
console.log(`Dang ky ${studentC.name}:`, course.enrollStudent(studentC));
console.log(`Dang ky trung lap ${studentA.name}:`, course.enrollStudent(studentA));

const topStudent = course.getTopStudent();
if (topStudent) {
  console.log(`\nSinh vien co GPA cao nhat: ${topStudent.getDetails()}`);
}

console.log("\n--- THONG KE KHOA HOC BAN DAU ---");
console.log(course.getCourseStats());

console.log("\n--- XOA SINH VIEN SV003 ---");
const removed = course.removeStudent("SV003");
if (removed) {
  console.log(`Da xoa thanh cong: ${removed.getDetails()}`);
}

console.log("\n--- THONG KE SAU KHI XOA ---");
console.log(course.getCourseStats());
