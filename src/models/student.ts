/**
 * Class dai dien cho Sinh vien
 */
export class Student {
  constructor(
    public studentId: string,
    public name: string,
    public gpa: number
  ) {}

  /**
   * Tra ve chuoi thong tin chi tiet sinh vien
   */
  public getDetails(): string {
    return `[Ma SV: ${this.studentId}] - ${this.name} (GPA: ${this.gpa})`;
  }
}
