import { Student } from "./student";
import { Instructor } from "./instructor";

/**
 * Class dai dien cho Khoa hoc
 */
export class Course {
  public courseCode: string;
  public title: string;
  public credits: number;
  public instructor: Instructor;
  public enrolledStudents: Student[];

  constructor(
    courseCode: string,
    title: string,
    credits: number,
    instructor: Instructor
  ) {
    this.courseCode = courseCode;
    this.title = title;
    this.credits = credits;
    this.instructor = instructor;
    this.enrolledStudents = [];
  }

  /**
   * Dang ky sinh vien vao khoa hoc
   */
  public enrollStudent(student: Student): boolean {
    for (const s of this.enrolledStudents) {
      if (s.studentId === student.studentId) {
        return false;
      }
    }

    this.enrolledStudents.push(student);
    return true;
  }

  /**
   * Xoa sinh vien khoi khoa hoc theo ma
   */
  public removeStudent(studentId: string): Student | null {
    for (let i = 0; i < this.enrolledStudents.length; i++) {
      if (this.enrolledStudents[i].studentId === studentId) {
        const [removedStudent] = this.enrolledStudents.splice(i, 1);
        return removedStudent;
      }
    }

    return null;
  }

  /**
   * Lay sinh vien co GPA cao nhat
   */
  public getTopStudent(): Student | undefined {
    if (this.enrolledStudents.length === 0) {
      return undefined;
    }

    let topStudent = this.enrolledStudents[0];
    for (const student of this.enrolledStudents) {
      if (student.gpa > topStudent.gpa) {
        topStudent = student;
      }
    }

    return topStudent;
  }

  /**
   * Lay thong ke tong quan cua khoa hoc
   */
  public getCourseStats(): {
    courseCode: string;
    instructorName: string;
    totalStudents: number;
    averageGpa: number;
  } {
    const totalStudents = this.enrolledStudents.length;
    let averageGpa = 0;

    if (totalStudents > 0) {
      let totalGpa = 0;
      for (const student of this.enrolledStudents) {
        totalGpa += student.gpa;
      }
      averageGpa = Number((totalGpa / totalStudents).toFixed(2));
    }

    return {
      courseCode: this.courseCode,
      instructorName: this.instructor.name,
      totalStudents,
      averageGpa
    };
  }
}
