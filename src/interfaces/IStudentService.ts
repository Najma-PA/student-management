import type{
    CreateStudentDTO,
    UpdateStudentDTO
} from "../dtos/StudentDTO.js";

import type { IStudent } from "./IStudent.js";
export  interface IStudentService{
    getAllStudents():Promise<IStudent[]>;
    getStudentById(id:number): Promise<IStudent |null>;
    createStudent(data:CreateStudentDTO): Promise<IStudent>;
    updateStudent(
        id:number,
        data:UpdateStudentDTO
    ): Promise<IStudent |null>;

    deleteStudent(id:number): Promise<boolean>;
}