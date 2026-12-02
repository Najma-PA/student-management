import type {
    CreateStudentDTO,
    UpdateStudentDTO
}from "../dtos/StudentDTO.js";

import type { IStudent } from "./IStudent.js";

export interface IStudentRepository{
    findAll():Promise<IStudent[]>;
    findByID(id:number): Promise<IStudent | null>;
    create(data: CreateStudentDTO):Promise<IStudent>;
    update(
        id:number,
        data:UpdateStudentDTO
    ):Promise<IStudent | null>;
    delete(id:number):Promise<boolean>;
}

