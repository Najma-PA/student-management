
import type {IStudentRepository} from "../interfaces/IStudentRepository.js";
import type {IStudentService} from "../interfaces/IStudentService.js";

import type{
    CreateStudentDTO,
    UpdateStudentDTO
} from "../dtos/StudentDTO.js";
import type {IStudent} from "../interfaces/IStudent.js";

export class StudentService implements IStudentService{
    constructor(
        private readonly studentRepository: IStudentRepository
    ){}
    async getAllStudents(): Promise<IStudent[]>{
        return this.studentRepository.findAll();
    }

    async getStudentById(id:number): Promise<IStudent |null >{
        return this.studentRepository.findByID(id);
    }

    async createStudent(data:CreateStudentDTO):Promise<IStudent>{
        return this.studentRepository.create(data);
    }

    async updateStudent(
        id:number,
        data:UpdateStudentDTO
    ): Promise<IStudent | null>{
        return this.studentRepository.update(id,data);
    }

    async deleteStudent(id:number): Promise<boolean>{
        return this.studentRepository.delete(id);
    }
}