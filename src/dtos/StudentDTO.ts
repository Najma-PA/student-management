import type { IStudent } from "../interfaces/IStudent.js";
export type CreateStudentDTO =Omit<IStudent,"id">;
export type UpdateStudentDTO= Partial<CreateStudentDTO>;
export type StudentResponseDTO = Readonly<IStudent>;